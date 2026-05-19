import type {
  DashboardMetrics,
  LiveOperationStatus,
  PriorityAlert,
} from "../types/dispatch.types";

export function formatMetricValue(key: keyof DashboardMetrics, value: string | number): string {
  if (key === "payrollPending") {
    if (typeof value === "number") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(value);
    }
    const raw = String(value).trim();
    return raw.startsWith("$") ? raw : `$${raw}`;
  }
  return String(value);
}

export const defaultDashboardMetrics: DashboardMetrics = {
  todayRoutes: 0,
  activeDrivers: 0,
  completed: 0,
  pendingReturns: 0,
  lateDeliveries: 0,
  payrollPending: 0,
};

export const dummyDashboardMetrics: DashboardMetrics = {
  todayRoutes: 42,
  activeDrivers: 31,
  completed: 26,
  pendingReturns: 8,
  lateDeliveries: 5,
  payrollPending: 12450,
};

export const dummyLiveOperationStatuses: LiveOperationStatus[] = [
  { key: "inProgress", label: "In Progress", count: 18, accentColor: "#2563eb" },
  { key: "completed", label: "Completed", count: 26, accentColor: "#059669" },
  { key: "delayed", label: "Delayed", count: 5, accentColor: "#eab308" },
  { key: "notStarted", label: "Not Started", count: 7, accentColor: "#94a3b8" },
];

export const dummyPriorityAlerts: PriorityAlert[] = [
  {
    id: "dummy-1",
    title: "3 Drivers Late",
    subtitle: "Require attention",
    tone: "danger",
  },
  {
    id: "dummy-2",
    title: "2 Documents Expiring",
    subtitle: "Action needed",
    tone: "warning",
  },
  {
    id: "dummy-3",
    title: "5 Returns Pending",
    subtitle: "Awaiting approval",
    tone: "info",
  },
];
