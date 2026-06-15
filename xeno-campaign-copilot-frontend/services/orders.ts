import api from "./api";

export interface OrderCreatePayload {
  customer_id: number;
  amount: number;
}

export function createOrder(payload: OrderCreatePayload) {
  return api.post<void>("/orders", payload);
}
