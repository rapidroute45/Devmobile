import type { GetDriverSchedulesParams } from "../../domain/types/driverSchedule.types";

export const driverScheduleQueryKeys = {
  all: ["driver-schedules"] as const,
  lists: () => [...driverScheduleQueryKeys.all, "list"] as const,
  list: (filters: GetDriverSchedulesParams) =>
    [...driverScheduleQueryKeys.lists(), filters] as const,
  detail: (scheduleId: string) =>
    [...driverScheduleQueryKeys.all, "detail", scheduleId] as const,
  liveLocation: (scheduleId: string) =>
    [...driverScheduleQueryKeys.all, "live-location", scheduleId] as const,
};
