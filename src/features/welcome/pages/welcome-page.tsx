import { ArrowRight, Headphones, Library, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const principles = [
  { icon: Sparkles, title: "Understand the intention", copy: "Begin with the performance you want to create, not a folder of tracks." },
  { icon: Headphones, title: "Prepare with purpose", copy: "Shape a musical journey while every meaningful decision remains yours." },
  { icon: ShieldCheck, title: "Respect your workflow", copy: "Mainstage works alongside the music tools you already trust." },
];

export function WelcomePage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Welcome"
        title="Prepare the performance, not the files."
        description="Mainstage is a calm workspace for turning musical intent into a performance plan you understand and control."
        action={<Button asChild><Link to="/prepare">Start preparing <ArrowRight /></Link></Button>}
      />

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <ContentCard className="relative min-h-80 overflow-hidden p-8 md:p-10">
          <div className="absolute inset-x-0 bottom-0 flex h-36 items-end justify-center gap-1.5 opacity-35" aria-hidden="true">
            {[24, 44, 33, 68, 52, 88, 64, 100, 72, 82, 48, 61, 32, 45, 22].map((height, index) => (
              <span key={index} className="w-3 max-w-[4%] rounded-t-full bg-brand" style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="relative z-[1] max-w-xl">
            <Badge>Foundation preview</Badge>
            <h2 className="mt-7 text-2xl font-semibold tracking-tight md:text-3xl">What are you preparing for?</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">A warm terrace session that starts soulful and finds its way to disco by sunset.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Warm arrival', 'Funky lift', 'Disco sunset'].map((phase) => <span key={phase} className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs">{phase}</span>)}
            </div>
          </div>
        </ContentCard>

        <ContentCard className="flex flex-col justify-between">
          <div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary"><Library className="size-5 text-muted-foreground" /></div>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Music source</p>
            <h2 className="mt-2 text-xl font-medium">Nothing connected yet</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Your library will remain local and under your control when music connections arrive in a future sprint.</p>
          </div>
          <Button variant="outline" asChild className="mt-8"><Link to="/library">View library space <ArrowRight /></Link></Button>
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
