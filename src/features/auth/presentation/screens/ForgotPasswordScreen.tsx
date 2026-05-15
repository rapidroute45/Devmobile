import { Alert } from "react-native";
import type { AuthStackScreenProps } from "@/app/navigation/types";
import { useForgotPasswordMutation } from "@/features/auth/application/mutations/useForgotPasswordMutation";
import type { ForgotPasswordFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { ForgotPasswordForm } from "@/features/auth/presentation/forms/ForgotPasswordForm";
import { getApiErrorMessage } from "@/core/utils";

type Props = AuthStackScreenProps<"ForgotPassword">;

export function ForgotPasswordScreen({ navigation }: Props) {
  const forgot = useForgotPasswordMutation();

  const onSubmit = (values: ForgotPasswordFormValues) => {
    forgot.mutate(values, {
      onSuccess: () => {
        navigation.navigate("ForgotPasswordOtp", { email: values.email });
      },
      onError: (error) => {
        Alert.alert("Request failed", getApiErrorMessage(error));
      },
    });
  };

  return (
    <AuthMarketingLayout
      mode="forgot"
      formTitle="Forgot password"
      formSubtitle="We will email you a reset code"
      onBack={() => navigation.goBack()}
      alternateLink={{
        label: "Back to sign in",
        onPress: () => navigation.navigate("Login"),
      }}
    >
      <ForgotPasswordForm onSubmit={onSubmit} loading={forgot.isPending} />
    </AuthMarketingLayout>
  );
}
