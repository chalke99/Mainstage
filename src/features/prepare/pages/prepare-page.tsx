import { ArrowRight, ChevronDown, Clock3, LoaderCircle, Sparkles } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import type { DjRole, EnergyJourney, EventBrief } from "@/domain/models/preparation";
import { usePreparationStore } from "@/stores/preparation-store";

export function PreparePage() {
  const navigate = useNavigate();
  const imported = usePreparationStore((state) => state.importStatus === "ready");
  const storedBrief = usePreparationStore((state) => state.brief);
  const updateBrief = usePreparationStore((state) => state.updateBrief);
  const generatePlan = usePreparationStore((state) => state.generatePlan);
  const [brief, setBrief] = useState<EventBrief>(storedBrief);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!imported) navigate("/library", { replace: true });
  }, [imported, navigate]);

  const update = <Key extends keyof EventBrief>(key: Key, value: EventBrief[Key]) => setBrief((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    updateBrief(brief);
    setGenerating(true);
    window.setTimeout(() => {
      generatePlan();
      navigate("/performance-plan");
    }, 850);
  };

  return (
    <div className="space-y-10">
      <WorkflowProgress current="brief" />
      <PageHeader eyebrow="Describe the event" title="What are you preparing for?" description="Give Mainstage the context that shapes good judgement. The demonstration brief is ready to use and remains fully editable." />

      <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <ContentCard className="space-y-7 p-7 md:p-8">
          <div className="grid gap-5 md:grid-cols-[1fr_180px]">
            <Field label="Event name" htmlFor="event-name"><Input id="event-name" value={brief.eventName} onChange={(event) => update("eventName", event.target.value)} required /></Field>
            <Field label="Duration" htmlFor="duration"><Select id="duration" value={brief.durationMinutes} onChange={(event) => update("durationMinutes", Number(event.target.value))}>{[60, 90, 120, 180, 240].map((minutes) => <option key={minutes} value={minutes}>{minutes} minutes</option>)}</Select></Field>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Your role" htmlFor="role"><Select id="role" value={brief.role} onChange={(event) => update("role", event.target.value as DjRole)}><option value="opener">Opener</option><option value="support">Support</option><option value="headline">Headline</option><option value="closing">Closing</option></Select></Field>
            <Field label="Desired energy journey" htmlFor="energy"><Select id="energy" value={brief.energyJourney} onChange={(event) => update("energyJourney", event.target.value as EnergyJourney)}><option value="slow-build">Slow build</option><option value="steady-rise">Steady rise</option><option value="waves">Waves and contrast</option><option value="high-impact">High impact</option></Select></Field>
          </div>
          <Field label="Venue or setting" htmlFor="venue"><Input id="venue" value={brief.venue} onChange={(event) => update("venue", event.target.value)} required /></Field>
          <Field label="Audience" htmlFor="audience" hint="Who is in the room, and how might they arrive?"><Textarea id="audience" rows={3} value={brief.audience} onChange={(event) => update("audience", event.target.value)} required /></Field>
          <Field label="Musical direction" htmlFor="direction"><Textarea id="direction" rows={3} value={brief.musicalDirection} onChange={(event) => update("musicalDirection", event.target.value)} required /></Field>
          <Field label="Your intent" htmlFor="intent" hint="Describe what you want the performance to become."><Textarea id="intent" rows={4} value={brief.intent} onChange={(event) => update("intent", event.target.value)} required /></Field>

          <details className="group border-t border-border pt-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">Optional constraints <ChevronDown className="size-4 transition group-open:rotate-180" /></summary>
            <div className="mt-5"><Field label="Avoid or exclude" htmlFor="constraints"><Textarea id="constraints" rows={3} value={brief.constraints} onChange={(event) => update("constraints", event.target.value)} /></Field></div>
          </details>

          <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">This sprint generates a deterministic local demonstration.</p>
            <Button type="submit" disabled={generating}>{generating ? <><LoaderCircle className="animate-spin" /> Preparing the journey…</> : <>Prepare performance plan <ArrowRight /></>}</Button>
          </div>
        </ContentCard>

        <aside className="space-y-5">
          <ContentCard><Sparkles className="size-5 text-brand" /><h2 className="mt-5 font-medium">Intent before genre</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">The brief begins with the event, audience, role, and intended journey. Musical labels support that context rather than replacing it.</p></ContentCard>
          <ContentCard><Clock3 className="size-5 text-brand" /><p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Demonstration thesis</p><p className="mt-3 text-sm leading-6">Support the room rather than dominate it. Build trust slowly, earn a communal sunset peak, and leave a warm handover.</p></ContentCard>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return <div><label htmlFor={htmlFor} className="text-sm font-medium">{label}</label>{hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}<div className="mt-2">{children}</div></div>;
}
