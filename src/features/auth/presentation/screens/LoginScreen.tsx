import { Alert } from "react-native";
import type { AuthStackScreenProps } from "@/app/navigation/types";
import { useLoginMutation } from "@/features/auth/application/mutations/useLoginMutation";
import type { LoginFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { LoginForm } from "@/features/auth/presentation/forms/LoginForm";
import { getApiErrorMessage } from "@/core/utils";

type Props = AuthStackScreenProps<"Login">;

export function LoginScreen({ navigation }: Props) {
  const login = useLoginMutation();

  const onSubmit = (values: LoginFormValues) => {
    login.mutate(values, {
      onError: (error) => {
        Alert.alert("Unable to sign in", getApiErrorMessage(error));
      },
    });
  };

  return (
    <AuthMarketingLayout
      mode="login"
      compactHero={false}
      formTitle="Login"
      formSubtitle="Access your account"
      alternateLink={{
        label: "New here? Create an account",
        onPress: () => navigation.navigate("Signup"),
      }}
      secondaryLink={{
        label: "Forgot password?",
        onPress: () => navigation.navigate("ForgotPassword"),
      }}
    >
      <LoginForm onSubmit={onSubmit} loading={login.isPending} />
    </AuthMarketingLayout>
  );
}
