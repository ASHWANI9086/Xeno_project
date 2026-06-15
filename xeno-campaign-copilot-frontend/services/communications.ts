import api from "./api";

export interface Communication {
  id: number;
  campaign_id: number;
  customer_id: number;
  status: string;
}

export function getCommunications() {
  return api.get<Communication[]>("/communications");
}

export function createCommunication(campaign_id: number, customer_id: number) {
  return api.post<Communication>("/communications", {
    campaign_id,
    customer_id,
  });
}
