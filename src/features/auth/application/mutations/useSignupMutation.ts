import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";

/** Signup only requests OTP; caller navigates to VerifyEmail on success. */
export function useSignupMutation() {
  return useMutation({
    mutationFn: (values: Parameters<typeof authService.signup>[0]) => authService.signup(values),
  });
}
