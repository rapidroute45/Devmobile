import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { isDispatchManagerRole, isDriverRole } from "@/features/auth/domain/models/user.model";

const tabIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: "home-outline",
  Schedule: "calendar-outline",
  Scan: "scan-outline",
  Reports: "document-text-outline",
  ProfileTab: "person-outline",
};

function getTabLabel(routeName: string, isDispatch: boolean, isDriver: boolean) {
  if (routeName === "Reports" && isDispatch) return "Documents";
  if (routeName === "Scan" && isDispatch) return "";
  if (routeName === "Scan" && isDriver) return "Scan";
  const labels: Record<string, string> = {
    Home: "Home",
    Schedule: "Schedule",
    Reports: "Reports",
    ProfileTab: "Profile",
  };
  return labels[routeName] ?? routeName;
}

export function DriverTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const role = useAuthStore((s) => s.user?.role);
  const isDispatch = isDispatchManagerRole(role);
  const isDriver = isDriverRole(role);

  return (
    <View
      className="border-t border-slate-200 bg-white px-2 pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 10) }}
    >
      <View className="flex-row items-end justify-between">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const isScan = route.name === "Scan";
          const color = isFocused ? "#2563eb" : "#94a3b8";
          const icon = tabIcons[route.name] ?? "ellipse-outline";
          const label = getTabLabel(route.name, isDispatch, isDriver);

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isScan) {
            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityState={{ selected: isFocused }}
                style={styles.scanPressable}
              >
                <View style={styles.scanButton}>
                  <Ionicons name={icon} size={30} color="#ffffff" />
                </View>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityState={{ selected: isFocused }}
              style={styles.tabPressable}
            >
              <Ionicons name={icon} size={24} color={color} />
              {label ? (
                <Text className="mt-1 text-xs font-semibold" style={{ color }}>
                  {label}
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scanPressable: {
    flex: 1,
    alignItems: "center",
    marginTop: -28,
  },
  scanButton: {
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "#2563eb",
    shadowColor: "#93c5fd",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  tabPressable: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 4,
  },
});
