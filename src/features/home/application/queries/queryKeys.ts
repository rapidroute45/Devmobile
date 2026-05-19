export const homeQueryKeys = {
  all: ["home"] as const,
  notificationsCount: () => [...homeQueryKeys.all, "notifications-count"] as const,
  todayRoutes: () => [...homeQueryKeys.all, "today-routes"] as const,
  performanceSnapshot: () => [...homeQueryKeys.all, "performance-snapshot"] as const,
};

export const dispatchQueryKeys = {
  all: ["dispatch"] as const,
  notificationsCount: () => [...dispatchQueryKeys.all, "notifications-count"] as const,
  dashboardSummary: () => [...dispatchQueryKeys.all, "dashboard-summary"] as const,
  liveOperations: () => [...dispatchQueryKeys.all, "live-operations"] as const,
  priorityAlerts: () => [...dispatchQueryKeys.all, "priority-alerts"] as const,
};
