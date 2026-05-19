import type {
  Route,
  RoutesListResult,
  RoutesPagination,
  VehicleType,
} from "../domain/types/route.types";
import { vehicleTypes } from "../domain/types/route.types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function unwrapPayload<T>(payload: unknown): T {
  if (isRecord(payload) && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

function readString(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function isVehicleType(value: unknown): value is VehicleType {
  return typeof value === "string" && vehicleTypes.includes(value as VehicleType);
}

function mapRoute(raw: Record<string, unknown>): Route | null {
  const id = readString(raw, "id", "_id");
  const routeNumber = readString(raw, "routeNumber", "route_number");
  const routeName = readString(raw, "routeName", "route_name");
  const arrivalTime = readString(raw, "arrivalTime", "arrival_time");
  const departureTime = readString(raw, "departureTime", "departure_time");
  const vehicleTypeRaw = raw.vehicleType ?? raw.vehicle_type;
  const vehicleType = isVehicleType(vehicleTypeRaw) ? vehicleTypeRaw : null;

  if (!id || !routeNumber || !routeName || !arrivalTime || !departureTime || !vehicleType) {
    return null;
  }

  return {
    id,
    routeNumber,
    routeName,
    arrivalTime,
    departureTime,
    vehicleType,
  };
}

function mapPagination(raw: unknown, fallbackPage: number, fallbackLimit: number): RoutesPagination {
  if (!isRecord(raw)) {
    return {
      page: fallbackPage,
      limit: fallbackLimit,
      total: 0,
      totalPages: 0,
    };
  }

  const page = typeof raw.page === "number" ? raw.page : fallbackPage;
  const limit = typeof raw.limit === "number" ? raw.limit : fallbackLimit;
  const total = typeof raw.total === "number" ? raw.total : 0;
  const totalPages =
    typeof raw.totalPages === "number"
      ? raw.totalPages
      : typeof raw.total_pages === "number"
        ? raw.total_pages
        : limit > 0
          ? Math.ceil(total / limit)
          : 0;

  return { page, limit, total, totalPages };
}

export function mapRoutesListPayload(payload: unknown, page: number, limit: number): RoutesListResult {
  const body = unwrapPayload<unknown>(payload);
  const container = isRecord(body) ? body : {};
  const routesRaw = Array.isArray(container.routes)
    ? container.routes
    : Array.isArray(body)
      ? body
      : [];

  const routes = routesRaw
    .filter(isRecord)
    .map((item) => mapRoute(item))
    .filter((item): item is Route => item !== null);

  const pagination = mapPagination(container.pagination ?? container.meta, page, limit);

  return { routes, pagination };
}

export function mapRoutePayload(payload: unknown): Route {
  const body = unwrapPayload<unknown>(payload);
  const raw = isRecord(body) && isRecord(body.route) ? body.route : isRecord(body) ? body : null;
  if (!raw) {
    throw new Error("Invalid route response");
  }
  const route = mapRoute(raw);
  if (!route) {
    throw new Error("Invalid route response");
  }
  return route;
}
