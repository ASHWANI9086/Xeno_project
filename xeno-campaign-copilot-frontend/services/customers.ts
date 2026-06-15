import api from "./api";

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  city?: string | null;
  total_spend: number;
}

export interface CustomerCreatePayload {
  name: string;
  email: string;
  phone?: string;
  city?: string;
}

export function getCustomers() {
  return api.get<Customer[]>("/customers");
}

export function createCustomer(payload: CustomerCreatePayload) {
  return api.post<Customer>("/customers", payload);
}
