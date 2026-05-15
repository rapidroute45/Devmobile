import { Alert } from "react-native";
import type { AuthStackScreenProps } from "@/app/navigation/types";
import { useResetPasswordMutation } from "@/features/auth/application/mutations/useResetPasswordMutation";
import type { ChangePasswordFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { ChangePasswordForm } from "@/features/auth/presentation/forms/ChangePasswordForm";
import { getApiErrorMessage } from "@/core/utils";

type Props = AuthStackScreenProps<"ChangePassword">;

export function ChangePasswordScreen({ navigation, route }: Props) {
  const { email, otp } = route.params;
  const reset = useResetPasswordMutation();

  const onSubmit = (values: ChangePasswordFormValues) => {
    reset.mutate(
      { email, otp, password: values.password },
      {
        onSuccess: () => {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        },
        onError: (error) => {
          Alert.alert("Reset failed", getApiErrorMessage(error));
        },
      }
    );
  };

  return (
    <AuthMarketingLayout
      mode="reset"
      formTitle="New password"
      formSubtitle="Choose a strong password"
      onBack={() => navigation.goBack()}
      alternateLink={{
        label: "Back to sign in",
        onPress: () => navigation.navigate("Login"),
      }}
    >
      <ChangePasswordForm onSubmit={onSubmit} loading={reset.isPending} />
    </AuthMarketingLayout>
  );
}
