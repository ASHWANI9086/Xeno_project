import api from "./api";

export interface AiMessageResponse {
  message: string;
}

export function generateMessage(segmentRule: string) {
  return api.post<AiMessageResponse>("/ai/generate-message", {
    segment_rule: segmentRule,
  });
}
