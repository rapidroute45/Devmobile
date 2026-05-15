import { z } from "zod";

export const forgotPasswordOtpSchema = z.object({
  otp: z
    .string()
    .length(6, "Code must be 6 digits")
    .regex(/^\d{6}$/, "Digits only"),
});

export type ForgotPasswordOtpFormValues = z.infer<typeof forgotPasswordOtpSchema>;
