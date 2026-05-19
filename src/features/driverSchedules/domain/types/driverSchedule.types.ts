import type { VehicleType } from "@/features/routes/domain/types/route.types";

export type DriverResponseStatus = "pending" | "accepted" | "rejected";

export type RouteExecutionStatus = "not_started" | "in_progress" | "completed";

export type DriverResponseAction = "accepted" | "rejected";

export type DriverScheduleStatus =
  | "scheduled"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "pending";

export type DriverScheduleWarehouse = {
  warehouseName: string;
  city?: string;
  state?: string;
};

export type DriverScheduleRoute = {
  routeNumber: string;
  routeName: string;
  vehicleType: VehicleType;
  arrivalTime?: string;
  departureTime?: string;
};

export type DriverScheduleParty = {
  id?: string;
  name: string;
  email?: string;
};

export type GeoPoint = {
  latitude: number;
  longitude: number;
  address?: string | null;
};

export type GeoPointWithTimestamp = GeoPoint & {
  updatedAt?: string;
};

export type DriverSchedule = {
  id: string;
  scheduleDate: string;
  status: DriverScheduleStatus;
  notes?: string | null;
  warehouse: DriverScheduleWarehouse;
  route: DriverScheduleRoute;
  teamLead: DriverScheduleParty | null;
  driver: DriverScheduleParty | null;
  driverResponseStatus: DriverResponseStatus;
  routeExecutionStatus: RouteExecutionStatus;
  startedAt?: string | null;
  completedAt?: string | null;
  parkingLotImage?: string | null;
  routeStartLocation?: GeoPoint | null;
  latestDriverLocation?: GeoPointWithTimestamp | null;
  liveTrackingEnabled?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type DriverScheduleListResult = {
  schedules: DriverSchedule[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type GetDriverSchedulesParams = {
  page?: number;
  limit?: number;
  date?: string;
  driverResponseStatus?: DriverResponseStatus;
  routeExecutionStatus?: RouteExecutionStatus;
};

export type StartRoutePayload = {
  latitude: number;
  longitude: number;
  address?: string;
  image?: {
    uri: string;
    fileName: string;
    mimeType: string;
  };
};

export type UpdateDriverLocationPayload = {
  latitude: number;
  longitude: number;
};

export type ScheduleLiveLocation = {
  scheduleId: string;
  driver: { id: string; name: string; email?: string } | null;
  route: { routeNumber: string; routeName: string };
  latestDriverLocation: GeoPointWithTimestamp | null;
  routeStartLocation: GeoPoint | null;
  routeExecutionStatus: RouteExecutionStatus;
  liveTrackingEnabled: boolean;
  startedAt?: string | null;
  completedAt?: string | null;
};
