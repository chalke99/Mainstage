#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(projectRoot, "src/discovery/snapshots/beatport-2026-07-20.json");
const sourcePages = [
  ["House", "https://www.beatport.com/genre/house/5"],
  ["Drum & Bass", "https://www.beatport.com/genre/drum-bass/1"],
  ["Breakbeat", "https://www.beatport.com/genre/breaks-breakbeat-uk-bass/9"],
  ["Disco / Nu-Disco", "https://www.beatport.com/genre/nu-disco-disco/50"],
  ["Funky / Club", "https://www.beatport.com/genre/funky-house/81"],
];

if (process.argv.includes("--validate-only")) {
  const snapshot = JSON.parse(await readFile(outputPath, "utf8"));
  validateSnapshot(snapshot);
  console.log(`Valid snapshot: ${snapshot.tracks.length} Beatport releases retrieved ${snapshot.retrievedAt}`);
  process.exit(0);
}

const retrievedAt = new Date().toISOString();
const releases = [];

for (const [genre, url] of sourcePages) {
  const html = await fetchPublicPage(url);
  releases.push(...extractFeaturedReleases(html, genre).slice(0, 6));
}

for (const release of releases) {
  const detail = await fetchPublicPage(release.sourceUrl);
  release.releaseDate = detail.match(/Release Date[\s\S]{0,200}?(20\d{2}-\d{2}-\d{2})/)?.[1];
  release.retrievedAt = retrievedAt;
}

const snapshot = {
  version: 1,
  retrievedAt,
  source: { id: "beatport", name: "Beatport", urls: sourcePages.map(([, url]) => url) },
  tracks: releases,
};

validateSnapshot(snapshot);
await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`Wrote ${snapshot.tracks.length} verified releases to ${outputPath}`);

async function fetchPublicPage(url) {
  const response = await fetch(url, { headers: { "user-agent": "Mainstage discovery snapshot refresh/1.0" } });
  const html = await response.text();
  if (!response.ok || html.includes("Just a moment...") || html.includes("cf-chl-")) {
    throw new Error(`Refresh unavailable: Beatport did not return a public catalogue page for ${url}. The existing snapshot was not changed.`);
  }
  return html;
}

function extractFeaturedReleases(html, genre) {
  const matches = [...html.matchAll(/<a title="([^"]+)" class="artwork" href="(\/release\/[^"?]+)">[\s\S]{0,900}?<img[^>]+src="([^"]+)"/g)];
  const unique = new Map();
  for (const match of matches) {
    const [, title, relativeUrl, artworkUrl] = match;
    if (unique.has(relativeUrl)) continue;
    const following = html.slice(match.index + match[0].length, match.index + match[0].length + 3000);
    const artists = [...following.matchAll(/<a title="([^"]+)" href="\/artist\//g)].map((item) => decode(item[1]));
    const label = following.match(/<a title="([^"]+)"[^>]*href="\/label\//)?.[1];
    const id = relativeUrl.match(/\/(\d+)$/)?.[1];
    if (!id || artists.length === 0) continue;
    unique.set(relativeUrl, {
      id: `beatport-release-${id}`,
      artist: [...new Set(artists)].join(", "),
      title: decode(title),
      ...(label ? { label: decode(label) } : {}),
      genre,
      artworkUrl: decode(artworkUrl),
      sourceName: "Beatport",
      sourceUrl: `https://www.beatport.com${relativeUrl}`,
      retrievedAt: "",
    });
  }
  return [...unique.values()];
}

function validateSnapshot(snapshot) {
  if (snapshot.version !== 1 || !snapshot.retrievedAt || snapshot.source?.id !== "beatport") throw new Error("Invalid snapshot envelope.");
  if (!Array.isArray(snapshot.tracks) || snapshot.tracks.length < 30 || snapshot.tracks.length > 50) throw new Error("Snapshot must contain 30–50 releases.");
  const ids = new Set();
  for (const track of snapshot.tracks) {
    for (const key of ["id", "artist", "title", "sourceName", "sourceUrl", "retrievedAt"]) if (!track[key]) throw new Error(`${track.id ?? "Unknown release"} is missing ${key}.`);
    if (track.sourceName !== "Beatport" || !track.sourceUrl.startsWith("https://www.beatport.com/release/")) throw new Error(`${track.id} has invalid provenance.`);
    if (ids.has(track.id)) throw new Error(`Duplicate release: ${track.id}`);
    ids.add(track.id);
  }
}

function decode(value) {
  return value.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&nbsp;", " ");
}
