import { ArrowRight, Check, ChevronDown, LoaderCircle, Sparkles } from "lucide-react";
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
import { demoBrief } from "@/mocks/demo-brief";
import { usePreparationStore } from "@/stores/preparation-store";

const exampleDescription = `Sunset terrace.

Mixed crowd.

Warm soulful start.

Funky lift.

Peak around golden hour.

Finish with something emotional rather than explosive.`;

export function PreparePage() {
  const navigate = useNavigate();
  const imported = usePreparationStore((state) => state.importStatus === "ready");
  const updateBrief = usePreparationStore((state) => state.updateBrief);
  const generatePlan = usePreparationStore((state) => state.generatePlan);
  const [description, setDescription] = useState("");
  const [brief, setBrief] = useState<EventBrief | null>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!imported) navigate("/library", { replace: true });
  }, [imported, navigate]);

  const understandEvent = (event: FormEvent) => {
    event.preventDefault();
    const understoodBrief = understandDescription(description);
    setBrief(understoodBrief);
    updateBrief(understoodBrief);
  };

  const createStrategy = () => {
    if (!brief) return;
    setGenerating(true);
    window.setTimeout(() => {
      generatePlan();
      navigate("/performance-plan");
    }, 850);
  };

  const update = <Key extends keyof EventBrief>(key: Key, value: EventBrief[Key]) => {
    if (!brief) return;
    const updatedBrief = { ...brief, [key]: value };
    setBrief(updatedBrief);
    updateBrief(updatedBrief);
  };

  return (
    <div className="space-y-10">
      <WorkflowProgress current="brief" />
      <PageHeader eyebrow="Prepare event" title="What are you playing, and what do you want the room to become?" description="Describe the gig as you would to another DJ. Mainstage will shape it into a brief you can refine." />

      <div className="mx-auto max-w-4xl space-y-6">
        <form onSubmit={understandEvent}>
          <ContentCard className="p-7 md:p-9">
            <label htmlFor="event-description" className="text-sm font-medium">Describe the gig</label>
            <Textarea
              id="event-description"
              rows={9}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setBrief(null);
              }}
              placeholder={exampleDescription}
              className="mt-3 resize-none text-base leading-7"
              required
              autoFocus
            />
            <div className="mt-6 flex justify-end">
              <Button type="submit" disabled={!description.trim()}><Sparkles /> Shape my brief</Button>
            </div>
          </ContentCard>
        </form>

        {brief && (
          <section className="animate-in fade-in slide-in-from-bottom-2" aria-live="polite">
            <ContentCard className="p-7 md:p-9">
              <div className="flex items-start gap-4 border-b border-border pb-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Check className="size-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">Mainstage understands</p>
                  <h2 className="mt-2 text-xl font-medium">{brief.eventName}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Here’s the performance Mainstage will prepare around.</p>
                </div>
              </div>

              <div className="space-y-7 py-7">
                <div className="grid gap-5 md:grid-cols-[1fr_180px]">
                  <Field label="Gig name" htmlFor="event-name"><Input id="event-name" value={brief.eventName} onChange={(event) => update("eventName", event.target.value)} /></Field>
                  <Field label="Set length" htmlFor="duration"><Select id="duration" value={brief.durationMinutes} onChange={(event) => update("durationMinutes", Number(event.target.value))}>{[60, 90, 120, 180, 240].map((minutes) => <option key={minutes} value={minutes}>{minutes} minutes</option>)}</Select></Field>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Your slot" htmlFor="role"><Select id="role" value={brief.role} onChange={(event) => update("role", event.target.value as DjRole)}><option value="opener">Warm-up</option><option value="support">Support</option><option value="headline">Headline</option><option value="closing">Closing</option></Select></Field>
                  <Field label="Energy journey" htmlFor="energy"><Select id="energy" value={brief.energyJourney} onChange={(event) => update("energyJourney", event.target.value as EnergyJourney)}><option value="slow-build">Slow build</option><option value="steady-rise">Steady rise</option><option value="waves">Waves and contrast</option><option value="high-impact">High impact</option></Select></Field>
                </div>
                <Field label="Room" htmlFor="venue"><Input id="venue" value={brief.venue} onChange={(event) => update("venue", event.target.value)} /></Field>
                <Field label="Crowd" htmlFor="audience"><Textarea id="audience" rows={3} value={brief.audience} onChange={(event) => update("audience", event.target.value)} /></Field>
                <Field label="Musical direction" htmlFor="direction"><Textarea id="direction" rows={3} value={brief.musicalDirection} onChange={(event) => update("musicalDirection", event.target.value)} /></Field>
                <Field label="What the room should become" htmlFor="intent"><Textarea id="intent" rows={3} value={brief.intent} onChange={(event) => update("intent", event.target.value)} /></Field>
                <details className="group border-t border-border pt-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">Boundaries <ChevronDown className="size-4 transition group-open:rotate-180" /></summary>
                  <div className="mt-5"><Field label="Keep clear of" htmlFor="constraints"><Textarea id="constraints" rows={3} value={brief.constraints} onChange={(event) => update("constraints", event.target.value)} /></Field></div>
                </details>
              </div>

              <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">Fine-tune the brief until it sounds like the set you intend to play.</p>
                <Button type="button" onClick={createStrategy} disabled={generating}>{generating ? <><LoaderCircle className="animate-spin" /> Shaping the journey…</> : <>Create performance strategy <ArrowRight /></>}</Button>
              </div>
            </ContentCard>
          </section>
        )}

        {!brief && <p className="text-center text-sm text-muted-foreground">A few lines are enough: room, crowd, warm-up, peak, closer, and anything you want kept out of the crate.</p>}
      </div>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return <div><label htmlFor={htmlFor} className="text-sm font-medium">{label}</label><div className="mt-2">{children}</div></div>;
}

function understandDescription(description: string): EventBrief {
  const text = description.toLowerCase();
  const duration = description.match(/(\d{2,3})\s*(?:-|\s)?minute/i)?.[1];
  const isWedding = text.includes("wedding");
  const isOpening = text.includes("opening") || text.includes("warm-up") || text.includes("warm up");
  const isClosing = text.includes("closing") || text.includes("close the night");
  const isRooftop = text.includes("rooftop") || text.includes("terrace");
  const isBalearic = text.includes("balearic");
  const isFunky = text.includes("funk");
  const wantsWaves = text.includes("waves") || text.includes("contrast");
  const wantsEmotionalCloser = text.includes("emotional") || text.includes("emotive");

  return {
    ...demoBrief,
    eventName: isWedding ? "Wedding Celebration" : isRooftop ? "Golden Hour Terrace" : "Upcoming Performance",
    durationMinutes: duration ? Number(duration) : demoBrief.durationMinutes,
    role: isClosing ? "closing" : isOpening ? "opener" : demoBrief.role,
    venue: isRooftop ? "Hotel rooftop terrace, moving into sunset" : demoBrief.venue,
    audience: isWedding ? "Mixed-age wedding guests with different musical reference points" : demoBrief.audience,
    musicalDirection: isBalearic || isFunky ? `${isFunky ? "Soulful funk and warm grooves" : "Soulful grooves"}${isBalearic ? ", Balearic textures" : ""}, building toward an uplifting release` : demoBrief.musicalDirection,
    energyJourney: wantsWaves ? "waves" : text.includes("slow") ? "slow-build" : demoBrief.energyJourney,
    intent: wantsEmotionalCloser
      ? "Build warmth and trust, earn a funky lift around golden hour, then close with something emotional rather than explosive."
      : text.includes("euphoric")
      ? "Build trust slowly, let soulful warmth become euphoric naturally, and keep the peak intimate rather than oversized."
      : demoBrief.intent,
    constraints: text.includes("festival") || text.includes("explosive") ? "Avoid aggressive drops and oversized energy. Let the peak feel earned and keep the closer emotionally resonant." : demoBrief.constraints,
  };
}
