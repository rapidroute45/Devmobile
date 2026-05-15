import type { AuthStackScreenProps } from "@/app/navigation/types";
import type { ForgotPasswordOtpFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { ForgotPasswordOtpForm } from "@/features/auth/presentation/forms/ForgotPasswordOtpForm";

type Props = AuthStackScreenProps<"ForgotPasswordOtp">;

export function ForgotPasswordOtpScreen({ navigation, route }: Props) {
  const { email } = route.params;

  const onSubmit = (values: ForgotPasswordOtpFormValues) => {
    navigation.navigate("ChangePassword", { email, otp: values.otp });
  };

  return (
    <AuthMarketingLayout
      mode="otp"
      formTitle="Enter code"
      formSubtitle={`Check ${email} for your 6-digit code`}
      onBack={() => navigation.goBack()}
    >
      <ForgotPasswordOtpForm onSubmit={onSubmit} />
    </AuthMarketingLayout>
  );
}
