import { create } from "zustand";

import type { AiJudgementReview, AiReviewStatus, DeterministicJudgement, JudgementEvidencePacket } from "@/domain/models/judgement";

type DeveloperState = {
  panelOpen: boolean;
  judgement: DeterministicJudgement | null;
  evidencePacket: JudgementEvidencePacket | null;
  aiReview: AiJudgementReview | null;
  aiReviewStatus: AiReviewStatus;
  aiReviewError: string | null;
  togglePanel: () => void;
  closePanel: () => void;
  setJudgement: (judgement: DeterministicJudgement) => void;
  setEvidencePacket: (evidencePacket: JudgementEvidencePacket) => void;
  beginAiReview: () => void;
  completeAiReview: (aiReview: AiJudgementReview) => void;
  failAiReview: (message: string) => void;
};

export const useDeveloperStore = create<DeveloperState>((set) => ({
  panelOpen: false,
  judgement: null,
  evidencePacket: null,
  aiReview: null,
  aiReviewStatus: "idle",
  aiReviewError: null,
  togglePanel: () => set((state) => ({ panelOpen: !state.panelOpen })),
  closePanel: () => set({ panelOpen: false }),
  setJudgement: (judgement) => set({ judgement }),
  setEvidencePacket: (evidencePacket) => set({ evidencePacket, aiReview: null, aiReviewStatus: "idle", aiReviewError: null }),
  beginAiReview: () => set({ aiReviewStatus: "reviewing", aiReviewError: null }),
  completeAiReview: (aiReview) => set({ aiReview, aiReviewStatus: "complete", aiReviewError: null }),
  failAiReview: (aiReviewError) => set({ aiReviewStatus: "unavailable", aiReviewError }),
}));
