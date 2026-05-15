import { z } from "zod";

export const verifyEmailSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  otp: z
    .string()
    .length(6, "Code must be 6 digits")
    .regex(/^\d{6}$/, "Digits only"),
});

export type VerifyEmailFormValues = z.infer<typeof verifyEmailSchema>;
