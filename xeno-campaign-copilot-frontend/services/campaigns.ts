import api from "./api";

export interface Campaign {
  id: number;
  name: string;
  segment_rule: string;
  status: string;
}

export interface CampaignCreatePayload {
  name: string;
  segment_rule: string;  channel: string;
  message: string;}

export function getCampaigns() {
  return api.get<Campaign[]>("/campaigns");
}

export function createCampaign(payload: CampaignCreatePayload) {
  return api.post<Campaign>("/campaigns", payload);
}
