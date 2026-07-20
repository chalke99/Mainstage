import { AlertTriangle, ArrowRight, CheckCircle2, Clock3, FolderOpen, History, LoaderCircle, Music2, RefreshCcw, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { AlbumArt } from "@/components/music/album-art";
import { Button } from "@/components/ui/button";
import { WorkflowProgress } from "@/components/workflow/workflow-progress";
import { mockLibrary } from "@/mocks/library";
import { usePreparationStore } from "@/stores/preparation-store";

export function LibraryPage() {
  const navigate = useNavigate();
  const djSoftware = usePreparationStore((state) => state.djSoftware);
  const importStatus = usePreparationStore((state) => state.importStatus);
  const setImportStatus = usePreparationStore((state) => state.setImportStatus);
  const [pendingMode, setPendingMode] = useState<"success" | "error">("success");

  useEffect(() => {
    if (!djSoftware) navigate("/welcome", { replace: true });
  }, [djSoftware, navigate]);

  useEffect(() => {
    if (importStatus !== "importing") return;
    const timer = window.setTimeout(() => setImportStatus(pendingMode === "error" ? "error" : "ready"), 900);
    return () => window.clearTimeout(timer);
  }, [importStatus, pendingMode, setImportStatus]);

  const startImport = (mode: "success" | "error") => {
    setPendingMode(mode);
    setImportStatus("importing");
  };

  const available = mockLibrary.filter((track) => track.availability === "available").length;
  const recentlyPlayed = mockLibrary.filter((track) => track.lastPlayed).length;
  const genres = new Set(mockLibrary.map((track) => track.genre)).size;
  const favourites = mockLibrary.filter((track) => track.rating === 5).length;

  return (
    <div className="space-y-10">
      <WorkflowProgress current="connect" />
      <PageHeader eyebrow="Your collection" title="Music Library" description="Your tracks, playlists, history, and favourites in one calm preparation space." />

      {importStatus === "not-started" && (
        <ContentCard className="grid min-h-80 place-items-center p-8 text-center">
          <div className="max-w-lg">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary"><FolderOpen className="size-6 text-brand" /></div>
            <h2 className="mt-6 text-xl font-medium">Bring your collection into focus</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Read your tracks, playlists, ratings, comments, availability, and recent play history.</p>
            <Button onClick={() => startImport("success")} className="mt-7">Scan music library <ArrowRight /></Button>
          </div>
        </ContentCard>
      )}

      {importStatus === "importing" && (
        <ContentCard className="grid min-h-80 place-items-center p-8 text-center" aria-live="polite" aria-busy="true">
          <div><LoaderCircle className="mx-auto size-7 animate-spin text-brand" /><h2 className="mt-5 text-lg font-medium">Reading your collection</h2><p className="mt-2 text-sm text-muted-foreground">Finding tracks, playlists, history, and favourites…</p></div>
        </ContentCard>
      )}

      {importStatus === "error" && (
        <ContentCard className="grid min-h-80 place-items-center p-8 text-center" role="alert">
          <div className="max-w-lg"><div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary"><AlertTriangle className="size-6 text-brand" /></div><h2 className="mt-6 text-xl font-medium">We couldn't read this music library</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Your source remains untouched and no progress has been lost.</p><Button onClick={() => startImport("success")} className="mt-7"><RefreshCcw /> Try again</Button></div>
        </ContentCard>
      )}

      {importStatus === "ready" && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Library summary">
            {[
              { label: "Tracks", value: mockLibrary.length, detail: `${available} available`, icon: Music2 },
              { label: "Genres", value: genres, detail: "Source labels preserved", icon: FolderOpen },
              { label: "Recently played", value: recentlyPlayed, detail: "Recent sessions", icon: History },
              { label: "Favourites", value: favourites, detail: "Rated five stars", icon: Star },
            ].map(({ label, value, detail, icon: Icon }) => <ContentCard key={label} className="flex items-center justify-between"><div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></div><Icon className="size-5 text-brand" /></ContentCard>)}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1fr_300px]">
            <ContentCard className="p-0">
              <div className="flex items-center justify-between border-b border-border/70 p-5"><div><h2 className="font-medium">Your collection at a glance</h2><p className="mt-1 text-xs text-muted-foreground">A few tracks ready for your next preparation</p></div><CheckCircle2 className="size-5 text-brand" /></div>
              {mockLibrary.slice(0, 5).map((track) => (
                <div key={track.id} className="flex items-center gap-4 border-b border-border/70 p-4 last:border-b-0">
                  <AlbumArt seed={track.id} size="sm" />
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{track.title}</p><p className="truncate text-xs text-muted-foreground">{track.artist} · {track.genre}</p></div>
                  <div className="hidden text-right text-xs text-muted-foreground sm:block"><p>{track.bpm} BPM · {track.musicalKey}</p><p className="mt-1">{"★".repeat(track.rating)}</p></div>
                </div>
              ))}
            </ContentCard>
            <div className="space-y-4">
              <ContentCard><Clock3 className="size-5 text-brand" /><h2 className="mt-5 font-medium">Ready to prepare</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Warm-ups, bridges, anchors, peaks, resets, recovery tracks, and closers are ready to shape around the event.</p><Button onClick={() => navigate("/prepare")} className="mt-6 w-full">Prepare an event <ArrowRight /></Button></ContentCard>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
