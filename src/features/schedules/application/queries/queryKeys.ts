import type { GetAvailableDriversParams, GetSchedulesParams } from "../../domain/types/schedule.types";

export const scheduleQueryKeys = {
  all: ["schedules"] as const,
  lists: () => [...scheduleQueryKeys.all, "list"] as const,
  list: (filters: GetSchedulesParams) => [...scheduleQueryKeys.lists(), filters] as const,
  details: () => [...scheduleQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...scheduleQueryKeys.details(), id] as const,
  teamLeads: () => [...scheduleQueryKeys.all, "team-leads"] as const,
  teamLeadDrivers: (teamLeadId: string) =>
    [...scheduleQueryKeys.all, "team-lead-drivers", teamLeadId] as const,
  availableDrivers: (params: GetAvailableDriversParams) =>
    [...scheduleQueryKeys.all, "available-drivers", params] as const,
};

export const warehouseQueryKeys = {
  all: ["warehouses"] as const,
  list: () => [...warehouseQueryKeys.all, "list"] as const,
};
