import { z } from "zod";

export const assignableRoles = [
  "driver",
  "team-driver",
  "area-manager",
  "dispatch-team",
  "admin",
] as const;

export const approveUserSchema = z.object({
  userId: z.string().min(1, "User is required"),
  role: z.enum(assignableRoles, { message: "Pick a role" }),
});

export type ApproveUserFormValues = z.infer<typeof approveUserSchema>;
