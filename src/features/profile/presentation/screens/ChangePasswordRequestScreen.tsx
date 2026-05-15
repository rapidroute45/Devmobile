import { Alert, ScrollView, View } from "react-native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { useForgotPasswordMutation } from "@/features/auth/application/mutations/useForgotPasswordMutation";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { AppText } from "@/shared/ui/AppText";
import { getApiErrorMessage } from "@/core/utils";

type Nav = DrawerNavigationProp<MainDrawerParamList, "ChangePasswordRequest">;

export function ChangePasswordRequestScreen() {
  const navigation = useNavigation<Nav>();
  const email = useAuthStore((s) => s.user?.email ?? "");
  const forgot = useForgotPasswordMutation();

  const sendCode = () => {
    if (!email) return;
    forgot.mutate(
      { email },
      {
        onSuccess: () => navigation.navigate("ChangePasswordOtp", { email }),
        onError: (error) => Alert.alert("Request failed", getApiErrorMessage(error)),
      }
    );
  };

  return (
    <AppScreen>
      <AppHeader title="Change password" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <AppText variant="subtitle" className="mb-2">
            Reset your password
          </AppText>
          <AppText variant="muted" className="mb-4">
            We will email a 6-digit code to your account address.
          </AppText>
          <AuthField label="Email" value={email} editable={false} />
          <AuthSubmitButton onPress={sendCode} loading={forgot.isPending}>
            Send reset code
          </AuthSubmitButton>
        </View>
      </ScrollView>
    </AppScreen>
  );
}
