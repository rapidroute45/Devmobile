import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { meQueryKey } from "@/features/auth/application/queries/useMeQuery";
import type { LoginFormValues } from "@/features/auth/domain/schemas";

export function useLoginMutation() {
  const login = useAuthStore((s) => s.login);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: LoginFormValues) => authService.login(values),
    onSuccess: async (session) => {
      await login(session.user, session.token);
      await queryClient.invalidateQueries({ queryKey: meQueryKey });
    },
  });
}
