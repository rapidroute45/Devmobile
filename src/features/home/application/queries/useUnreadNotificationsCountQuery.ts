import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { homeService } from "@/features/home/infrastructure/home.service";
import { homeQueryKeys } from "./queryKeys";

export function useUnreadNotificationsCountQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: homeQueryKeys.notificationsCount(),
    queryFn: () => homeService.fetchUnreadNotificationsCount(),
    enabled: enabled && isAuthenticated,
    staleTime: 60_000,
  });
}
