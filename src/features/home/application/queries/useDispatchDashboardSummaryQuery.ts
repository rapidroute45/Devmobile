import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { dispatchService } from "@/features/home/infrastructure/dispatch.service";
import { dispatchQueryKeys } from "./queryKeys";

export function useDispatchDashboardSummaryQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: dispatchQueryKeys.dashboardSummary(),
    queryFn: () => dispatchService.fetchDashboardSummary(),
    enabled: enabled && isAuthenticated,
  });
}
