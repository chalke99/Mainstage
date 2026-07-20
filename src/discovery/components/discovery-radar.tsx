import { Bookmark, ExternalLink, Radar, Scale, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ContentCard } from "@/components/layout/content-card";
import { buildEvidencePacket } from "@/ai/evidence-packet";
import { requestAiJudgementReview } from "@/ai/review-service";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DiscoveryFreshness } from "@/domain/models/discovery";
import type { RankedDiscovery } from "@/domain/models/judgement";
import type { EventBrief } from "@/domain/models/preparation";
import { discoverySource } from "@/discovery/sources/snapshot-discovery-source";
import { judgeDiscovery } from "@/judgement/deterministic-judgement";
import { mockLibrary } from "@/mocks/library";
import { useDeveloperStore } from "@/stores/developer-store";

export function DiscoveryRadar({ brief }: { brief: EventBrief }) {
  const [rankings, setRankings] = useState<RankedDiscovery[]>([]);
  const [freshness, setFreshness] = useState<DiscoveryFreshness>("cached");
  const [retrievedAt, setRetrievedAt] = useState("");
  const [interesting, setInteresting] = useState<string[]>([]);
  const [compared, setCompared] = useState<string[]>([]);
  const [gap, setGap] = useState("");
  const setJudgement = useDeveloperStore((state) => state.setJudgement);
  const setEvidencePacket = useDeveloperStore((state) => state.setEvidencePacket);
  const aiReview = useDeveloperStore((state) => state.aiReview);
  const aiReviewStatus = useDeveloperStore((state) => state.aiReviewStatus);
  const aiReviewError = useDeveloperStore((state) => state.aiReviewError);
  const beginAiReview = useDeveloperStore((state) => state.beginAiReview);
  const completeAiReview = useDeveloperStore((state) => state.completeAiReview);
  const failAiReview = useDeveloperStore((state) => state.failAiReview);

  useEffect(() => {
    void discoverySource.fetchRecent({ limit: 50 }).then((result) => {
      const judgement = judgeDiscovery({ brief, library: mockLibrary, discovery: result.tracks, freshness: result.freshness, retrievedAt: result.retrievedAt });
      setRankings(judgement.rankings.slice(0, 3));
      setFreshness(result.freshness);
      setRetrievedAt(result.retrievedAt);
      setGap(judgement.gap);
      setJudgement(judgement);
      setEvidencePacket(buildEvidencePacket(brief, judgement));
    });
  }, [brief, setEvidencePacket, setJudgement]);

  async function reviewWithAi() {
    const evidence = useDeveloperStore.getState().evidencePacket;
    if (!evidence) return;
    beginAiReview();
    try {
      completeAiReview(await requestAiJudgementReview(evidence));
    } catch (error) {
      failAiReview(readableError(error));
    }
  }

  if (rankings.length === 0) return null;

  return (
    <section className="border-t border-border pt-8" aria-labelledby="radar-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><Radar className="size-4 text-brand" /><p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">Real-world discovery</p></div>
          <h2 id="radar-title" className="mt-3 text-2xl font-medium">On the radar</h2>
          <p className="mt-2 text-sm text-muted-foreground">Recent releases that may strengthen this performance.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Badge>{freshnessLabel[freshness]}</Badge><span>Retrieved {formatDate(retrievedAt)}</span></div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-brand/20 bg-brand/5 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">Mainstage analysis</p>
          <h3 className="mt-2 font-medium">What this set is missing</h3>
          <p className="mt-2 text-sm leading-6">{gap}</p>
          <p className="mt-3 text-xs text-muted-foreground">Reproducible rule-engine verdict · always available</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2"><Sparkles className="size-4 text-brand" /><p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">AI review</p></div>
          {aiReview ? <><h3 className="mt-2 font-medium">A second opinion</h3><p className="mt-2 text-sm leading-6">{aiReview.verdict}</p><p className="mt-3 text-xs text-muted-foreground">GPT-5.6 reviewed the evidence. Your Mainstage ranking has not changed.</p></> : <><h3 className="mt-2 font-medium">Challenge the rules</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Ask GPT-5.6 to test the assumptions behind Mainstage’s verdict and give you a concise second opinion.</p><Button className="mt-4" size="sm" onClick={reviewWithAi} disabled={aiReviewStatus === "reviewing"}><Sparkles />{aiReviewStatus === "reviewing" ? "Reviewing judgement…" : "Ask GPT-5.6 to review"}</Button>{aiReviewError && <p className="mt-3 text-xs leading-5 text-muted-foreground">AI review unavailable: {aiReviewError} Mainstage analysis remains available.</p>}</>}
        </div>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {rankings.map((ranking, index) => {
          const track = ranking.track;
          const isInteresting = interesting.includes(track.id);
          const isCompared = compared.includes(track.id);
          return (
            <ContentCard key={track.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="text-xs font-medium uppercase tracking-[0.12em] text-brand">Attention #{index + 1}</p><p className="mt-2 font-medium leading-6">{track.title}</p><p className="mt-1 text-sm text-muted-foreground">{track.artist}</p></div>
                <Badge className="shrink-0">Not in your library</Badge>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{[track.label, track.genre, track.releaseDate && formatDate(track.releaseDate)].filter(Boolean).join(" · ")}</p>
              <p className="mt-4 text-sm leading-6">{ranking.reason}</p>
              {isCompared && <p className="mt-3 border-l-2 border-brand pl-3 text-xs leading-5 text-muted-foreground">Compared with your brief: this offers a different route through the same musical intention. Treat it as a possibility, not a replacement.</p>}
              <div className="mt-5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <p>Discovered via <span className="font-medium text-foreground">{track.sourceName}</span></p>
                <p className="mt-1">Retrieved {formatDate(track.retrievedAt)}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant={isInteresting ? "secondary" : "outline"} size="sm" onClick={() => setInteresting((current) => toggle(current, track.id))}><Bookmark /> {isInteresting ? "Interesting" : "Mark interesting"}</Button>
                <Button variant="ghost" size="sm" onClick={() => setCompared((current) => toggle(current, track.id))}><Scale /> Compare with brief</Button>
                <Button variant="ghost" size="sm" asChild><a href={track.sourceUrl} target="_blank" rel="noreferrer">Open at source <ExternalLink /></a></Button>
                <Button variant="ghost" size="sm" onClick={() => setRankings((current) => current.filter((item) => item.track.id !== track.id))}><X /> Dismiss</Button>
              </div>
            </ContentCard>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Radar releases stay separate from your library, crates, Performance Strategy, and export.</p>
    </section>
  );
}

const freshnessLabel: Record<DiscoveryFreshness, string> = { current: "Current", cached: "Cached", "refresh-unavailable": "Refresh unavailable" };

function toggle(values: string[], id: string) {
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}

function readableError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return message.replace(/^Error:\s*/, "");
}
