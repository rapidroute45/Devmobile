export type RouteStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type TodayRoute = {
  /** Schedule id — used for navigation into the driver execution flow. */
  id: string;
  code: string;
  status: RouteStatus;
  stopsCount: number;
  vanNumber: string;
  estimatedDurationMinutes: number;
  warehouseName?: string;
  driverResponseStatus?: "pending" | "accepted" | "rejected";
  routeExecutionStatus?: "not_started" | "in_progress" | "completed";
};

export type PerformanceSnapshotItem = {
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
};

export type DriverHomeSummary = {
  unreadNotificationsCount: number;
  todayRoutes: TodayRoute[];
  performanceSnapshots: PerformanceSnapshotItem[];
};
