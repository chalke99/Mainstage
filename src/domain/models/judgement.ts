import type { DiscoveryFreshness, DiscoveryTrack } from "@/domain/models/discovery";

export type RecommendationScore = {
  intentFit: number;
  collectionGap: number;
  artistNovelty: number;
  labelNovelty: number;
  freshness: number;
};

export type RankedDiscovery = {
  track: DiscoveryTrack;
  rank: number;
  score: number;
  scoreBreakdown: RecommendationScore;
  reason: string;
};

export type LibraryJudgementSummary = {
  trackCount: number;
  bpmRange: string;
  belowWarmupThreshold: number;
  genreCounts: Record<string, number>;
};

export type DeterministicJudgement = {
  librarySummary: LibraryJudgementSummary;
  snapshot: { count: number; freshness: DiscoveryFreshness; retrievedAt: string; sourceName: string };
  gap: string;
  reasoningSteps: string[];
  rankings: RankedDiscovery[];
};
