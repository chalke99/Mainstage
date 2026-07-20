import { ArrowRight, Check, Disc3 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import { type DjSoftware, usePreparationStore } from "@/stores/preparation-store";

const softwareOptions: Array<{ id: DjSoftware; label: string }> = [
  { id: "rekordbox", label: "Rekordbox" },
  { id: "traktor", label: "Traktor" },
  { id: "serato", label: "Serato" },
  { id: "engine-dj", label: "Engine DJ" },
  { id: "virtualdj", label: "VirtualDJ" },
  { id: "other", label: "Other" },
];

export function WelcomePage() {
  const navigate = useNavigate();
  const onboardingVersion = usePreparationStore((state) => state.onboardingVersion);
  const djSoftware = usePreparationStore((state) => state.djSoftware);
  const selectDjSoftware = usePreparationStore((state) => state.selectDjSoftware);
  const [selected, setSelected] = useState<DjSoftware | null>(null);
  const firstOptionRef = useRef<HTMLButtonElement>(null);
  const onboardingOpen = onboardingVersion < 1 || !djSoftware;

  useEffect(() => {
    if (onboardingOpen) firstOptionRef.current?.focus();
  }, [onboardingOpen]);

  const continueToLibrary = () => {
    if (!selected) return;
    selectDjSoftware(selected);
    navigate("/library");
  };

  const connectedLabel = softwareOptions.find((option) => option.id === djSoftware)?.label;

  return (
    <div className="space-y-10">
      <WorkflowProgress current="connect" />

      <section className="relative grid min-h-[610px] place-items-center overflow-hidden py-16 text-center">
        <div className="absolute inset-x-0 bottom-6 flex h-44 items-end justify-center gap-2 opacity-20" aria-hidden="true">
          {[18, 32, 24, 48, 38, 62, 52, 82, 64, 100, 70, 88, 56, 68, 42, 52, 30, 38, 20].map((height, index) => (
            <span key={index} className="w-2.5 rounded-full bg-brand" style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="relative z-[1] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">Mainstage</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">Every great set starts before the booth.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Connect your music library and prepare every performance with intention.</p>
          {!onboardingOpen && (
            <div className="mt-9 flex flex-col items-center gap-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="size-4 text-brand" /> {connectedLabel} connected</p>
              <Button onClick={() => navigate("/library")}>Open music library <ArrowRight /></Button>
            </div>
          )}
        </div>
      </section>

      {onboardingOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-6 backdrop-blur-sm">
          <section role="dialog" aria-modal="true" aria-labelledby="connect-title" aria-describedby="connect-description" className="w-full max-w-xl rounded-2xl border border-border bg-card p-7 shadow-2xl md:p-8">
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary"><Disc3 className="size-5 text-brand" /></div>
            <h2 id="connect-title" className="mt-6 text-2xl font-semibold tracking-tight">Connect your music</h2>
            <p id="connect-description" className="mt-2 text-sm text-muted-foreground">Choose the DJ software you use.</p>

            <div className="mt-7 grid grid-cols-2 gap-3" role="radiogroup" aria-label="DJ software">
              {softwareOptions.map((option, index) => {
                const active = selected === option.id;
                return (
                  <button
                    key={option.id}
                    ref={index === 0 ? firstOptionRef : undefined}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(option.id)}
                    className={`flex min-h-14 items-center justify-between rounded-xl border px-4 text-left text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-ring ${active ? "border-brand bg-brand/10" : "border-border hover:bg-accent"}`}
                  >
                    {option.label}
                    <span className={`flex size-5 items-center justify-center rounded-full border ${active ? "border-brand bg-brand text-white" : "border-border"}`}>{active && <Check className="size-3" />}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs text-muted-foreground">This preview currently uses a sample music library.</p>
            <Button onClick={continueToLibrary} disabled={!selected} className="mt-7 w-full">Continue <ArrowRight /></Button>
          </section>
        </div>
      )}
    </div>
  );
}
