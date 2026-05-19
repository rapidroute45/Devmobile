import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { homeService } from "@/features/home/infrastructure/home.service";
import { homeQueryKeys } from "./queryKeys";

export function useTodayRoutesQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: homeQueryKeys.todayRoutes(),
    queryFn: () => homeService.fetchTodayRoutes(),
    enabled: enabled && isAuthenticated,
  });
}
