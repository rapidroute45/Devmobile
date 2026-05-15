import { useQuery } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import { authQueryKeys } from "@/features/auth/application/queries/queryKeys";

export function usePendingUsersQuery(enabled: boolean) {
  return useQuery({
    queryKey: authQueryKeys.pendingUsers,
    queryFn: () => authService.fetchPendingUsers(),
    enabled,
  });
}
