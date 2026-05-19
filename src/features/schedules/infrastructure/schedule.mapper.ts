import type { VehicleType } from "@/features/routes/domain/types/route.types";
import { vehicleTypes } from "@/features/routes/domain/types/route.types";
import type {
  Schedule,
  ScheduleDriver,
  ScheduleRouteRef,
  ScheduleStatus,
  SchedulesListResult,
  TeamLead,
} from "../domain/types/schedule.types";
import type { Warehouse } from "../domain/types/warehouse.types";
import {
  isRecord,
  normalizeId,
  readBool,
  readNumber,
  readString,
  readTeamName,
  unwrapPayload,
} from "./schedule.mapper.shared";

function isScheduleStatus(value: unknown): value is ScheduleStatus {
  return (
    value === "scheduled" ||
    value === "assigned" ||
    value === "in_progress" ||
    value === "completed" ||
    value === "cancelled" ||
    value === "pending"
  );
}

function isVehicleType(value: unknown): value is VehicleType {
  return typeof value === "string" && vehicleTypes.includes(value as VehicleType);
}

function mapWarehouse(raw: Record<string, unknown>): Warehouse | undefined {
  const id = readString(raw, "id", "_id");
  const warehouseName = readString(raw, "warehouseName", "warehouse_name", "name");
  if (!warehouseName) return undefined;
  return {
    id: id || warehouseName,
    warehouseName,
    city: readString(raw, "city"),
    state: readString(raw, "state"),
  };
}

function mapTeamLead(raw: Record<string, unknown>): TeamLead | null {
  const id = normalizeId(raw.id ?? raw._id ?? raw.teamLeadId) || readString(raw, "id", "_id", "teamLeadId");
  const name = readString(raw, "name");
  const email = readString(raw, "email");
  if (!id || !name) return null;
  return { id, name, email };
}

function mapDriver(raw: Record<string, unknown>): ScheduleDriver | null {
  const id = normalizeId(raw.id ?? raw._id ?? raw.driverId) || readString(raw, "id", "_id", "driverId");
  const name = readString(raw, "name");
  const email = readString(raw, "email");
  if (!id || !name) return null;
  const status = readString(raw, "status");
  return {
    id,
    name,
    email,
    teamName: readTeamName(raw),
    isActive: status ? status === "ACTIVE" : readBool(raw, "isActive", "is_active") ?? true,
  };
}

function mapRouteRef(raw: Record<string, unknown>): ScheduleRouteRef | null {
  const id = readString(raw, "id", "_id", "routeId");
  const routeNumber = readString(raw, "routeNumber", "route_number");
  const routeName = readString(raw, "routeName", "route_name");
  const vehicleTypeRaw = raw.vehicleType ?? raw.vehicle_type;
  const vehicleType = isVehicleType(vehicleTypeRaw) ? vehicleTypeRaw : "van";
  const arrivalTime = readString(raw, "arrivalTime", "arrival_time");
  const departureTime = readString(raw, "departureTime", "departure_time");
  if (!routeNumber) return null;
  return {
    id: id || undefined,
    routeNumber,
    routeName: routeName || routeNumber,
    vehicleType,
    arrivalTime,
    departureTime,
  };
}

export function mapSchedule(raw: Record<string, unknown>): Schedule | null {
  const id = readString(raw, "id", "_id");
  const statusRaw = raw.status;
  const status = isScheduleStatus(statusRaw) ? statusRaw : "scheduled";
  const scheduleDate = readString(raw, "scheduleDate", "schedule_date");
  const routeId = readString(raw, "routeId", "route_id");
  const teamLeadId = readString(raw, "teamLeadId", "team_lead_id");
  const driverId = readString(raw, "driverId", "driver_id");

  const routeRaw = isRecord(raw.route) ? raw.route : raw;
  const route = mapRouteRef(isRecord(routeRaw) ? routeRaw : raw);
  const teamLeadRaw = isRecord(raw.teamLead) ? raw.teamLead : isRecord(raw.team_lead) ? raw.team_lead : raw;
  const teamLead = mapTeamLead(isRecord(teamLeadRaw) ? teamLeadRaw : raw);
  const driverRaw = isRecord(raw.driver) ? raw.driver : raw;
  const driver = mapDriver(isRecord(driverRaw) ? driverRaw : raw);
  const warehouseRaw = isRecord(raw.warehouse) ? raw.warehouse : undefined;
  const warehouse = warehouseRaw ? mapWarehouse(warehouseRaw) : undefined;

  if (!id || !scheduleDate || !route || !teamLead || !driver) return null;

  return {
    id,
    status,
    scheduleDate,
    notes: readString(raw, "notes") || null,
    warehouse,
    warehouseId: readString(raw, "warehouseId", "warehouse_id") || warehouse?.id,
    route,
    routeId: routeId || route.id || undefined,
    teamLead,
    teamLeadId: teamLeadId || teamLead.id,
    driver,
    driverId: driverId || driver.id,
    createdAt: readString(raw, "createdAt", "created_at") || undefined,
    updatedAt: readString(raw, "updatedAt", "updated_at") || undefined,
  };
}

export function mapSchedulesListPayload(
  payload: unknown,
  page: number,
  limit: number
): SchedulesListResult {
  const body = unwrapPayload<unknown>(payload);
  const container = isRecord(body) ? body : {};
  const list = Array.isArray(container.schedules)
    ? container.schedules
    : Array.isArray(body)
      ? body
      : [];

  const schedules = list
    .filter(isRecord)
    .map((item) => mapSchedule(item))
    .filter((item): item is Schedule => item !== null);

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

export function mapSchedulePayload(payload: unknown): Schedule {
  const body = unwrapPayload<unknown>(payload);
  const raw =
    isRecord(body) && isRecord(body.schedule) ? body.schedule : isRecord(body) ? body : null;
  if (!raw) throw new Error("Invalid schedule response");
  const schedule = mapSchedule(raw);
  if (!schedule) throw new Error("Invalid schedule response");
  return schedule;
}

export function mapTeamLeadsPayload(payload: unknown): TeamLead[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.teamLeads)
      ? body.teamLeads
      : isRecord(body) && Array.isArray(body.team_leads)
        ? body.team_leads
        : [];

  return list
    .filter(isRecord)
    .map((item) => mapTeamLead(item))
    .filter((item): item is TeamLead => item !== null);
}

export function mapDriversPayload(payload: unknown): ScheduleDriver[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.drivers)
      ? body.drivers
      : [];

  return list
    .filter(isRecord)
    .map((item) => mapDriver(item))
    .filter((item): item is ScheduleDriver => item !== null);
}
