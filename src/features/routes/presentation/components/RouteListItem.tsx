import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { vehicleTypeStyles } from "@/features/routes/domain/models/route.model";
import type { Route } from "@/features/routes/domain/types/route.types";
import { VehicleTypeBadge } from "./VehicleTypeBadge";
import { typography } from "@/shared/theme/typography";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type RouteListItemProps = {
  route: Route;
  index: number;
  onPress: (route: Route) => void;
};

function RouteListItemComponent({ route, index, onPress }: RouteListItemProps) {
  const vehicleStyle = vehicleTypeStyles[route.vehicleType];
  const scale = useSharedValue(1);

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index * 60, 300)).duration(380).springify()}>
      <AnimatedPressable
        onPress={() => onPress(route)}
        onPressIn={() => {
          scale.value = withSpring(0.98, { damping: 16, stiffness: 320 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 16, stiffness: 320 });
        }}
        style={[
          pressStyle,
          {
            borderLeftWidth: 4,
            borderLeftColor: vehicleStyle.accent,
            shadowColor: "#0f172a",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.08,
            shadowRadius: 14,
            elevation: 4,
          },
        ]}
        className="overflow-hidden rounded-[20px] border border-slate-100 bg-white p-5"
      >
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1 flex-row items-start gap-3">
            <View
              className="h-11 w-11 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${vehicleStyle.accent}14` }}
            >
              <Ionicons name="navigate-outline" size={22} color={vehicleStyle.accent} />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-extrabold text-slate-900">{route.routeNumber}</Text>
              <Text className={`mt-1 ${typography.subtitle}`}>{route.routeName}</Text>
            </View>
          </View>
          <VehicleTypeBadge vehicleType={route.vehicleType} />
        </View>

        <View className="mt-5 flex-row items-center rounded-2xl bg-slate-50 px-3 py-3">
          <View className="flex-1 flex-row items-center gap-2">
            <Ionicons name="log-out-outline" size={16} color="#64748b" />
            <View>
              <Text className="text-xs font-medium text-slate-500">Departure</Text>
              <Text className="text-sm font-bold text-slate-900">{route.departureTime}</Text>
            </View>
          </View>

          <View className="px-2">
            <Ionicons name="arrow-forward" size={18} color="#94a3b8" />
          </View>

          <View className="flex-1 flex-row items-center justify-end gap-2">
            <View className="items-end">
              <Text className="text-xs font-medium text-slate-500">Arrival</Text>
              <Text className="text-sm font-bold text-slate-900">{route.arrivalTime}</Text>
            </View>
            <Ionicons name="log-in-outline" size={16} color="#64748b" />
          </View>
        </View>

        <View className="mt-3 flex-row items-center gap-2">
          <View className="h-2 w-2 rounded-full" style={{ backgroundColor: vehicleStyle.accent }} />
          <Text className={`${typography.caption}`}>Tap to view or edit route</Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

export const RouteListItem = memo(RouteListItemComponent);
