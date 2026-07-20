/** Source-neutral domain language. No UI or connector-specific types belong here. */
export type PreparationStatus = "draft" | "ready" | "exported";

export type PreparationSummary = {
  id: string;
  title: string;
  brief: string;
  status: PreparationStatus;
  trackCount: number;
  updatedAt: string;
};

export type PerformancePhase = {
  id: string;
  name: string;
  purpose: string;
  energy: "low" | "building" | "high" | "resolving";
};
