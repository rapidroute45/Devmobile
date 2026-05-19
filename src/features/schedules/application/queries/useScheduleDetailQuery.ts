import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "./queryKeys";

export function useScheduleDetailQuery(scheduleId: string, enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: scheduleQueryKeys.detail(scheduleId),
    queryFn: () => scheduleService.getScheduleById(scheduleId),
    enabled: enabled && isAuthenticated && Boolean(scheduleId),
  });
}
