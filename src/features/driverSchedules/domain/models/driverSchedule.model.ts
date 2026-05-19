import type {
  DriverResponseStatus,
  DriverSchedule,
  DriverScheduleStatus,
  RouteExecutionStatus,
} from "../types/driverSchedule.types";

export const ROUTE_LOCATION_INTERVAL_MS = 15_000;

export type DriverFilterTab = "all" | "pending" | "accepted" | "active" | "completed";

export const DRIVER_FILTER_TABS: { id: DriverFilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "accepted", label: "Accepted" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
];

export function filterTabToQuery(tab: DriverFilterTab): {
  driverResponseStatus?: DriverResponseStatus;
  routeExecutionStatus?: RouteExecutionStatus;
} {
  switch (tab) {
    case "pending":
      return { driverResponseStatus: "pending" };
    case "accepted":
      return { driverResponseStatus: "accepted", routeExecutionStatus: "not_started" };
    case "active":
      return { driverResponseStatus: "accepted", routeExecutionStatus: "in_progress" };
    case "completed":
      return { driverResponseStatus: "accepted", routeExecutionStatus: "completed" };
    default:
      return {};
  }
}

export function formatResponseStatus(status: DriverResponseStatus): string {
  switch (status) {
    case "pending":
      return "Awaiting response";
    case "accepted":
      return "Accepted";
    case "rejected":
      return "Rejected";
  }
}

export function responseBadgeStyles(status: DriverResponseStatus): {
  container: string;
  text: string;
  dot: string;
} {
  switch (status) {
    case "accepted":
      return {
        container: "bg-emerald-50 border-emerald-200",
        text: "text-emerald-700",
        dot: "bg-emerald-500",
      };
    case "rejected":
      return { container: "bg-red-50 border-red-200", text: "text-red-700", dot: "bg-red-500" };
    case "pending":
    default:
      return {
        container: "bg-amber-50 border-amber-200",
        text: "text-amber-800",
        dot: "bg-amber-500",
      };
  }
}

export function formatExecutionStatus(status: RouteExecutionStatus): string {
  switch (status) {
    case "in_progress":
      return "In Progress";
    case "completed":
      return "Completed";
    case "not_started":
    default:
      return "Not Started";
  }
}

export function executionBadgeStyles(status: RouteExecutionStatus): {
  container: string;
  text: string;
  dot: string;
} {
  switch (status) {
    case "in_progress":
      return { container: "bg-blue-50 border-blue-200", text: "text-blue-700", dot: "bg-blue-500" };
    case "completed":
      return {
        container: "bg-emerald-50 border-emerald-200",
        text: "text-emerald-700",
        dot: "bg-emerald-500",
      };
    case "not_started":
    default:
      return {
        container: "bg-slate-100 border-slate-200",
        text: "text-slate-700",
        dot: "bg-slate-400",
      };
  }
}

export type ScheduleCardActionKey =
  | "accept-reject"
  | "start-route"
  | "continue-tracking"
  | "completed-badge"
  | "view-details";

export function deriveCardAction(schedule: DriverSchedule): ScheduleCardActionKey {
  if (schedule.driverResponseStatus === "pending") return "accept-reject";
  if (schedule.driverResponseStatus === "rejected") return "view-details";
  if (schedule.routeExecutionStatus === "in_progress") return "continue-tracking";
  if (schedule.routeExecutionStatus === "completed") return "completed-badge";
  return "start-route";
}

export function formatScheduleDate(date: string): string {
  try {
    return new Date(date).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return date;
  }
}

export function formatRelativeTime(value: string | null | undefined): string {
  if (!value) return "—";
  try {
    const date = new Date(value);
    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (seconds < 5) return "Just now";
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min${minutes === 1 ? "" : "s"} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  } catch {
    return value;
  }
}

export function formatClockTime(value: string | null | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
}

export function isScheduleStatus(value: unknown): value is DriverScheduleStatus {
  return (
    value === "scheduled" ||
    value === "assigned" ||
    value === "in_progress" ||
    value === "completed" ||
    value === "cancelled" ||
    value === "pending"
  );
}

export function isDriverResponseStatus(value: unknown): value is DriverResponseStatus {
  return value === "pending" || value === "accepted" || value === "rejected";
}

export function isRouteExecutionStatus(value: unknown): value is RouteExecutionStatus {
  return value === "not_started" || value === "in_progress" || value === "completed";
}
