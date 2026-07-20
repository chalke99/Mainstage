import { ArrowRight, CalendarDays, MapPin, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

const examples = ["Opening for a funk and breaks headliner", "Wedding for 150 guests aged 30–55", "Funky afternoon terrace session"];

export function PreparePage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="New preparation" title="Describe the performance." description="Start with the room, the people, and where you want to take them. Mainstage will eventually help turn that intent into a musical journey." />
      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <ContentCard className="p-7 md:p-8">
          <label htmlFor="event-brief" className="text-sm font-medium">What are you preparing for?</label>
          <textarea id="event-brief" className="mt-4 min-h-48 w-full resize-none rounded-xl border border-border bg-background px-4 py-4 text-base leading-7 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="For example: A warm-up set for a small club. Keep it deep and percussive, build trust slowly, and leave room for the headliner." />
          <div className="mt-5 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">Placeholder only · no AI behaviour in Sprint 1A</p>
            <Button asChild><Link to="/performance-plan">Preview foundation <ArrowRight /></Link></Button>
          </div>
        </ContentCard>
        <div className="space-y-5">
          <ContentCard>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Helpful context</p>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex gap-3"><CalendarDays className="mt-0.5 size-4 text-brand" /><span>What kind of event is it?</span></div>
              <div className="flex gap-3"><UsersRound className="mt-0.5 size-4 text-brand" /><span>Who will be in the room?</span></div>
              <div className="flex gap-3"><MapPin className="mt-0.5 size-4 text-brand" /><span>What should the journey feel like?</span></div>
            </div>
          </ContentCard>
          <div>
            <p className="mb-3 text-xs text-muted-foreground">Example briefs</p>
            <div className="space-y-2">
              {examples.map((example) => <button key={example} type="button" className="flex w-full items-center gap-3 rounded-xl border border-border/70 px-4 py-3 text-left text-sm text-muted-foreground transition hover:border-border hover:bg-accent hover:text-foreground"><Sparkles className="size-4 shrink-0" />{example}</button>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
