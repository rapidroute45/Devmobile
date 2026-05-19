import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getFirstName, getTimeGreeting } from "@/features/home/domain/models/home.model";
import type { User } from "@/features/auth/domain/types/user.types";
import { typography } from "@/shared/theme/typography";

type DriverHomeHeaderProps = {
  user?: User | null;
  unreadCount?: number;
  onMenuPress?: () => void;
  onNotificationsPress?: () => void;
  onProfilePress?: () => void;
};

export function DriverHomeHeader({
  user,
  unreadCount = 0,
  onMenuPress,
  onNotificationsPress,
  onProfilePress,
}: DriverHomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const firstName = getFirstName(user?.name);
  const badge = unreadCount > 99 ? "99+" : String(unreadCount);

  return (
    <View className="px-5 pb-2" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={onMenuPress}
          className="h-11 w-11 items-center justify-center rounded-xl active:bg-slate-100"
          accessibilityLabel="Open menu"
        >
          <Ionicons name="menu" size={28} color="#1e293b" />
        </Pressable>

        <Text className={typography.headerTitle}>Home</Text>

        <Pressable
          onPress={onNotificationsPress}
          className="h-11 w-11 items-center justify-center rounded-xl active:bg-slate-100"
          accessibilityLabel="Notifications"
        >
          <Ionicons name="notifications-outline" size={26} color="#1e293b" />
          {unreadCount > 0 ? (
            <View className="absolute right-1 top-1 min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-600 px-1">
              <Text className="text-[11px] font-bold text-white">{badge}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      <View className="mt-5 flex-row items-start justify-between gap-3">
        <View className="flex-1 pr-2">
          <Text className="text-2xl font-bold text-slate-900">
            {getTimeGreeting()}, {firstName} 👋
          </Text>
          <Text className={`mt-1.5 ${typography.muted}`}>Let's make it a productive day!</Text>
        </View>

        <Pressable onPress={onProfilePress} accessibilityLabel="Open profile">
          {user?.profileImageUrl ? (
            <Image
              source={{ uri: user.profileImageUrl }}
              className="h-14 w-14 rounded-full border-2 border-white bg-slate-200"
            />
          ) : (
            <View className="h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-blue-100">
              <Ionicons name="person" size={30} color="#2563eb" />
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}
