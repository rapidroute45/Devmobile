import type { ScheduleStatus } from "../types/schedule.types";

export function formatScheduleStatus(status: ScheduleStatus): string {
  switch (status) {
    case "in_progress":
      return "In Progress";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    case "pending":
      return "Pending";
    case "assigned":
      return "Assigned";
    default:
      return "Scheduled";
  }
}

export function statusBadgeClasses(status: ScheduleStatus) {
  switch (status) {
    case "in_progress":
      return { container: "bg-blue-50", text: "text-blue-700" };
    case "completed":
      return { container: "bg-emerald-50", text: "text-emerald-700" };
    case "cancelled":
      return { container: "bg-red-50", text: "text-red-700" };
    case "pending":
      return { container: "bg-amber-50", text: "text-amber-800" };
    case "assigned":
      return { container: "bg-indigo-50", text: "text-indigo-700" };
    default:
      return { container: "bg-slate-100", text: "text-slate-700" };
  }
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

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function toIsoDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function buildUpcomingDates(count = 14): { label: string; value: string }[] {
  const items: { label: string; value: string }[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < count; i += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const value = toIsoDateString(date);
    const label =
      i === 0
        ? "Today"
        : i === 1
          ? "Tomorrow"
          : date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    items.push({ label, value });
  }

  return items;
}
