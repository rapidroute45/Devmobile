import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import { verifyEmailSchema, type VerifyEmailFormValues } from "@/features/auth/domain/schemas";
import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type VerifyEmailFormProps = {
  initialEmail: string;
  onSubmit: (values: VerifyEmailFormValues) => void;
  loading?: boolean;
};

export function VerifyEmailForm({ initialEmail, onSubmit, loading }: VerifyEmailFormProps) {
  const { control, handleSubmit, formState } = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: initialEmail, otp: "" },
  });

  return (
    <View>
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <AuthField
            label="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            editable={false}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="otp"
        render={({ field }) => (
          <AuthField
            label="Verification code"
            placeholder="123456"
            keyboardType="number-pad"
            maxLength={6}
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            value={field.value}
            onChangeText={(t) => field.onChange(t.replace(/\D/g, "").slice(0, 6))}
            onBlur={field.onBlur}
            error={formState.errors.otp?.message}
          />
        )}
      />
      <View className="pt-2">
        <AuthSubmitButton onPress={handleSubmit(onSubmit)} loading={loading}>
          Verify email
        </AuthSubmitButton>
      </View>
    </View>
  );
}
