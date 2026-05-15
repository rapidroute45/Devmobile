import { useLayoutEffect } from "react";
import { Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "@/app/navigation/types";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { AppButton } from "@/shared/ui/AppButton";
import { AppText } from "@/shared/ui/AppText";
import { SafeAreaView } from "react-native-safe-area-context";

type PendingNav = NativeStackNavigationProp<RootStackParamList, "PendingApproval">;

export function PendingApprovalScreen() {
  const navigation = useNavigation<PendingNav>();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => void logout()} className="px-3 py-2">
          <AppText className="font-semibold text-slate-900">Sign out</AppText>
        </Pressable>
      ),
    });
  }, [navigation, logout]);

  return (
    <SafeAreaView className="flex-1 justify-center bg-slate-50 px-6">
      <View className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200">
        <AppText variant="title" className="mb-2 text-center">
          Almost there
        </AppText>
        <AppText variant="body" className="mb-2 text-center">
          Your account is waiting for approval.
        </AppText>
        {user?.email ? (
          <AppText variant="muted" className="mb-6 text-center">
            We will notify you at {user.email} once an admin activates your profile.
          </AppText>
        ) : (
          <AppText variant="muted" className="mb-6 text-center">
            Please keep the app installed while your admin reviews your request.
          </AppText>
        )}
        <AppButton
          variant="secondary"
          onPress={() => {
            void logout();
          }}
        >
          Sign out
        </AppButton>
      </View>
    </SafeAreaView>
  );
}
