import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/features/auth/domain/schemas";
import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type ForgotPasswordFormProps = {
  onSubmit: (values: ForgotPasswordFormValues) => void;
  loading?: boolean;
};

export function ForgotPasswordForm({ onSubmit, loading }: ForgotPasswordFormProps) {
  const { control, handleSubmit, formState } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  return (
    <View>
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <AuthField
            label="Email"
            placeholder="you@company.com"
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.email?.message}
          />
        )}
      />
      <View className="pt-2">
        <AuthSubmitButton onPress={handleSubmit(onSubmit)} loading={loading}>
          Send reset code
        </AuthSubmitButton>
      </View>
    </View>
  );
}
