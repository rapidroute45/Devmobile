import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import type { GetSchedulesParams } from "@/features/schedules/domain/types/schedule.types";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "./queryKeys";

export function useSchedulesQuery(params: GetSchedulesParams = {}, enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: scheduleQueryKeys.list(params),
    queryFn: () => scheduleService.getSchedules(params),
    enabled: enabled && isAuthenticated,
  });
}
