import type { DriverSchedule } from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { formatVehicleTypeLabel } from "@/features/routes/domain/models/route.model";
import type {
  PerformanceSnapshotItem,
  RouteStatus,
  TodayRoute,
} from "../domain/types/home.types";

function parseTimeToMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return null;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

function estimateDurationMinutes(departure?: string, arrival?: string): number {
  const dep = departure ? parseTimeToMinutes(departure) : null;
  const arr = arrival ? parseTimeToMinutes(arrival) : null;
  if (dep === null || arr === null) return 0;
  let diff = arr - dep;
  if (diff < 0) diff += 24 * 60;
  return diff;
}

/** Maps an assigned schedule into the compact home-card shape. */
export function mapDriverScheduleToTodayRoute(schedule: DriverSchedule): TodayRoute {
  let status: RouteStatus = "NOT_STARTED";
  if (schedule.status === "cancelled" || schedule.driverResponseStatus === "rejected") {
    status = "CANCELLED";
  } else if (schedule.routeExecutionStatus === "in_progress") {
    status = "IN_PROGRESS";
  } else if (schedule.routeExecutionStatus === "completed") {
    status = "COMPLETED";
  }

  return {
    id: schedule.id,
    code: schedule.route.routeNumber || schedule.route.routeName,
    status,
    stopsCount: 0,
    vanNumber: formatVehicleTypeLabel(schedule.route.vehicleType),
    estimatedDurationMinutes: estimateDurationMinutes(
      schedule.route.departureTime,
      schedule.route.arrivalTime
    ),
    warehouseName: schedule.warehouse.warehouseName,
    driverResponseStatus: schedule.driverResponseStatus,
    routeExecutionStatus: schedule.routeExecutionStatus,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function unwrapPayload<T>(payload: unknown): T {
  if (isRecord(payload) && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

function isRouteStatus(value: unknown): value is RouteStatus {
  return (
    value === "NOT_STARTED" ||
    value === "IN_PROGRESS" ||
    value === "COMPLETED" ||
    value === "CANCELLED"
  );
}

function readString(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function readNumber(obj: Record<string, unknown>, ...keys: string[]): number {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim()) {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 0;
}

export function mapUnreadNotificationsCount(payload: unknown): number {
  const body = unwrapPayload<unknown>(payload);
  if (typeof body === "number" && Number.isFinite(body)) return body;
  if (!isRecord(body)) return 0;
  return readNumber(body, "unreadCount", "count", "total");
}

export function mapTodayRoutesPayload(payload: unknown): TodayRoute[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.routes)
      ? body.routes
      : [];

  return list
    .filter(isRecord)
    .map((item) => {
      const statusRaw = item.status ?? item.routeStatus;
      const status = isRouteStatus(statusRaw) ? statusRaw : "NOT_STARTED";
      const id = readString(item, "id", "_id", "routeId");
      const code = readString(item, "code", "routeCode", "name", "routeName", "label");
      const vanNumber = readString(
        item,
        "vanNumber",
        "vehicleNumber",
        "van",
        "assignedVehicleId"
      );

      return {
        id,
        code: code || (id ? `Route ${id}` : "Route"),
        status,
        stopsCount: readNumber(item, "stopsCount", "totalStops", "stops"),
        vanNumber: vanNumber || "—",
        estimatedDurationMinutes: readNumber(
          item,
          "estimatedDurationMinutes",
          "estimatedDuration",
          "durationMinutes"
        ),
      } satisfies TodayRoute;
    })
    .filter((route) => route.id);
}

export function mapPerformanceSnapshotsPayload(payload: unknown): PerformanceSnapshotItem[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.items)
      ? body.items
      : isRecord(body) && Array.isArray(body.snapshots)
        ? body.snapshots
        : [];

  return list
    .filter(isRecord)
    .map((item) => {
      const id = readString(item, "id", "_id");
      const imageUrl = readString(item, "imageUrl", "image", "thumbnailUrl", "url");
      return {
        id: id || imageUrl,
        imageUrl,
        title: readString(item, "title", "name") || undefined,
        subtitle: readString(item, "subtitle", "description") || undefined,
      } satisfies PerformanceSnapshotItem;
    })
    .filter((item) => item.imageUrl);
}
