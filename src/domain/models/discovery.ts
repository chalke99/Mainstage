export type DiscoveryFreshness = "current" | "cached" | "refresh-unavailable";

export type DiscoveryTrack = {
  id: string;
  artist: string;
  title: string;
  releaseTitle?: string;
  label?: string;
  genre?: string;
  releaseDate?: string;
  artworkUrl?: string;
  sourceName: string;
  sourceUrl: string;
  retrievedAt: string;
};

export type DiscoveryQuery = {
  genres?: string[];
  limit?: number;
};

export type DiscoveryResult = {
  tracks: DiscoveryTrack[];
  freshness: DiscoveryFreshness;
  retrievedAt: string;
};

export interface DiscoverySource {
  id: string;
  name: string;
  fetchRecent(query: DiscoveryQuery): Promise<DiscoveryResult>;
}
