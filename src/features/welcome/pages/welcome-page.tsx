import { ArrowRight, Check, Disc3, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import { usePreparationStore } from "@/stores/preparation-store";

const principles = [
  { icon: Sparkles, title: "Understand the intention", copy: "Begin with the performance you want to create, not a folder of tracks." },
  { icon: Headphones, title: "Prepare with purpose", copy: "Shape a musical journey while every meaningful decision remains yours." },
  { icon: ShieldCheck, title: "Respect your workflow", copy: "Mainstage works alongside the music tools you already trust." },
];

export function WelcomePage() {
  const navigate = useNavigate();
  const ecosystem = usePreparationStore((state) => state.ecosystem);
  const selectEcosystem = usePreparationStore((state) => state.selectEcosystem);

  const continueToLibrary = () => {
    selectEcosystem();
    navigate("/library");
  };

  return (
    <div className="space-y-10">
      <WorkflowProgress current="connect" />
      <PageHeader
        eyebrow="Welcome"
        title="Bring your music. Prepare with purpose."
        description="Start with the ecosystem that powers your performances. This demonstration keeps every interaction local and simulated."
      />

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <ContentCard className="relative min-h-80 overflow-hidden p-8 md:p-10">
          <div className="absolute inset-x-0 bottom-0 flex h-36 items-end justify-center gap-1.5 opacity-35" aria-hidden="true">
            {[24, 44, 33, 68, 52, 88, 64, 100, 72, 82, 48, 61, 32, 45, 22].map((height, index) => (
              <span key={index} className="w-3 max-w-[4%] rounded-t-full bg-brand" style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="relative z-[1] max-w-xl">
            <Badge>Interactive product demo</Badge>
            <h2 className="mt-7 text-2xl font-semibold tracking-tight md:text-3xl">Mainstage understands musical intent.</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">Move from a real-world event brief to an explainable journey you can shape and return to your workflow.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Warm arrival', 'Funky lift', 'Disco sunset'].map((phase) => <span key={phase} className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs">{phase}</span>)}
            </div>
          </div>
        </ContentCard>

        <ContentCard className="flex flex-col justify-between" aria-labelledby="ecosystem-title">
          <div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary"><Disc3 className="size-5 text-muted-foreground" /></div>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Connect music</p>
            <h2 id="ecosystem-title" className="mt-2 text-xl font-medium">Which DJ ecosystem do you use?</h2>
            <button type="button" onClick={selectEcosystem} className="mt-6 flex w-full items-center justify-between rounded-xl border border-brand bg-brand/5 p-4 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-ring" aria-pressed={ecosystem === "rekordbox"}>
              <span><span className="block font-medium">Rekordbox</span><span className="mt-1 block text-xs text-muted-foreground">Demo music ecosystem</span></span>
              <span className="flex size-6 items-center justify-center rounded-full bg-brand text-white"><Check className="size-3.5" /></span>
            </button>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">No real connection or file access occurs in Sprint 1B.</p>
          </div>
          <Button onClick={continueToLibrary} className="mt-8">Continue with Rekordbox <ArrowRight /></Button>
        </ContentCard>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, copy }) => (
          <div key={title} className="border-t border-border pt-5">
            <Icon className="size-5 text-brand" />
            <h3 className="mt-4 font-medium">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
