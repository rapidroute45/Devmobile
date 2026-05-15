import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/app/navigation/types";
import { LoginScreen } from "@/features/auth/presentation/screens/LoginScreen";
import { SignupScreen } from "@/features/auth/presentation/screens/SignupScreen";
import { VerifyEmailScreen } from "@/features/auth/presentation/screens/VerifyEmailScreen";
import { ForgotPasswordScreen } from "@/features/auth/presentation/screens/ForgotPasswordScreen";
import { ForgotPasswordOtpScreen } from "@/features/auth/presentation/screens/ForgotPasswordOtpScreen";
import { ChangePasswordScreen } from "@/features/auth/presentation/screens/ChangePasswordScreen";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#f5f5f4" },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="ForgotPasswordOtp" component={ForgotPasswordOtpScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
    </Stack.Navigator>
  );
}
