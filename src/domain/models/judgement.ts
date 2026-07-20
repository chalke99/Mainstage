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

export type JudgementEvidencePacket = {
  version: "mainstage-evidence-v1";
  performanceBrief: {
    eventName: string;
    role: string;
    venue: string;
    audience: string;
    musicalDirection: string;
    energyJourney: string;
    constraints: string;
    intent: string;
  };
  libraryAudit: LibraryJudgementSummary & { identifiedGap: string };
  discoverySnapshot: DeterministicJudgement["snapshot"];
  topRankedReleases: Array<{
    rank: number;
    artist: string;
    title: string;
    label?: string;
    genre?: string;
    score: number;
    scoreBreakdown: RecommendationScore;
    ruleEngineReason: string;
  }>;
  ruleEngineVerdict: string;
  knownLimitations: string[];
};

export type AiJudgementReview = {
  verdict: string;
  agreements: string[];
  disagreements: string[];
  evidenceUsed: string[];
  challengedAssumptions: string[];
};

export type AiReviewStatus = "idle" | "reviewing" | "complete" | "unavailable";
