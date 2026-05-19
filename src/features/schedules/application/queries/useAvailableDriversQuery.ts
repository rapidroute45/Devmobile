import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import type { GetAvailableDriversParams } from "@/features/schedules/domain/types/schedule.types";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "./queryKeys";

export function useAvailableDriversQuery(params: GetAvailableDriversParams | null, enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const canFetch = Boolean(params?.routeId && params.scheduleDate && params.teamLeadId);

  return useQuery({
    queryKey: scheduleQueryKeys.availableDrivers(
      params ?? { routeId: "", scheduleDate: "", teamLeadId: "" }
    ),
    queryFn: () => scheduleService.getAvailableDrivers(params!),
    enabled: enabled && isAuthenticated && canFetch,
  });
}
