import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "./queryKeys";

export function useTeamLeadsQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: scheduleQueryKeys.teamLeads(),
    queryFn: () => scheduleService.getTeamLeads(),
    enabled: enabled && isAuthenticated,
  });
}
