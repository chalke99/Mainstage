import { Braces, Database, ListOrdered, Scale, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockLibrary } from "@/mocks/library";
import { useAppStore } from "@/stores/app-store";
import { useDeveloperStore } from "@/stores/developer-store";
import { usePreparationStore } from "@/stores/preparation-store";

export function DeveloperPanel() {
  const open = useDeveloperStore((state) => state.panelOpen);
  const close = useDeveloperStore((state) => state.closePanel);
  const judgement = useDeveloperStore((state) => state.judgement);
  const evidencePacket = useDeveloperStore((state) => state.evidencePacket);
  const aiReview = useDeveloperStore((state) => state.aiReview);
  const aiReviewStatus = useDeveloperStore((state) => state.aiReviewStatus);
  const aiReviewError = useDeveloperStore((state) => state.aiReviewError);
  const brief = usePreparationStore((state) => state.brief);
  const resetOpening = useAppStore((state) => state.resetOpening);
  if (!open) return null;

  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-xl overflow-y-auto border-l border-border bg-background shadow-2xl" aria-label="Mainstage developer panel">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-5 backdrop-blur">
        <div><p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">Developer panel</p><h2 className="mt-1 text-lg font-medium">What Mainstage is thinking</h2></div>
        <Button variant="ghost" size="icon" onClick={close} aria-label="Close developer panel"><X /></Button>
      </header>
      <div className="space-y-8 p-6 text-sm">
        <div className="rounded-xl border border-border bg-secondary/50 p-4">
          <p className="font-medium">Competition demo</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Reset the versioned first-run state so the opening scene appears again immediately.</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => { resetOpening(); close(); }}>Reset opening scene</Button>
        </div>
        <PanelSection icon={Braces} title="Parsed Performance Brief"><CodeBlock value={brief} /></PanelSection>
        <PanelSection icon={Database} title="Library summary">
          {judgement ? <CodeBlock value={judgement.librarySummary} /> : <p className="text-muted-foreground">{mockLibrary.length} verified sample tracks. Open Performance Strategy to run judgement.</p>}
        </PanelSection>
        <PanelSection icon={Database} title="Discovery snapshot">
          {judgement ? <CodeBlock value={judgement.snapshot} /> : <p className="text-muted-foreground">Judgement has not run yet.</p>}
        </PanelSection>
        <PanelSection icon={ListOrdered} title="Reasoning steps">
          {judgement ? <ol className="space-y-3">{judgement.reasoningSteps.map((step, index) => <li key={step} className="flex gap-3"><span className="text-brand">{index + 1}.</span><span className="leading-6">{step}</span></li>)}</ol> : <p className="text-muted-foreground">Judgement has not run yet.</p>}
        </PanelSection>
        <PanelSection icon={ListOrdered} title="Recommendation scores">
          {judgement ? <div className="space-y-4">{judgement.rankings.map((ranking) => (
            <article key={ranking.track.id} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-3"><p className="font-medium">#{ranking.rank} · {ranking.track.title}</p><Badge>{ranking.score}/100</Badge></div>
              <p className="mt-1 text-xs text-muted-foreground">{ranking.track.artist}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {Object.entries(ranking.scoreBreakdown).map(([key, value]) => <div key={key} className="flex justify-between gap-3 rounded-md bg-secondary px-2.5 py-2"><dt>{scoreLabels[key] ?? key}</dt><dd className="font-medium">{value}</dd></div>)}
              </dl>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{ranking.reason}</p>
            </article>
          ))}</div> : <p className="text-muted-foreground">Judgement has not run yet.</p>}
        </PanelSection>
        <PanelSection icon={Scale} title="Rule engine ↔ AI comparison">
          {!evidencePacket ? <p className="text-muted-foreground">Open Performance Strategy to prepare the evidence packet.</p> : <div className="space-y-4">
            <ComparisonBlock label="Rule-engine verdict"><p className="leading-6">{evidencePacket.ruleEngineVerdict}</p></ComparisonBlock>
            <ComparisonBlock label="AI verdict">
              {aiReview ? <p className="leading-6">{aiReview.verdict}</p> : <p className="text-muted-foreground">{aiReviewStatus === "reviewing" ? "GPT-5.6 is reviewing the evidence…" : aiReviewError ? `Unavailable: ${aiReviewError}` : "Not requested. The deterministic verdict remains active."}</p>}
            </ComparisonBlock>
            <ComparisonList label="Agreements" items={aiReview?.agreements ?? []} />
            <ComparisonList label="Disagreements" items={aiReview?.disagreements ?? []} />
            <ComparisonList label="Evidence used" items={aiReview?.evidenceUsed ?? []} />
            <ComparisonList label="Assumptions challenged" items={aiReview?.challengedAssumptions ?? []} />
          </div>}
        </PanelSection>
        <PanelSection icon={Braces} title="Compact evidence packet">
          {evidencePacket ? <CodeBlock value={evidencePacket} /> : <p className="text-muted-foreground">Evidence has not been prepared yet.</p>}
        </PanelSection>
      </div>
    </aside>
  );
}

const scoreLabels: Record<string, string> = { intentFit: "Intent fit", collectionGap: "Collection gap", artistNovelty: "Artist novelty", labelNovelty: "Label novelty", freshness: "Freshness" };

function PanelSection({ icon: Icon, title, children }: { icon: typeof Braces; title: string; children: React.ReactNode }) {
  return <section><div className="mb-3 flex items-center gap-2"><Icon className="size-4 text-brand" /><h3 className="font-medium">{title}</h3></div>{children}</section>;
}

function CodeBlock({ value }: { value: unknown }) {
  return <pre className="overflow-x-auto rounded-xl bg-secondary p-4 text-xs leading-5 text-secondary-foreground">{JSON.stringify(value, null, 2)}</pre>;
}

function ComparisonBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="rounded-xl border border-border p-4"><p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-brand">{label}</p>{children}</div>;
}

function ComparisonList({ label, items }: { label: string; items: string[] }) {
  return <ComparisonBlock label={label}>{items.length > 0 ? <ul className="space-y-2">{items.map((item) => <li key={item} className="flex gap-2 leading-5"><span className="text-brand">•</span><span>{item}</span></li>)}</ul> : <p className="text-muted-foreground">Available after AI review.</p>}</ComparisonBlock>;
}
