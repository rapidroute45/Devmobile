import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "./queryKeys";

export function useTeamLeadDriversQuery(teamLeadId: string | undefined, enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: scheduleQueryKeys.teamLeadDrivers(teamLeadId ?? ""),
    queryFn: () => scheduleService.getDriversByTeamLead(teamLeadId!),
    enabled: enabled && isAuthenticated && Boolean(teamLeadId),
  });
}
