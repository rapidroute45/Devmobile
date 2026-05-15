import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import type { VerifyEmailFormValues } from "@/features/auth/domain/schemas";

export function useVerifyEmailMutation() {
  return useMutation({
    mutationFn: (values: VerifyEmailFormValues) => authService.verifyEmail(values),
  });
}
