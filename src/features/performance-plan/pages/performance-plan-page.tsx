import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Clock3, MessageSquareText, RefreshCcw, Replace, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { AlbumArt } from "@/components/music/album-art";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import { DiscoveryRadar } from "@/discovery/components/discovery-radar";
import type { PerformanceSection, PlanTrack, SectionEnergy } from "@/domain/models/preparation";
import { mockTrackById } from "@/mocks/library";
import { usePreparationStore } from "@/stores/preparation-store";

const energyLabels: Record<SectionEnergy, string> = { 1: "Open", 2: "Warm", 3: "Moving", 4: "Lifted", 5: "Peak" };

export function PerformancePlanPage() {
  const navigate = useNavigate();
  const plan = usePreparationStore((state) => state.plan);
  const brief = usePreparationStore((state) => state.brief);
  const removeTrack = usePreparationStore((state) => state.removeTrack);
  const replaceTrack = usePreparationStore((state) => state.replaceTrack);
  const moveTrack = usePreparationStore((state) => state.moveTrack);
  const setSectionEnergy = usePreparationStore((state) => state.setSectionEnergy);
  const setSectionInstruction = usePreparationStore((state) => state.setSectionInstruction);
  const [replacementSelections, setReplacementSelections] = useState<Record<string, string>>({});
  const [instructionDrafts, setInstructionDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!plan) navigate("/prepare", { replace: true });
  }, [navigate, plan]);

  const trackCount = useMemo(() => plan?.sections.reduce((count, section) => count + section.tracks.length, 0) ?? 0, [plan]);
  if (!plan) return null;

  const applyReplacement = (sectionId: string, trackId: string) => {
    const selection = replacementSelections[trackId];
    if (selection) replaceTrack(sectionId, trackId, selection);
  };

  return (
    <div className="space-y-10">
      <WorkflowProgress current="plan" />
      <PageHeader
        eyebrow={`Performance strategy · revision ${plan.revision}`}
        title={plan.eventName}
        description={plan.thesis}
        action={<div className="flex gap-2"><Button variant="outline" onClick={() => navigate("/prepare")}><ArrowLeft /> Edit brief</Button><Button onClick={() => navigate("/export")}>Review export <ArrowRight /></Button></div>}
      />

      <section className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6" aria-label="Performance journey">
          {plan.sections.map((section) => <a key={section.id} href={`#${section.id}`} className="rounded-lg bg-secondary px-3 py-3 text-center text-xs font-medium transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="block">{section.name}</span><span className="mt-1 block text-[10px] font-normal text-muted-foreground">{section.suggestedMinutes} min</span></a>)}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4" /> {trackCount} tracks · 120-minute shape</div>
      </section>

      <div className="space-y-12">
        {plan.sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-border pt-7" aria-labelledby={`${section.id}-title`}>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div>
                <div className="flex flex-wrap items-center gap-3"><span className="text-xs text-muted-foreground">{String(sectionIndex + 1).padStart(2, "0")}</span><h2 id={`${section.id}-title`} className="text-xl font-medium">{section.name}</h2><Badge>{energyLabels[section.energy]}</Badge></div>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{section.purpose}</p>
                {section.instruction && <p className="mt-3 flex items-center gap-2 text-xs text-brand"><MessageSquareText className="size-3.5" /> Applied direction: “{section.instruction}”</p>}
              </div>
              <div className="flex items-end gap-3">
                <label className="flex-1 text-xs text-muted-foreground">Desired energy<Select aria-label={`${section.name} desired energy`} value={section.energy} onChange={(event) => setSectionEnergy(section.id, Number(event.target.value) as SectionEnergy)} className="mt-2"><option value={1}>1 · Open</option><option value={2}>2 · Warm</option><option value={3}>3 · Moving</option><option value={4}>4 · Lifted</option><option value={5}>5 · Peak</option></Select></label>
              </div>
            </div>

            <ContentCard className="mt-5 p-0">
              {section.tracks.length === 0 ? (
                <div className="p-8 text-center"><p className="font-medium">This phase has no tracks</p><p className="mt-2 text-sm text-muted-foreground">Use an alternative below or return to the brief and regenerate the plan.</p></div>
              ) : section.tracks.map((planTrack, index) => (
                <PlanTrackRow
                  key={planTrack.trackId}
                  section={section}
                  planTrack={planTrack}
                  index={index}
                  replacement={replacementSelections[planTrack.trackId] ?? ""}
                  onReplacementChange={(value) => setReplacementSelections((current) => ({ ...current, [planTrack.trackId]: value }))}
                  onReplace={() => applyReplacement(section.id, planTrack.trackId)}
                  onRemove={() => removeTrack(section.id, planTrack.trackId)}
                  onMove={(direction) => moveTrack(section.id, planTrack.trackId, direction)}
                />
              ))}
            </ContentCard>

            <details className="mt-4 rounded-xl border border-border/70 px-4 py-3">
              <summary className="cursor-pointer text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">Adjust this phase</summary>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto]">
                <label className="text-xs text-muted-foreground">Short direction<Input value={instructionDrafts[section.id] ?? section.instruction ?? ""} onChange={(event) => setInstructionDrafts((current) => ({ ...current, [section.id]: event.target.value }))} placeholder="For example: more familiar or less intense" className="mt-2" /></label>
                <Button variant="outline" className="self-end" onClick={() => setSectionInstruction(section.id, instructionDrafts[section.id] ?? section.instruction ?? "")}><RefreshCcw /> Apply direction</Button>
              </div>
            </details>
          </section>
        ))}
      </div>

      <DiscoveryRadar brief={brief} />

      <div className="flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-muted-foreground">Happy with the journey? Take it back to your music library.</p><Button onClick={() => navigate("/export")}>Review export <ArrowRight /></Button></div>
    </div>
  );
}

function PlanTrackRow({ section, planTrack, index, replacement, onReplacementChange, onReplace, onRemove, onMove }: { section: PerformanceSection; planTrack: PlanTrack; index: number; replacement: string; onReplacementChange: (value: string) => void; onReplace: () => void; onRemove: () => void; onMove: (direction: "up" | "down") => void }) {
  const track = mockTrackById.get(planTrack.trackId);
  if (!track) return null;

  return (
    <article className="border-b border-border/70 p-5 last:border-b-0" data-track-id={track.id}>
      <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-start">
        <AlbumArt seed={track.id} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-medium">{track.title}</h3><span className="text-sm text-muted-foreground">— {track.artist}</span><Badge className="border-0 bg-brand/10 text-brand">{track.roles[0]}</Badge></div>
          <p className="mt-1 text-xs text-muted-foreground">{[`${track.bpm} BPM`, track.musicalKey, track.genre, track.label, track.durationSeconds ? formatDuration(track.durationSeconds) : undefined, track.source].filter(Boolean).join(" · ")}</p>
          <p className="mt-3 text-sm leading-6">{planTrack.reason}</p>
          {planTrack.transitionNote && <p className="mt-2 text-xs leading-5 text-muted-foreground"><span className="font-medium text-foreground">Sequence note:</span> {planTrack.transitionNote}</p>}
        </div>
        <div className="flex gap-1 md:justify-end">
          <Button variant="ghost" size="icon" aria-label={`Move ${track.title} up`} onClick={() => onMove("up")} disabled={index === 0}><ArrowUp /></Button>
          <Button variant="ghost" size="icon" aria-label={`Move ${track.title} down`} onClick={() => onMove("down")} disabled={index === section.tracks.length - 1}><ArrowDown /></Button>
          <Button variant="ghost" size="icon" aria-label={`Remove ${track.title}`} onClick={onRemove}><Trash2 /></Button>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2 border-t border-border/60 pt-4 sm:flex-row sm:items-center sm:justify-end">
        <Select aria-label={`Alternative for ${track.title}`} value={replacement} onChange={(event) => onReplacementChange(event.target.value)} className="sm:max-w-72"><option value="">Choose an alternative…</option>{section.alternatives.map((id) => { const alternative = mockTrackById.get(id); return alternative ? <option key={id} value={id}>{alternative.title} — {alternative.artist}</option> : null; })}</Select>
        <Button variant="outline" size="sm" onClick={onReplace} disabled={!replacement}><Replace /> Replace</Button>
      </div>
    </article>
  );
}

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
