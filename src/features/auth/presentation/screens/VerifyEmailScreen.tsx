import { Alert } from "react-native";
import type { AuthStackScreenProps } from "@/app/navigation/types";
import { useVerifyEmailMutation } from "@/features/auth/application/mutations/useVerifyEmailMutation";
import type { VerifyEmailFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { VerifyEmailForm } from "@/features/auth/presentation/forms/VerifyEmailForm";
import { getApiErrorMessage } from "@/core/utils";

type Props = AuthStackScreenProps<"VerifyEmail">;

export function VerifyEmailScreen({ navigation, route }: Props) {
  const { email } = route.params;
  const verify = useVerifyEmailMutation();

  const onSubmit = (values: VerifyEmailFormValues) => {
    verify.mutate(values, {
      onSuccess: (message) => {
        Alert.alert("Email verified", message, [
          { text: "Sign in", onPress: () => navigation.navigate("Login") },
        ]);
      },
      onError: (error) => {
        Alert.alert("Verification failed", getApiErrorMessage(error));
      },
    });
  };

  return (
    <AuthMarketingLayout
      mode="verify"
      formTitle="Verify email"
      formSubtitle={`Code sent to ${email}`}
      onBack={() => navigation.goBack()}
      alternateLink={{
        label: "Back to sign in",
        onPress: () => navigation.navigate("Login"),
      }}
    >
      <VerifyEmailForm key={email} initialEmail={email} onSubmit={onSubmit} loading={verify.isPending} />
    </AuthMarketingLayout>
  );
}
