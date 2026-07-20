import { Clock3, Disc3, FolderOpen, Music2, Plus } from "lucide-react";

import { ContentCard } from "@/components/layout/content-card";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

const metrics = [
  { label: "Tracks", value: "—", icon: Music2 },
  { label: "Playlists", value: "—", icon: FolderOpen },
  { label: "History", value: "—", icon: Clock3 },
];

export function LibraryPage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Music" title="Library" description="A quiet, source-neutral view of the music available for preparation." action={<Button disabled><Plus /> Connect music</Button>} />
      <section className="grid gap-4 sm:grid-cols-3">
        {metrics.map(({ label, value, icon: Icon }) => (
          <ContentCard key={label} className="flex items-center justify-between">
            <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div>
            <Icon className="size-5 text-muted-foreground" />
          </ContentCard>
        ))}
      </section>
      <EmptyState icon={Disc3} title="Your music will appear here" description="Music connections are deliberately outside Sprint 1A. This space is ready for source summaries and preparation context without becoming a library administration tool." action={<Button variant="outline" disabled>Connections coming later</Button>} />
    </div>
  );
}
