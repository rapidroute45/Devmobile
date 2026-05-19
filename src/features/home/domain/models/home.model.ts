import type { RouteStatus, TodayRoute } from "../types/home.types";

export function formatRouteStatus(status: RouteStatus): string {
  switch (status) {
    case "NOT_STARTED":
      return "Not Started";
    case "IN_PROGRESS":
      return "In Progress";
    case "COMPLETED":
      return "Completed";
    case "CANCELLED":
      return "Cancelled";
    default:
      return status;
  }
}

export function formatEstimatedDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return "—";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatRoleLabel(role?: string, shortRole?: string): string {
  if (shortRole) return shortRole;
  if (!role) return "Driver";
  return role
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getTimeGreeting(date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export function getFirstName(fullName?: string): string {
  if (!fullName?.trim()) return "Driver";
  return fullName.trim().split(/\s+/)[0] ?? "Driver";
}

export function pickPrimaryTodayRoute(routes: TodayRoute[]): TodayRoute | undefined {
  if (routes.length === 0) return undefined;
  const priority: RouteStatus[] = ["IN_PROGRESS", "NOT_STARTED", "COMPLETED", "CANCELLED"];
  for (const status of priority) {
    const match = routes.find((route) => route.status === status);
    if (match) return match;
  }
  return routes[0];
}
