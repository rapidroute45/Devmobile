import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import type { ForgotPasswordFormValues } from "@/features/auth/domain/schemas";

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (values: ForgotPasswordFormValues) => authService.forgotPassword(values),
  });
}
