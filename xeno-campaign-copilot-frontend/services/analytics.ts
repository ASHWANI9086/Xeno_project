import api from "./api";

export interface DashboardData {
  total_customers: number;
  total_orders: number;
  total_campaigns: number;
  total_communications: number;
  opened: number;
  clicked: number;
  delivered: number;
  failed: number;
  read: number;
}

export function getDashboardData() {
  return api.get<DashboardData>("/analytics/dashboard");
}
