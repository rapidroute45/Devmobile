import { DrawerContentScrollView, DrawerItem, type DrawerContentComponentProps } from "@react-navigation/drawer";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import {
  canManagePendingUsers,
  canManageRoutes,
  canManageSchedules,
} from "@/features/auth/domain/models/user.model";
import { typography } from "@/shared/theme/typography";

type DrawerRoute = keyof MainDrawerParamList;

const drawerLabelStyle = {
  fontSize: 17,
  fontWeight: "600" as const,
  marginLeft: -8,
};

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const showPending = Boolean(user && canManagePendingUsers(user.role));
  const showRoutes = Boolean(user && canManageRoutes(user.role));
  const showSchedules = Boolean(user && canManageSchedules(user.role));
  const { navigation, state } = props;
  const activeRoute = state.routes[state.index]?.name as DrawerRoute;

  const item = (name: DrawerRoute, label: string, icon: keyof typeof Ionicons.glyphMap) => (
    <DrawerItem
      key={name}
      label={label}
      focused={activeRoute === name}
      onPress={() => navigation.navigate(name)}
      labelStyle={drawerLabelStyle}
      icon={({ color, size }) => <Ionicons name={icon} size={size + 2} color={color} />}
    />
  );

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View className="border-b border-slate-100 px-6 py-7">
        <Text className={typography.drawerEyebrow}>Dispatch Platform</Text>
        <Text className={`mt-3 ${typography.drawerName}`}>{user?.name ?? "User"}</Text>
        <Text className={`mt-1 ${typography.drawerEmail}`}>{user?.email}</Text>
      </View>

      {item("MainTabs", "Home", "home-outline")}
      {item("Profile", "Profile", "person-outline")}
      {showRoutes ? item("Routes", "Routes", "map-outline") : null}
      {showSchedules ? item("Schedules", "Schedules", "calendar-outline") : null}
      {showPending ? item("PendingUsers", "Pending users", "people-outline") : null}
      {item("ChangePasswordRequest", "Change password", "key-outline")}

      <View className="mt-auto border-t border-slate-100 pt-3">
        <DrawerItem
          label="Logout"
          onPress={() => void logout()}
          labelStyle={{ ...drawerLabelStyle, color: "#dc2626" }}
          icon={({ color, size }) => <Ionicons name="log-out-outline" size={size + 2} color={color} />}
        />
      </View>
    </DrawerContentScrollView>
  );
}
