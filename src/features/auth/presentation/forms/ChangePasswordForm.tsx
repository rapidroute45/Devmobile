import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import { changePasswordSchema, type ChangePasswordFormValues } from "@/features/auth/domain/schemas";
import { AuthPasswordField } from "@/features/auth/presentation/components/AuthPasswordField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type ChangePasswordFormProps = {
  onSubmit: (values: ChangePasswordFormValues) => void;
  loading?: boolean;
};

export function ChangePasswordForm({ onSubmit, loading }: ChangePasswordFormProps) {
  const { control, handleSubmit, formState } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  return (
    <View>
      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <AuthPasswordField
            label="New password"
            placeholder="••••••••"
            autoComplete="password-new"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.password?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field }) => (
          <AuthPasswordField
            label="Confirm"
            placeholder="••••••••"
            autoComplete="password-new"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.confirmPassword?.message}
          />
        )}
      />
      <View className="pt-2">
        <AuthSubmitButton onPress={handleSubmit(onSubmit)} loading={loading}>
          Update password
        </AuthSubmitButton>
      </View>
    </View>
  );
}
