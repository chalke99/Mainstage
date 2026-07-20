import type { DeterministicJudgement, JudgementEvidencePacket } from "@/domain/models/judgement";
import type { EventBrief } from "@/domain/models/preparation";

export function buildEvidencePacket(brief: EventBrief, judgement: DeterministicJudgement): JudgementEvidencePacket {
  const topRankedReleases = judgement.rankings.slice(0, 3).map((ranking) => ({
    rank: ranking.rank,
    artist: ranking.track.artist,
    title: ranking.track.title,
    label: ranking.track.label,
    genre: ranking.track.genre,
    score: ranking.score,
    scoreBreakdown: ranking.scoreBreakdown,
    ruleEngineReason: ranking.reason,
  }));

  return {
    version: "mainstage-evidence-v1",
    performanceBrief: {
      eventName: brief.eventName,
      role: brief.role,
      venue: brief.venue,
      audience: brief.audience,
      musicalDirection: brief.musicalDirection,
      energyJourney: brief.energyJourney,
      constraints: brief.constraints,
      intent: brief.intent,
    },
    libraryAudit: { ...judgement.librarySummary, identifiedGap: judgement.gap },
    discoverySnapshot: judgement.snapshot,
    topRankedReleases,
    ruleEngineVerdict: `${judgement.gap} The rule engine puts ${topRankedReleases.map((release) => `${release.artist} — ${release.title}`).join(", ")} at the front of the audition queue.`,
    knownLimitations: [
      "The judgement uses catalogue metadata, not an audio audition.",
      "BPM and key are not available for the discovery releases in this snapshot.",
      "Role and transition suitability are inferred from genre, collection coverage and the written brief.",
      `Discovery is limited to a cached ${judgement.snapshot.sourceName} snapshot retrieved ${judgement.snapshot.retrievedAt}.`,
      "A high score means a release deserves attention; it does not mean the DJ should use it.",
    ],
  };
}
