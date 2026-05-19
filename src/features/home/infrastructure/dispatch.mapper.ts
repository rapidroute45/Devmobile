import type {
  DashboardMetricKey,
  DashboardMetrics,
  LiveOperationStatus,
  PriorityAlert,
} from "../domain/types/dispatch.types";
import { defaultDashboardMetrics } from "../domain/models/dispatch.model";
import { unwrapPayload } from "./home.mapper";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readNumber(obj: Record<string, unknown>, ...keys: string[]): number {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim()) {
      const parsed = Number(value.replace(/[^0-9.-]/g, ""));
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 0;
}

function readString(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

const metricFieldMap: Record<DashboardMetricKey, string[]> = {
  todayRoutes: ["todayRoutes", "routesToday", "today_routes"],
  activeDrivers: ["activeDrivers", "driversActive", "active_drivers"],
  completed: ["completed", "completedCount", "completed_deliveries"],
  pendingReturns: ["pendingReturns", "returnsPending", "pending_returns"],
  lateDeliveries: ["lateDeliveries", "late_deliveries"],
  payrollPending: ["payrollPending", "payroll_pending", "pendingPayroll"],
};

export function mapDashboardMetricsPayload(payload: unknown): DashboardMetrics {
  const body = unwrapPayload<unknown>(payload);
  const source = isRecord(body) ? body : {};
  const metrics: DashboardMetrics = { ...defaultDashboardMetrics };

  (Object.keys(metricFieldMap) as DashboardMetricKey[]).forEach((key) => {
    const fields = metricFieldMap[key];
    for (const field of fields) {
      if (field in source) {
        const value = source[field];
        if (key === "payrollPending") {
          metrics[key] = readNumber(source, field) || readString(source, field) || 0;
        } else {
          metrics[key] = readNumber(source, field);
        }
        break;
      }
    }
  });

  return metrics;
}

const liveStatusDefaults: LiveOperationStatus[] = [
  { key: "inProgress", label: "In Progress", count: 0, accentColor: "#2563eb" },
  { key: "completed", label: "Completed", count: 0, accentColor: "#059669" },
  { key: "delayed", label: "Delayed", count: 0, accentColor: "#ea580c" },
  { key: "notStarted", label: "Not Started", count: 0, accentColor: "#94a3b8" },
];

export function mapLiveOperationsPayload(payload: unknown): LiveOperationStatus[] {
  const body = unwrapPayload<unknown>(payload);
  const source = isRecord(body) ? body : {};
  const statuses = isRecord(source.statuses) ? source.statuses : source;

  const statusSource = isRecord(statuses) ? statuses : source;

  return liveStatusDefaults.map((item) => {
    const snakeKey = item.key.replace(/([A-Z])/g, "_$1").toLowerCase();
    const count = readNumber(
      statusSource,
      item.key,
      snakeKey,
      `${item.key}Count`,
      `${snakeKey}_count`
    );
    return { ...item, count };
  });
}

function mapPriorityTone(value: unknown): PriorityAlert["tone"] {
  if (value === "danger" || value === "warning" || value === "info") return value;
  if (value === "red") return "danger";
  if (value === "yellow" || value === "orange") return "warning";
  return "info";
}

export function mapPriorityAlertsPayload(payload: unknown): PriorityAlert[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.alerts)
      ? body.alerts
      : isRecord(body) && Array.isArray(body.items)
        ? body.items
        : [];

  return list
    .filter(isRecord)
    .map((item, index) => {
      const id = readString(item, "id", "_id") || `priority-${index}`;
      const title = readString(item, "title", "label", "name");
      const subtitle = readString(item, "subtitle", "description", "subtext");
      return {
        id,
        title,
        subtitle,
        tone: mapPriorityTone(item.tone ?? item.type ?? item.severity),
      } satisfies PriorityAlert;
    })
    .filter((item) => item.title);
}
