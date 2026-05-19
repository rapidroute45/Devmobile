import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import { driverScheduleService } from "@/features/driverSchedules/infrastructure/driverSchedule.service";
import { toIsoDateString } from "@/features/schedules/domain/models/schedule.model";
import type { TodayRoute } from "../domain/types/home.types";
import {
  mapDriverScheduleToTodayRoute,
  mapPerformanceSnapshotsPayload,
  mapTodayRoutesPayload,
  mapUnreadNotificationsCount,
} from "./home.mapper";

export const homeService = {
  async fetchUnreadNotificationsCount(): Promise<number> {
    const { data } = await api.get(apiEndpoints.notificationsUnreadCount);
    return mapUnreadNotificationsCount(data);
  },

  async fetchTodayRoutes(): Promise<TodayRoute[]> {
    const today = toIsoDateString(new Date());
    const { schedules } = await driverScheduleService.getDriverSchedules({
      date: today,
      page: 1,
      limit: 50,
    });
    return schedules.map(mapDriverScheduleToTodayRoute);
  },

  async fetchPerformanceSnapshots() {
    const { data } = await api.get(apiEndpoints.driverPerformanceSnapshot);
    return mapPerformanceSnapshotsPayload(data);
  },

  async startRoute(routeId: string): Promise<TodayRoute> {
    const { data } = await api.post(apiEndpoints.driverRouteStart(routeId));
    const routes = mapTodayRoutesPayload(data);
    return (
      routes[0] ?? {
        id: routeId,
        code: routeId,
        status: "IN_PROGRESS",
        stopsCount: 0,
        vanNumber: "—",
        estimatedDurationMinutes: 0,
      }
    );
  },
};
