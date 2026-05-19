import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import {
  mapDashboardMetricsPayload,
  mapLiveOperationsPayload,
  mapPriorityAlertsPayload,
} from "./dispatch.mapper";
import { mapUnreadNotificationsCount } from "./home.mapper";

export const dispatchService = {
  async fetchUnreadNotificationsCount(): Promise<number> {
    const { data } = await api.get(apiEndpoints.dispatchNotificationsUnreadCount);
    return mapUnreadNotificationsCount(data);
  },

  async fetchDashboardSummary() {
    const { data } = await api.get(apiEndpoints.dispatchDashboardSummary);
    return mapDashboardMetricsPayload(data);
  },

  async fetchLiveOperations() {
    const { data } = await api.get(apiEndpoints.dispatchLiveOperations);
    return mapLiveOperationsPayload(data);
  },

  async fetchPriorityAlerts() {
    const { data } = await api.get(apiEndpoints.dispatchPriorityAlerts);
    return mapPriorityAlertsPayload(data);
  },
};
