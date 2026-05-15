import { Alert } from "react-native";
import type { AuthStackScreenProps } from "@/app/navigation/types";
import { useSignupMutation } from "@/features/auth/application/mutations/useSignupMutation";
import type { SignupFormValues } from "@/features/auth/domain/schemas";
import { AuthMarketingLayout } from "@/features/auth/presentation/components/AuthMarketingLayout";
import { SignupForm } from "@/features/auth/presentation/forms/SignupForm";
import { getApiErrorMessage } from "@/core/utils";

type Props = AuthStackScreenProps<"Signup">;

export function SignupScreen({ navigation }: Props) {
  const signup = useSignupMutation();

  const onSubmit = (values: SignupFormValues) => {
    signup.mutate(values, {
      onSuccess: (result) => {
        navigation.navigate("VerifyEmail", { email: result.email });
      },
      onError: (error) => {
        Alert.alert("Unable to sign up", getApiErrorMessage(error));
      },
    });
  };

  return (
    <AuthMarketingLayout
      mode="signup"
      formTitle="Register"
      formSubtitle="Create a new account"
      onBack={() => navigation.navigate("Login")}
      alternateLink={{
        label: "Have an account? Log in",
        onPress: () => navigation.navigate("Login"),
      }}
    >
      <SignupForm onSubmit={onSubmit} loading={signup.isPending} />
    </AuthMarketingLayout>
  );
}
