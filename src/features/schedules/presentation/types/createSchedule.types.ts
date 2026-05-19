import type { ScheduleRouteRef, ScheduleDriver, TeamLead } from "../../domain/types/schedule.types";
import type { Warehouse } from "../../domain/types/warehouse.types";
import type { WarehouseFormValues } from "../../domain/schemas/warehouse.schema";

export type CreateScheduleDraft = {
  warehouseId?: string;
  warehouse?: Warehouse;
  manualWarehouse?: WarehouseFormValues;
  useNewWarehouse: boolean;
  scheduleDate?: string;
  routeId?: string;
  route?: ScheduleRouteRef;
  teamLeadId?: string;
  teamLead?: TeamLead;
  driverId?: string;
  driver?: ScheduleDriver;
  notes: string;
};

export const initialCreateScheduleDraft: CreateScheduleDraft = {
  useNewWarehouse: false,
  notes: "",
};
