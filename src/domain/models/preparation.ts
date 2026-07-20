/** Source-neutral domain language. No UI or connector-specific types belong here. */
export type MusicalKey = `${number}${"A" | "B"}`;
export type TrackAvailability = "available" | "unavailable";
export type TrackRole = "warm-up" | "bridge" | "anchor" | "trust" | "peak" | "release" | "recovery" | "reset" | "closer" | "wildcard";

export type LibraryTrack = {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  musicalKey: MusicalKey;
  genre: string;
  durationSeconds?: number;
  rating?: 1 | 2 | 3 | 4 | 5;
  comments?: string;
  label?: string;
  sourceUrl?: string;
  source: string;
  availability: TrackAvailability;
  lastPlayed?: string;
  roles: TrackRole[];
  familiarity?: "low" | "medium" | "high";
};

export type DjRole = "opener" | "support" | "headline" | "closing";
export type EnergyJourney = "slow-build" | "steady-rise" | "waves" | "high-impact";

export type EventBrief = {
  eventName: string;
  durationMinutes: number;
  role: DjRole;
  venue: string;
  audience: string;
  musicalDirection: string;
  energyJourney: EnergyJourney;
  constraints: string;
  intent: string;
};

export type SectionEnergy = 1 | 2 | 3 | 4 | 5;

export type PlanTrack = {
  trackId: string;
  reason: string;
  transitionNote?: string;
  locked?: boolean;
};

export type PerformanceSection = {
  id: string;
  name: string;
  purpose: string;
  energy: SectionEnergy;
  suggestedMinutes: number;
  instruction?: string;
  tracks: PlanTrack[];
  alternatives: string[];
};

export type PerformancePlan = {
  id: string;
  eventName: string;
  thesis: string;
  generatedAt: string;
  revision: number;
  sections: PerformanceSection[];
};

export type ImportStatus = "not-started" | "importing" | "ready" | "error";
export type ExportStatus = "not-started" | "exporting" | "complete";
