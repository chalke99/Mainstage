import { create } from "zustand";

import type { DeterministicJudgement } from "@/domain/models/judgement";

type DeveloperState = {
  panelOpen: boolean;
  judgement: DeterministicJudgement | null;
  togglePanel: () => void;
  closePanel: () => void;
  setJudgement: (judgement: DeterministicJudgement) => void;
};

export const useDeveloperStore = create<DeveloperState>((set) => ({
  panelOpen: false,
  judgement: null,
  togglePanel: () => set((state) => ({ panelOpen: !state.panelOpen })),
  closePanel: () => set({ panelOpen: false }),
  setJudgement: (judgement) => set({ judgement }),
}));
