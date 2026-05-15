import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Pressable, View } from "react-native";
import {
  approveUserSchema,
  assignableRoles as defaultAssignableRoles,
  type ApproveUserFormValues,
} from "@/features/auth/domain/schemas/approveUser.schema";
import type { UserRole } from "@/features/auth/domain/types/user.types";
import { AppButton } from "@/shared/ui/AppButton";
import { AppText } from "@/shared/ui/AppText";
import { typography } from "@/shared/theme/typography";

const roleLabels: Record<UserRole, string> = {
  driver: "Driver",
  "team-driver": "Team driver",
  "area-manager": "Area manager",
  "dispatch-team": "Dispatch team",
  admin: "Admin",
};

type ApproveUserFormProps = {
  userId: string;
  assignableRoles?: readonly UserRole[];
  onSubmit: (values: ApproveUserFormValues) => void;
  loading?: boolean;
};

export function ApproveUserForm({
  userId,
  assignableRoles,
  onSubmit,
  loading,
}: ApproveUserFormProps) {
  const roles =
    assignableRoles && assignableRoles.length > 0
      ? [...assignableRoles]
      : [...defaultAssignableRoles];

  const { handleSubmit, formState, setValue, watch } = useForm<ApproveUserFormValues>({
    resolver: zodResolver(approveUserSchema),
    defaultValues: { userId, role: roles[0] ?? "driver" },
  });

  useEffect(() => {
    setValue("userId", userId, { shouldValidate: true });
  }, [setValue, userId]);

  const selectedRole = watch("role");

  useEffect(() => {
    if (!roles.includes(selectedRole)) {
      setValue("role", roles[0] ?? "driver", { shouldValidate: true });
    }
  }, [roles, selectedRole, setValue]);

  return (
    <View>
      <AppText variant="label" className="mb-3">
        Assign role
      </AppText>
      <View className="mb-4 flex-row flex-wrap gap-2">
        {roles.map((role) => {
          const active = selectedRole === role;
          return (
            <Pressable
              key={role}
              onPress={() => setValue("role", role, { shouldValidate: true })}
              className={`rounded-full border px-4 py-2.5 ${
                active ? "border-slate-900 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <AppText
                className={`${typography.chip} ${active ? "text-white" : "text-slate-800"}`}
              >
                {roleLabels[role]}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {formState.errors.role?.message ? (
        <AppText variant="error" className="mb-3">
          {formState.errors.role.message}
        </AppText>
      ) : null}

      <AppButton onPress={handleSubmit(onSubmit)} loading={loading}>
        Approve user
      </AppButton>
    </View>
  );
}
