import type { DiscoveryFreshness, DiscoveryTrack } from "@/domain/models/discovery";
import type { DeterministicJudgement, LibraryJudgementSummary, RecommendationScore } from "@/domain/models/judgement";
import type { EventBrief, LibraryTrack } from "@/domain/models/preparation";

export function judgeDiscovery(input: {
  brief: EventBrief;
  library: LibraryTrack[];
  discovery: DiscoveryTrack[];
  freshness: DiscoveryFreshness;
  retrievedAt: string;
}): DeterministicJudgement {
  const librarySummary = summariseLibrary(input.library);
  const intentGenres = genresForBrief(input.brief);
  const libraryArtists = new Set(input.library.flatMap((track) => splitNames(track.artist)));
  const libraryLabels = new Set(input.library.map((track) => track.label?.toLowerCase()).filter((label): label is string => Boolean(label)));

  const ranked = input.discovery
    .map((track) => {
      const scoreBreakdown = scoreTrack(track, intentGenres, input.library, libraryArtists, libraryLabels);
      return { track, scoreBreakdown, score: sumScore(scoreBreakdown) };
    })
    .sort((left, right) => right.score - left.score || left.track.title.localeCompare(right.track.title))
    .map((result, index) => ({ ...result, rank: index + 1, reason: explainRank(result.track, result.scoreBreakdown, input.brief) }));

  const warmupThreshold = 118;
  const warmupCount = librarySummary.belowWarmupThreshold;
  const gap = warmupCount <= Math.max(3, Math.floor(input.library.length * 0.12))
    ? `Only ${warmupCount} of ${input.library.length} tracks in this library sit below ${warmupThreshold} BPM. For a warm, patient opening, the first 20 minutes have far less choice than the peak and lift sections.`
    : `This library has ${warmupCount} tracks below ${warmupThreshold} BPM, so the warm-up is covered. The stronger opportunity is adding relevant artists and labels without repeating the existing crate.`;

  return {
    librarySummary,
    snapshot: { count: input.discovery.length, freshness: input.freshness, retrievedAt: input.retrievedAt, sourceName: input.discovery[0]?.sourceName ?? "Unknown" },
    gap,
    reasoningSteps: [
      `Read the brief for role, intended room, energy journey and musical direction: ${intentGenres.join(", ")}.`,
      `Audited ${input.library.length} verified library tracks across ${Object.keys(librarySummary.genreCounts).length} genres and a ${librarySummary.bpmRange} BPM range.`,
      `Compared warm-up depth with the brief's requested opening and found ${warmupCount} tracks below ${warmupThreshold} BPM.`,
      `Scored ${input.discovery.length} cached releases for intent fit, collection gap, artist novelty, label novelty and freshness.`,
      "Selected the three highest-scoring releases for attention; no external release was added to the library or strategy.",
    ],
    rankings: ranked,
  };
}

function summariseLibrary(library: LibraryTrack[]): LibraryJudgementSummary {
  const bpms = library.map((track) => track.bpm);
  const genreCounts = library.reduce<Record<string, number>>((counts, track) => ({ ...counts, [track.genre]: (counts[track.genre] ?? 0) + 1 }), {});
  return {
    trackCount: library.length,
    bpmRange: `${Math.min(...bpms)}–${Math.max(...bpms)}`,
    belowWarmupThreshold: bpms.filter((bpm) => bpm < 118).length,
    genreCounts,
  };
}

function scoreTrack(track: DiscoveryTrack, desiredGenres: string[], library: LibraryTrack[], libraryArtists: Set<string>, libraryLabels: Set<string>): RecommendationScore {
  const genre = track.genre?.toLowerCase() ?? "";
  const intentFit = desiredGenres.some((desired) => genre.includes(desired)) ? 35 : desiredGenres.some((desired) => relatedGenres(desired, genre)) ? 22 : 5;
  const sameGenreCount = library.filter((item) => item.genre.toLowerCase().includes(primaryGenre(genre))).length;
  const collectionGap = sameGenreCount <= 4 ? 20 : sameGenreCount <= 10 ? 13 : 6;
  const artistNovelty = splitNames(track.artist).every((artist) => !libraryArtists.has(artist)) ? 15 : 3;
  const labelNovelty = track.label && !libraryLabels.has(track.label.toLowerCase()) ? 10 : 2;
  const ageDays = track.releaseDate ? Math.max(0, (new Date("2026-07-20").getTime() - new Date(track.releaseDate).getTime()) / 86_400_000) : 30;
  const freshness = ageDays <= 7 ? 20 : ageDays <= 21 ? 14 : 8;
  return { intentFit, collectionGap, artistNovelty, labelNovelty, freshness };
}

function explainRank(track: DiscoveryTrack, score: RecommendationScore, brief: EventBrief) {
  const strengths = [
    { score: score.intentFit, copy: `Its ${track.genre ?? "musical"} classification aligns with the brief's ${brief.musicalDirection.toLowerCase()}.` },
    { score: score.collectionGap, copy: `That part of the collection is less crowded, so it adds a different route rather than another version of the dominant house crate.` },
    { score: score.artistNovelty, copy: `The artist does not appear in the current sample library, avoiding repetition while staying inside the intended direction.` },
    { score: score.labelNovelty, copy: `The label is new to this library snapshot and may widen the search without changing the set's identity.` },
    { score: score.freshness, copy: `It is a recent release, so it brings genuinely current material into the comparison.` },
  ].sort((left, right) => right.score - left.score);
  return `${strengths[0].copy} ${strengths[1].copy} Beatport's release metadata does not establish transition quality, so audition it before treating it as a bridge.`;
}

function genresForBrief(brief: EventBrief) {
  const text = `${brief.musicalDirection} ${brief.intent}`.toLowerCase();
  if (text.includes("funk") || text.includes("soul") || text.includes("disco")) return ["disco", "funky", "house"];
  if (text.includes("break")) return ["breakbeat"];
  if (text.includes("drum") || text.includes("jungle")) return ["drum & bass"];
  return ["house"];
}

function relatedGenres(desired: string, actual: string) {
  return (desired === "funky" && actual.includes("disco")) || (desired === "disco" && actual.includes("funky")) || (desired === "house" && actual.includes("disco"));
}

function primaryGenre(genre: string) {
  if (genre.includes("disco")) return "disco";
  if (genre.includes("funky")) return "funky";
  if (genre.includes("break")) return "break";
  return genre;
}

function splitNames(value: string) {
  return value.split(",").map((name) => name.trim().toLowerCase()).filter(Boolean);
}

function sumScore(score: RecommendationScore) {
  return Object.values(score).reduce((total, value) => total + value, 0);
}
