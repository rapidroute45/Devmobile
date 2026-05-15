import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";

export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: (input: { email: string; otp: string; password: string }) =>
      authService.resetPassword(input),
  });
}
