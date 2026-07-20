import { GripVertical, Lock, MoreHorizontal, Play, RotateCw } from "lucide-react";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const phases = [
  { name: "Warm arrival", detail: "Establish the room without spending its energy.", tone: "Low risk", tracks: [
    { title: "Keep It Real", artist: "Louie Vega", bpm: "103", note: "A relaxed, soulful opening that leaves space for conversation." },
    { title: "Sunshine People", artist: "Folamour", bpm: "106", note: "Introduces a gentle rhythmic lift while preserving warmth." },
  ]},
  { name: "Funky lift", detail: "Move from easy confidence into brighter momentum.", tone: "Building", tracks: [
    { title: "Disco Hi-Life", artist: "Orlando Julius", bpm: "113", note: "A bridge into more rhythmic territory without a hard change of mood." },
  ]},
];

export function PerformancePlanPage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Performance plan" title="Terrace at sunset" description="A realistic placeholder showing how musical intent, journey, and track reasoning will share one calm workspace." action={<Button variant="outline" disabled>Export unavailable</Button>} />
      <div className="grid gap-4 sm:grid-cols-3">
        {['Warm arrival', 'Funky lift', 'Disco sunset'].map((label, index) => <div key={label} className="relative overflow-hidden rounded-xl bg-secondary px-4 py-3 text-center text-xs font-medium"><span className="relative z-[1]">{label}</span><span className="absolute inset-y-0 left-0 bg-brand/10" style={{ width: `${index === 0 ? 100 : index === 1 ? 72 : 42}%` }} /></div>)}
      </div>
      <div className="space-y-8">
        {phases.map((phase) => (
          <section key={phase.name}>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div><div className="flex items-center gap-3"><h2 className="text-lg font-medium">{phase.name}</h2><Badge>{phase.tone}</Badge></div><p className="mt-1 text-sm text-muted-foreground">{phase.detail}</p></div>
              <Button variant="ghost" size="sm" disabled><RotateCw /> Regenerate phase</Button>
            </div>
            <ContentCard className="p-0">
              {phase.tracks.map((track, index) => (
                <div key={track.title} className="grid gap-4 border-b border-border/70 p-5 last:border-b-0 md:grid-cols-[auto_auto_minmax(0,1fr)_auto_auto] md:items-center">
                  <GripVertical className="hidden size-4 text-muted-foreground md:block" />
                  <button type="button" className="flex size-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground" aria-label={`Preview ${track.title}`}><Play className="size-4" /></button>
                  <div className="min-w-0"><div className="flex items-center gap-2"><span className="truncate font-medium">{track.title}</span>{index === 1 && <Lock className="size-3.5 text-brand" />}</div><p className="text-sm text-muted-foreground">{track.artist} · {track.bpm} BPM</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{track.note}</p></div>
                  <Badge className="w-fit">Placeholder source</Badge>
                  <Button variant="ghost" size="icon" aria-label={`More actions for ${track.title}`}><MoreHorizontal /></Button>
                </div>
              ))}
            </ContentCard>
          </section>
        ))}
      </div>
    </div>
  );
}
