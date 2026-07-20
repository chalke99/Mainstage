import { Bookmark, ExternalLink, Radar, Scale, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ContentCard } from "@/components/layout/content-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DiscoveryFreshness, DiscoveryTrack } from "@/domain/models/discovery";
import type { EventBrief } from "@/domain/models/preparation";
import { discoverySource } from "@/discovery/sources/snapshot-discovery-source";

export function DiscoveryRadar({ brief }: { brief: EventBrief }) {
  const [tracks, setTracks] = useState<DiscoveryTrack[]>([]);
  const [freshness, setFreshness] = useState<DiscoveryFreshness>("cached");
  const [retrievedAt, setRetrievedAt] = useState("");
  const [interesting, setInteresting] = useState<string[]>([]);
  const [compared, setCompared] = useState<string[]>([]);

  useEffect(() => {
    void discoverySource.fetchRecent({ genres: genresForBrief(brief), limit: 3 }).then((result) => {
      setTracks(result.tracks);
      setFreshness(result.freshness);
      setRetrievedAt(result.retrievedAt);
    });
  }, [brief]);

  if (tracks.length === 0) return null;

  return (
    <section className="border-t border-border pt-8" aria-labelledby="radar-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><Radar className="size-4 text-brand" /><p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">Real-world discovery</p></div>
          <h2 id="radar-title" className="mt-3 text-2xl font-medium">On the radar</h2>
          <p className="mt-2 text-sm text-muted-foreground">Recent releases that may strengthen this performance.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Badge>{freshnessLabel[freshness]}</Badge><span>Retrieved {formatDate(retrievedAt)}</span></div>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {tracks.map((track) => {
          const isInteresting = interesting.includes(track.id);
          const isCompared = compared.includes(track.id);
          return (
            <ContentCard key={track.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="font-medium leading-6">{track.title}</p><p className="mt-1 text-sm text-muted-foreground">{track.artist}</p></div>
                <Badge className="shrink-0">Not in your library</Badge>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{[track.label, track.genre, track.releaseDate && formatDate(track.releaseDate)].filter(Boolean).join(" · ")}</p>
              <p className="mt-4 text-sm leading-6">{reasonFor(track, brief)}</p>
              {isCompared && <p className="mt-3 border-l-2 border-brand pl-3 text-xs leading-5 text-muted-foreground">Compared with your brief: this offers a different route through the same musical intention. Treat it as a possibility, not a replacement.</p>}
              <div className="mt-5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <p>Discovered via <span className="font-medium text-foreground">{track.sourceName}</span></p>
                <p className="mt-1">Retrieved {formatDate(track.retrievedAt)}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant={isInteresting ? "secondary" : "outline"} size="sm" onClick={() => setInteresting((current) => toggle(current, track.id))}><Bookmark /> {isInteresting ? "Interesting" : "Mark interesting"}</Button>
                <Button variant="ghost" size="sm" onClick={() => setCompared((current) => toggle(current, track.id))}><Scale /> Compare with brief</Button>
                <Button variant="ghost" size="sm" asChild><a href={track.sourceUrl} target="_blank" rel="noreferrer">Open at source <ExternalLink /></a></Button>
                <Button variant="ghost" size="sm" onClick={() => setTracks((current) => current.filter((item) => item.id !== track.id))}><X /> Dismiss</Button>
              </div>
            </ContentCard>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Radar releases stay separate from your library, crates, Performance Strategy, and export.</p>
    </section>
  );
}

const freshnessLabel: Record<DiscoveryFreshness, string> = { current: "Current", cached: "Cached", "refresh-unavailable": "Refresh unavailable" };

function genresForBrief(brief: EventBrief) {
  const text = `${brief.musicalDirection} ${brief.intent}`.toLowerCase();
  if (text.includes("funk") || text.includes("soul") || text.includes("disco")) return ["disco", "funky", "house"];
  if (text.includes("break")) return ["breakbeat"];
  if (text.includes("drum") || text.includes("jungle")) return ["drum & bass"];
  return ["house"];
}

function reasonFor(track: DiscoveryTrack, brief: EventBrief) {
  const direction = brief.musicalDirection.toLowerCase();
  if (track.genre?.includes("Disco") && (direction.includes("soul") || direction.includes("funk"))) return "Fits the soulful, funky direction and offers a fresh route into the lift without spending the peak too early.";
  if (track.genre?.includes("Funky")) return "Could strengthen the rhythmic lift while keeping the room warm, legible, and short of full peak energy.";
  if (track.genre === "House") return "Adds contemporary house movement that could work as a bridge from warm grooves into a more focused dancefloor pulse.";
  if (track.genre === "Breakbeat") return "Introduces broken-beat contrast that could reset the room before the next rise in energy.";
  return "Offers a current alternative worth comparing with the brief's intended energy journey and transition needs.";
}

function toggle(values: string[], id: string) {
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}
