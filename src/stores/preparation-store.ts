import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { EventBrief, ExportStatus, ImportStatus, PerformancePlan, SectionEnergy } from "@/domain/models/preparation";
import { demoBrief } from "@/mocks/demo-brief";
import { createMockPerformancePlan } from "@/mocks/performance-plan";

type PreparationState = {
  ecosystem: "rekordbox" | null;
  importStatus: ImportStatus;
  brief: EventBrief;
  plan: PerformancePlan | null;
  exportStatus: ExportStatus;
  destinationName: string;
  selectEcosystem: () => void;
  setImportStatus: (status: ImportStatus) => void;
  updateBrief: (brief: EventBrief) => void;
  generatePlan: () => void;
  removeTrack: (sectionId: string, trackId: string) => void;
  replaceTrack: (sectionId: string, trackId: string, replacementId: string) => void;
  moveTrack: (sectionId: string, trackId: string, direction: "up" | "down") => void;
  setSectionEnergy: (sectionId: string, energy: SectionEnergy) => void;
  setSectionInstruction: (sectionId: string, instruction: string) => void;
  setDestinationName: (name: string) => void;
  setExportStatus: (status: ExportStatus) => void;
  resetDemo: () => void;
};

export const usePreparationStore = create<PreparationState>()(
  persist(
    (set, get) => ({
      ecosystem: null,
      importStatus: "not-started",
      brief: demoBrief,
      plan: null,
      exportStatus: "not-started",
      destinationName: `${demoBrief.eventName} — Mainstage`,
      selectEcosystem: () => set({ ecosystem: "rekordbox" }),
      setImportStatus: (importStatus) => set({ importStatus }),
      updateBrief: (brief) => set({ brief, exportStatus: "not-started", destinationName: `${brief.eventName} — Mainstage` }),
      generatePlan: () => {
        const current = get().plan;
        set({ plan: createMockPerformancePlan(get().brief, (current?.revision ?? 0) + 1), exportStatus: "not-started" });
      },
      removeTrack: (sectionId, trackId) => set((state) => ({ plan: updateSection(state.plan, sectionId, (section) => ({ ...section, tracks: section.tracks.filter((track) => track.trackId !== trackId) })) })),
      replaceTrack: (sectionId, trackId, replacementId) => set((state) => ({ plan: updateSection(state.plan, sectionId, (section) => ({
        ...section,
        tracks: section.tracks.map((track) => track.trackId === trackId ? { trackId: replacementId, reason: "An alternative route that preserves this phase's purpose while changing its musical character.", transitionNote: "Review the new transition in context before committing it to the performance." } : track),
        alternatives: section.alternatives.filter((id) => id !== replacementId).concat(trackId),
      })) })),
      moveTrack: (sectionId, trackId, direction) => set((state) => ({ plan: updateSection(state.plan, sectionId, (section) => {
        const tracks = [...section.tracks];
        const index = tracks.findIndex((track) => track.trackId === trackId);
        const target = direction === "up" ? index - 1 : index + 1;
        if (index < 0 || target < 0 || target >= tracks.length) return section;
        [tracks[index], tracks[target]] = [tracks[target], tracks[index]];
        return { ...section, tracks };
      }) })),
      setSectionEnergy: (sectionId, energy) => set((state) => ({ plan: updateSection(state.plan, sectionId, (section) => ({ ...section, energy })) })),
      setSectionInstruction: (sectionId, instruction) => set((state) => ({ plan: updateSection(state.plan, sectionId, (section) => ({ ...section, instruction: instruction.trim() || undefined })) })),
      setDestinationName: (destinationName) => set({ destinationName }),
      setExportStatus: (exportStatus) => set({ exportStatus }),
      resetDemo: () => set({ ecosystem: null, importStatus: "not-started", brief: demoBrief, plan: null, exportStatus: "not-started", destinationName: `${demoBrief.eventName} — Mainstage` }),
    }),
    { name: "mainstage-demo-preparation" },
  ),
);

function updateSection(plan: PerformancePlan | null, sectionId: string, update: (section: PerformancePlan["sections"][number]) => PerformancePlan["sections"][number]) {
  if (!plan) return null;
  return { ...plan, sections: plan.sections.map((section) => section.id === sectionId ? update(section) : section) };
}
