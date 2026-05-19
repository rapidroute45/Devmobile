import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { routeQueryKeys } from "./queryKeys";

export function useRouteDetailQuery(routeId: string, enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: routeQueryKeys.detail(routeId),
    queryFn: () => routeService.getRouteById(routeId),
    enabled: enabled && isAuthenticated && Boolean(routeId),
  });
}
