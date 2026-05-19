import { API_BASE_URL } from "@/core/constants";
import type { VehicleType } from "@/features/routes/domain/types/route.types";
import { vehicleTypes } from "@/features/routes/domain/types/route.types";
import {
  isDriverResponseStatus,
  isRouteExecutionStatus,
  isScheduleStatus,
} from "../domain/models/driverSchedule.model";
import type {
  DriverSchedule,
  DriverScheduleListResult,
  DriverScheduleParty,
  DriverScheduleRoute,
  DriverScheduleStatus,
  DriverScheduleWarehouse,
  GeoPoint,
  GeoPointWithTimestamp,
  ScheduleLiveLocation,
} from "../domain/types/driverSchedule.types";
import {
  isRecord,
  normalizeId,
  readNumber,
  readString,
  unwrapPayload,
} from "@/features/schedules/infrastructure/schedule.mapper.shared";

function isVehicleType(value: unknown): value is VehicleType {
  return typeof value === "string" && vehicleTypes.includes(value as VehicleType);
}

function readBool(obj: Record<string, unknown>, ...keys: string[]): boolean {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "boolean") return value;
  }
  return false;
}

function readNumberOrNull(obj: Record<string, unknown>, ...keys: string[]): number | null {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return null;
}

function mapWarehouse(raw: Record<string, unknown> | undefined): DriverScheduleWarehouse {
  if (!raw) return { warehouseName: "Warehouse" };
  const name = readString(raw, "warehouseName", "warehouse_name", "name") || "Warehouse";
  const city = readString(raw, "city");
  const state = readString(raw, "state");
  return {
    warehouseName: name,
    city: city || undefined,
    state: state || undefined,
  };
}

function mapRoute(raw: Record<string, unknown> | undefined): DriverScheduleRoute {
  if (!raw) {
    return { routeNumber: "—", routeName: "—", vehicleType: "van" };
  }
  const routeNumber = readString(raw, "routeNumber", "route_number") || "—";
  const routeName = readString(raw, "routeName", "route_name") || routeNumber;
  const vehicleTypeRaw = raw.vehicleType ?? raw.vehicle_type;
  const vehicleType = isVehicleType(vehicleTypeRaw) ? vehicleTypeRaw : "van";
  return {
    routeNumber,
    routeName,
    vehicleType,
    arrivalTime: readString(raw, "arrivalTime", "arrival_time") || undefined,
    departureTime: readString(raw, "departureTime", "departure_time") || undefined,
  };
}

function mapParty(raw: unknown): DriverScheduleParty | null {
  if (!isRecord(raw)) return null;
  const id = normalizeId(raw.id ?? raw._id);
  const name = readString(raw, "name");
  const email = readString(raw, "email");
  if (!name && !email && !id) return null;
  return { id: id || undefined, name: name || "—", email: email || undefined };
}

function mapStatus(raw: unknown): DriverScheduleStatus {
  return isScheduleStatus(raw) ? raw : "scheduled";
}

function mapResponseStatus(raw: unknown): DriverSchedule["driverResponseStatus"] {
  return isDriverResponseStatus(raw) ? raw : "pending";
}

function mapExecutionStatus(raw: unknown): DriverSchedule["routeExecutionStatus"] {
  return isRouteExecutionStatus(raw) ? raw : "not_started";
}

function mapPoint(raw: unknown): GeoPoint | null {
  if (!isRecord(raw)) return null;
  const lat = readNumberOrNull(raw, "latitude", "lat");
  const lng = readNumberOrNull(raw, "longitude", "lng", "long");
  if (lat === null || lng === null) return null;
  const address = readString(raw, "address");
  return { latitude: lat, longitude: lng, address: address || null };
}

function mapPointWithTime(raw: unknown): GeoPointWithTimestamp | null {
  const base = mapPoint(raw);
  if (!base) return null;
  const updatedAt =
    isRecord(raw) && (readString(raw, "updatedAt", "updated_at") || undefined);
  return { ...base, updatedAt: updatedAt || undefined };
}

function buildAbsoluteUrl(path: string | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("/")) return `${API_BASE_URL}${path}`;
  return `${API_BASE_URL}/${path}`;
}

export function mapDriverSchedule(raw: Record<string, unknown>): DriverSchedule | null {
  const id = normalizeId(raw.id ?? raw._id);
  if (!id) return null;

  const route = mapRoute(isRecord(raw.route) ? raw.route : raw);
  const warehouse = mapWarehouse(isRecord(raw.warehouse) ? raw.warehouse : undefined);
  const teamLead = mapParty(raw.teamLead ?? raw.team_lead);
  const driver = mapParty(raw.driver);
  const scheduleDate = readString(raw, "scheduleDate", "schedule_date");

  return {
    id,
    scheduleDate: scheduleDate || "",
    status: mapStatus(raw.status),
    notes: readString(raw, "notes") || null,
    warehouse,
    route,
    teamLead,
    driver,
    driverResponseStatus: mapResponseStatus(raw.driverResponseStatus),
    routeExecutionStatus: mapExecutionStatus(raw.routeExecutionStatus),
    startedAt: readString(raw, "startedAt", "started_at") || null,
    completedAt: readString(raw, "completedAt", "completed_at") || null,
    parkingLotImage:
      buildAbsoluteUrl(readString(raw, "parkingLotImage", "parking_lot_image")) || null,
    routeStartLocation: mapPoint(raw.routeStartLocation ?? raw.route_start_location),
    latestDriverLocation: mapPointWithTime(
      raw.latestDriverLocation ?? raw.latest_driver_location
    ),
    liveTrackingEnabled: readBool(raw, "liveTrackingEnabled", "live_tracking_enabled"),
    createdAt: readString(raw, "createdAt", "created_at") || undefined,
    updatedAt: readString(raw, "updatedAt", "updated_at") || undefined,
  };
}

export function mapDriverSchedulesPayload(
  payload: unknown,
  page: number,
  limit: number
): DriverScheduleListResult {
  const body = unwrapPayload<unknown>(payload);
  const container = isRecord(body) ? body : {};
  const list = Array.isArray(container.schedules)
    ? container.schedules
    : Array.isArray(body)
      ? body
      : [];

  const schedules = list
    .filter(isRecord)
    .map((item) => mapDriverSchedule(item))
    .filter((item): item is DriverSchedule => item !== null);

  const paginationRaw = isRecord(container.pagination) ? container.pagination : container;
  const total = readNumber(paginationRaw, "total");
  const totalPages =
    readNumber(paginationRaw, "totalPages", "total_pages") ||
    (limit > 0 ? Math.ceil(total / limit) : 0);

  return {
    schedules,
    pagination: { page, limit, total, totalPages },
  };
}

export function mapDriverSchedulePayload(payload: unknown): DriverSchedule {
  const body = unwrapPayload<unknown>(payload);
  const raw =
    isRecord(body) && isRecord(body.schedule) ? body.schedule : isRecord(body) ? body : null;
  if (!raw) throw new Error("Invalid schedule response");
  const schedule = mapDriverSchedule(raw);
  if (!schedule) throw new Error("Invalid schedule response");
  return schedule;
}

export function mapLiveLocationPayload(payload: unknown): ScheduleLiveLocation {
  const body = unwrapPayload<unknown>(payload);
  const raw = isRecord(body) ? body : {};
  const driverParty = mapParty(raw.driver);
  return {
    scheduleId: readString(raw, "scheduleId", "schedule_id"),
    driver:
      driverParty && driverParty.id
        ? { id: driverParty.id, name: driverParty.name, email: driverParty.email }
        : null,
    route: {
      routeNumber:
        (isRecord(raw.route) && readString(raw.route, "routeNumber", "route_number")) ||
        "—",
      routeName:
        (isRecord(raw.route) && readString(raw.route, "routeName", "route_name")) || "—",
    },
    latestDriverLocation: mapPointWithTime(raw.latestDriverLocation),
    routeStartLocation: mapPoint(raw.routeStartLocation),
    routeExecutionStatus: mapExecutionStatus(raw.routeExecutionStatus),
    liveTrackingEnabled: readBool(raw, "liveTrackingEnabled"),
    startedAt: readString(raw, "startedAt") || null,
    completedAt: readString(raw, "completedAt") || null,
  };
}
