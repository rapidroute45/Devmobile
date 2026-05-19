import { ScrollView, Text, View } from "react-native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import type { CompositeNavigationProp } from "@react-navigation/native";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { useAuthStore } from "@/features/auth/application/store/authStore";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";

import type { MainDrawerParamList, MainTabParamList } from "@/app/navigation/types";

import { AppButton } from "@/shared/ui/AppButton";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { typography } from "@/shared/theme/typography";

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "ProfileTab">,
  DrawerNavigationProp<MainDrawerParamList>
>;

export function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const logout = useAuthStore((s) => s.logout);
  const me = useMeQuery();

  const user = me.data;

  return (
    <AppScreen>
      <AppHeader
        title="Profile"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        onProfilePress={() => navigation.navigate("ProfileTab")}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 40,
        }}
      >
        <View className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-indigo-100">
            <Ionicons name="person" size={28} color="#4f46e5" />
          </View>

          <Text className={typography.cardTitle}>{user?.name || "User"}</Text>
          <Text className={`mt-2 ${typography.muted}`}>{user?.email || "No email"}</Text>

          <View className="mt-4 flex-row flex-wrap gap-2">
            <View className="rounded-full bg-indigo-50 px-3 py-1.5">
              <Text className={`${typography.chip} text-indigo-700`}>
                {user?.role?.toUpperCase() || "USER"}
              </Text>
            </View>

            <View className="rounded-full bg-green-50 px-3 py-1.5">
              <Text className={`${typography.chip} text-green-700`}>
                {user?.status || "ACTIVE"}
              </Text>
            </View>
          </View>
        </View>

        <Text className={`mt-6 mb-3 ${typography.sectionEyebrow}`}>Account settings</Text>

        <View className="rounded-3xl border border-slate-200 bg-white p-4">
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-slate-100">
                <Ionicons name="lock-closed-outline" size={20} color="#334155" />
              </View>
              <Text className={typography.body}>Change password</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </View>

          <View className="my-2 h-px bg-slate-100" />

          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-red-50">
                <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              </View>
              <Text className={`${typography.body} text-red-500`}>Logout</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#fca5a5" />
          </View>
        </View>

        <View className="mt-6 gap-3">
          <AppButton variant="brand" onPress={() => navigation.navigate("ChangePasswordRequest")}>
            Change password
          </AppButton>

          <AppButton variant="secondary" onPress={() => void logout()}>
            Logout
          </AppButton>
        </View>
      </ScrollView>
    </AppScreen>
  );
}
