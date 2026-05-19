import type { VehicleType } from "@/features/routes/domain/types/route.types";
import type { Warehouse } from "./warehouse.types";

export type ScheduleStatus =
  | "scheduled"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "pending";

export type TeamLead = {
  id: string;
  name: string;
  email: string;
};

export type ScheduleDriver = {
  id: string;
  name: string;
  email: string;
  teamName?: string;
  isActive?: boolean;
};

export type ScheduleRouteRef = {
  id?: string;
  routeNumber: string;
  routeName: string;
  vehicleType: VehicleType;
  arrivalTime: string;
  departureTime: string;
};

export type Schedule = {
  id: string;
  status: ScheduleStatus;
  scheduleDate: string;
  notes?: string | null;
  warehouse?: Warehouse;
  warehouseId?: string;
  route: ScheduleRouteRef;
  routeId?: string;
  teamLead: TeamLead;
  teamLeadId?: string;
  driver: ScheduleDriver;
  driverId?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type GetSchedulesParams = {
  page?: number;
  limit?: number;
  scheduleDate?: string;
  status?: ScheduleStatus;
  warehouseId?: string;
  routeId?: string;
  teamLeadId?: string;
};

export type SchedulesListResult = {
  schedules: Schedule[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CreateSchedulePayload = {
  scheduleDate: string;
  routeId: string;
  teamLeadId: string;
  driverId: string;
  notes?: string;
  warehouseId?: string;
  warehouse?: {
    warehouseName: string;
    city: string;
    state: string;
  };
};

export type UpdateSchedulePayload = Partial<{
  scheduleDate: string;
  routeId: string;
  teamLeadId: string;
  driverId: string;
  status: ScheduleStatus;
  notes: string;
  warehouseId: string;
  warehouse: {
    warehouseName: string;
    city: string;
    state: string;
  };
}>;

export type GetAvailableDriversParams = {
  routeId: string;
  scheduleDate: string;
  teamLeadId: string;
};
