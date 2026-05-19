import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import {
  canManageSchedules,
  isDispatchManagerRole,
} from "@/features/auth/domain/models/user.model";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import { driverScheduleQueryKeys } from "./queryKeys";

type Options = {
  enabled?: boolean;
  /** Poll while live tracking is active (ms). */
  pollingMs?: number;
};

/**
 * Lets dispatch + team-lead users read the latest persisted driver location.
 * Drivers can't call this endpoint (backend restricts it), so we gate it.
 */
export function useScheduleLiveLocationQuery(
  scheduleId: string,
  { enabled = true, pollingMs }: Options = {}
) {
  const role = useAuthStore((s) => s.user?.role);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const allowed = canManageSchedules(role) || isDispatchManagerRole(role) || role === "team-driver";

  return useQuery({
    queryKey: driverScheduleQueryKeys.liveLocation(scheduleId),
    enabled: enabled && isAuthenticated && allowed && Boolean(scheduleId),
    queryFn: () => driverScheduleService.getLiveLocation(scheduleId),
    refetchInterval: pollingMs ?? false,
    refetchOnWindowFocus: false,
  });
}
