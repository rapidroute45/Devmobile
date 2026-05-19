import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { isDriverRole } from "@/features/auth/domain/models/user.model";
import type { DriverSchedule } from "../../domain/types/driverSchedule.types";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import { driverScheduleQueryKeys } from "./queryKeys";

/**
 * Backend has no per-schedule detail endpoint for drivers — they always read
 * from the list. We hydrate the detail cache from the list and refetch the
 * single schedule by querying the list endpoint with no filters.
 */
export function useDriverScheduleDetailQuery(scheduleId: string, enabled = true) {
  const role = useAuthStore((s) => s.user?.role);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: driverScheduleQueryKeys.detail(scheduleId),
    enabled: enabled && isAuthenticated && isDriverRole(role) && Boolean(scheduleId),
    queryFn: async () => {
      const seed = queryClient.getQueryData<DriverSchedule>(
        driverScheduleQueryKeys.detail(scheduleId)
      );

      const result = await driverScheduleService.getDriverSchedules({
        page: 1,
        limit: 100,
      });
      const match = result.schedules.find((schedule) => schedule.id === scheduleId);
      if (match) return match;
      if (seed) return seed;
      throw new Error("Schedule not found");
    },
  });
}
