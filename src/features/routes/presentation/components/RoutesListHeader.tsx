import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { typography } from "@/shared/theme/typography";

type RoutesListHeaderProps = {
  routeCount?: number;
};

export function RoutesListHeader({ routeCount }: RoutesListHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={["#eff6ff", "#f8fafc", "transparent"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ paddingTop: insets.top + 8 }}
      className="px-1 pb-2"
    >
      <View className="flex-row items-start gap-3">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-md shadow-blue-200">
          <Ionicons name="git-network-outline" size={26} color="#ffffff" />
        </View>
        <View className="flex-1">
          <Text className="text-3xl font-extrabold tracking-tight text-slate-900">Routes</Text>
          <Text className={`mt-1 ${typography.muted}`}>
            Manage and organize delivery routes
          </Text>
          {typeof routeCount === "number" ? (
            <View className="mt-3 self-start rounded-full bg-white/90 px-3 py-1 shadow-sm">
              <Text className="text-sm font-semibold text-blue-700">
                {routeCount} {routeCount === 1 ? "route" : "routes"}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </LinearGradient>
  );
}
