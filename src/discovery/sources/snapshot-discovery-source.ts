import type { DiscoveryQuery, DiscoveryResult, DiscoverySource, DiscoveryTrack } from "@/domain/models/discovery";
import snapshot from "@/discovery/snapshots/beatport-2026-07-20.json";

type DiscoverySnapshot = {
  version: number;
  retrievedAt: string;
  source: { id: string; name: string; urls: string[] };
  tracks: DiscoveryTrack[];
};

const data = snapshot as DiscoverySnapshot;

export class SnapshotDiscoverySource implements DiscoverySource {
  readonly id = `snapshot:${data.source.id}`;
  readonly name = data.source.name;

  async fetchRecent(query: DiscoveryQuery): Promise<DiscoveryResult> {
    const requestedGenres = query.genres?.map((genre) => genre.toLowerCase()) ?? [];
    const matching = requestedGenres.length
      ? data.tracks
          .filter((track) => requestedGenres.some((genre) => track.genre?.toLowerCase().includes(genre)))
          .sort((left, right) => genreRank(left.genre, requestedGenres) - genreRank(right.genre, requestedGenres))
      : data.tracks;
    const candidates = matching.length >= (query.limit ?? 3) ? matching : data.tracks;

    return {
      tracks: candidates.slice(0, query.limit ?? 3),
      freshness: "cached",
      retrievedAt: data.retrievedAt,
    };
  }
}

export const discoverySource: DiscoverySource = new SnapshotDiscoverySource();

function genreRank(genre: string | undefined, requestedGenres: string[]) {
  const value = genre?.toLowerCase() ?? "";
  const index = requestedGenres.findIndex((requested) => value.includes(requested));
  return index < 0 ? requestedGenres.length : index;
}
