import { Database, HardDrive, Info, Moon, ShieldCheck } from "lucide-react";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import { usePreparationStore } from "@/stores/preparation-store";

export function SettingsPage() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const importStatus = usePreparationStore((state) => state.importStatus);
  const djSoftware = usePreparationStore((state) => state.djSoftware);
  const softwareName = ({ rekordbox: "Rekordbox", traktor: "Traktor", serato: "Serato", "engine-dj": "Engine DJ", virtualdj: "VirtualDJ", other: "Other" } as const)[djSoftware ?? "other"];
  const settings = [
    { icon: HardDrive, title: "DJ software", copy: importStatus === "ready" ? `${softwareName} music library is ready.` : `${softwareName} is selected.`, action: "Connected" },
    { icon: ShieldCheck, title: "Privacy and data", copy: "Your preparation stays private and under your control.", action: "Review" },
    { icon: Database, title: "Preparation history", copy: "Saved preparation history is not available yet.", action: "Unavailable" },
  ];

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Application" title="Settings" description="Preferences and future music source controls, kept separate from the preparation workspace." />
      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <ContentCard className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-4"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary"><Moon className="size-4 text-muted-foreground" /></div><div><h2 className="font-medium">Appearance</h2><p className="mt-1 text-sm text-muted-foreground">Mainstage defaults to dark and remains equally considered in light.</p></div></div>
            <Button variant="outline" onClick={toggleTheme}>Use {theme === "dark" ? "light" : "dark"} theme</Button>
          </ContentCard>
          {settings.map(({ icon: Icon, title, copy, action }) => (
            <ContentCard key={title} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary"><Icon className="size-4 text-muted-foreground" /></div><div><h2 className="font-medium">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{copy}</p></div></div>
              <Button variant="outline" disabled>{action}</Button>
            </ContentCard>
          ))}
        </div>
        <ContentCard className="h-fit">
          <Info className="size-5 text-brand" />
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">About</p>
          <h2 className="mt-2 text-lg font-medium">Mainstage 0.1.0</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">A focused preparation environment for building better performances.</p>
        </ContentCard>
      </section>
    </div>
  );
}
