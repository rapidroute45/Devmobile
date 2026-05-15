import { useQuery } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import { authQueryKeys } from "@/features/auth/application/queries/queryKeys";

export function usePendingUserDetailQuery(userId: string, enabled: boolean) {
  return useQuery({
    queryKey: authQueryKeys.pendingUserDetail(userId),
    queryFn: () => authService.fetchPendingUserById(userId),
    enabled: enabled && Boolean(userId),
  });
}
