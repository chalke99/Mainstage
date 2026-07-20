import { AlertTriangle, ArrowLeft, Check, CheckCircle2, FileDown, LoaderCircle, RotateCcw, ShieldCheck } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import { mockTrackById } from "@/mocks/library";
import { usePreparationStore } from "@/stores/preparation-store";

export function ExportPage() {
  const navigate = useNavigate();
  const plan = usePreparationStore((state) => state.plan);
  const status = usePreparationStore((state) => state.exportStatus);
  const destinationName = usePreparationStore((state) => state.destinationName);
  const setDestinationName = usePreparationStore((state) => state.setDestinationName);
  const setStatus = usePreparationStore((state) => state.setExportStatus);
  const resetDemo = usePreparationStore((state) => state.resetDemo);

  useEffect(() => {
    if (!plan) navigate("/performance-plan", { replace: true });
  }, [navigate, plan]);

  useEffect(() => {
    if (status !== "exporting") return;
    const timer = window.setTimeout(() => setStatus("complete"), 900);
    return () => window.clearTimeout(timer);
  }, [setStatus, status]);

  const tracks = useMemo(() => plan?.sections.flatMap((section) => section.tracks.map((item) => mockTrackById.get(item.trackId)).filter(Boolean)) ?? [], [plan]);
  const unavailable = tracks.filter((track) => track?.availability === "unavailable").length;
  if (!plan) return null;

  if (status === "complete") {
    return (
      <div className="space-y-10">
        <WorkflowProgress current="export" />
        <div className="mx-auto max-w-2xl py-12 text-center" role="status">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand text-white"><Check className="size-7" /></div>
          <p className="mt-7 text-xs font-medium uppercase tracking-[0.16em] text-brand">Simulated export complete</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Your preparation is ready for Rekordbox.</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">Mainstage simulated creating “{destinationName}” with {tracks.length} tracks in the reviewed order. No file was created and Rekordbox was not modified.</p>
          <ContentCard className="mt-8 text-left"><div className="flex items-center gap-3"><CheckCircle2 className="size-5 text-brand" /><div><p className="font-medium">Development confirmation</p><p className="mt-1 text-sm text-muted-foreground">Destination capability, track identity, order, and availability were checked against mock data.</p></div></div></ContentCard>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button variant="outline" onClick={() => navigate("/performance-plan")}><ArrowLeft /> Return to plan</Button><Button onClick={() => { resetDemo(); navigate("/welcome"); }}><RotateCcw /> Start another demo</Button></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <WorkflowProgress current="export" />
      <PageHeader eyebrow="Simulated export" title="Return the preparation to Rekordbox." description="Review the exact outcome before completing this development-only simulation. Nothing will be written to disk or sent to Rekordbox." action={<Button variant="outline" onClick={() => navigate("/performance-plan")}><ArrowLeft /> Back to plan</Button>} />
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <ContentCard className="space-y-7 p-7 md:p-8">
          <label htmlFor="playlist-name" className="text-sm font-medium">Destination playlist name</label>
          <Input id="playlist-name" value={destinationName} onChange={(event) => setDestinationName(event.target.value)} />
          <div className="grid gap-4 border-y border-border py-6 sm:grid-cols-3">
            <Summary label="Tracks" value={String(tracks.length)} />
            <Summary label="Unavailable" value={String(unavailable)} />
            <Summary label="Destination" value="Rekordbox" />
          </div>
          <div className="space-y-4">
            <div className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" /><div><p className="text-sm font-medium">Source library remains untouched</p><p className="mt-1 text-xs leading-5 text-muted-foreground">This simulation never opens, edits, or writes to Rekordbox.</p></div></div>
            <div className="flex gap-3"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" /><div><p className="text-sm font-medium">Development mode warning</p><p className="mt-1 text-xs leading-5 text-muted-foreground">The confirmation state is realistic, but no playlist file will be generated in Sprint 1B.</p></div></div>
          </div>
          <div className="flex justify-end border-t border-border pt-6"><Button onClick={() => setStatus("exporting")} disabled={status === "exporting" || !destinationName.trim() || unavailable > 0}>{status === "exporting" ? <><LoaderCircle className="animate-spin" /> Simulating export…</> : <><FileDown /> Simulate Rekordbox export</>}</Button></div>
        </ContentCard>
        <ContentCard className="h-fit"><p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Export summary</p><h2 className="mt-3 text-lg font-medium">{plan.eventName}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Six purposeful phases, {tracks.length} reviewed tracks, and one explicit handover back into the DJ's existing ecosystem.</p><div className="mt-6 space-y-3">{plan.sections.map((section) => <div key={section.id} className="flex items-center justify-between text-xs"><span>{section.name}</span><span className="text-muted-foreground">{section.tracks.length} tracks</span></div>)}</div></ContentCard>
      </section>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-lg font-medium">{value}</p></div>;
}
