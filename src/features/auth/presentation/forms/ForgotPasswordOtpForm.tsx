import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import {
  forgotPasswordOtpSchema,
  type ForgotPasswordOtpFormValues,
} from "@/features/auth/domain/schemas";
import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type ForgotPasswordOtpFormProps = {
  onSubmit: (values: ForgotPasswordOtpFormValues) => void;
};

export function ForgotPasswordOtpForm({ onSubmit }: ForgotPasswordOtpFormProps) {
  const { control, handleSubmit, formState } = useForm<ForgotPasswordOtpFormValues>({
    resolver: zodResolver(forgotPasswordOtpSchema),
    defaultValues: { otp: "" },
  });

  return (
    <View>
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
        <AuthSubmitButton onPress={handleSubmit(onSubmit)}>Continue</AuthSubmitButton>
      </View>
    </View>
  );
}
