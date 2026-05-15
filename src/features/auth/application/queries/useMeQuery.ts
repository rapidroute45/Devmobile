import { useQuery } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import { useAuthStore } from "@/features/auth/application/store/authStore";

export const meQueryKey = ["auth", "me"] as const;

export function useMeQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setUser = useAuthStore((s) => s.setUser);

  return useQuery({
    queryKey: meQueryKey,
    queryFn: async () => {
      const user = await authService.fetchMe();
      await setUser(user);
      return user;
    },
    enabled: enabled && isAuthenticated,
  });
}
