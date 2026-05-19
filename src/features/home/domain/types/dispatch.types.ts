export type DashboardMetricKey =
  | "todayRoutes"
  | "activeDrivers"
  | "completed"
  | "pendingReturns"
  | "lateDeliveries"
  | "payrollPending";

export type DashboardMetrics = Record<DashboardMetricKey, string | number>;

export type LiveOperationStatus = {
  key: "inProgress" | "completed" | "delayed" | "notStarted";
  label: string;
  count: number;
  accentColor: string;
};

export type PriorityAlert = {
  id: string;
  title: string;
  subtitle: string;
  tone: "danger" | "warning" | "info";
};
