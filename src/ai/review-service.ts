import { invoke } from "@tauri-apps/api/core";

import type { AiJudgementReview, JudgementEvidencePacket } from "@/domain/models/judgement";

export async function requestAiJudgementReview(evidence: JudgementEvidencePacket): Promise<AiJudgementReview> {
  return invoke<AiJudgementReview>("review_judgement", { evidence });
}
