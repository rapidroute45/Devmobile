import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { formatScheduleDate } from "@/features/schedules/domain/models/schedule.model";
import type { Schedule } from "@/features/schedules/domain/types/schedule.types";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import { ScheduleStatusBadge } from "./ScheduleStatusBadge";
import { typography } from "@/shared/theme/typography";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ScheduleListCardProps = {
  schedule: Schedule;
  index: number;
  onPress: (schedule: Schedule) => void;
};

function ScheduleListCardComponent({ schedule, index, onPress }: ScheduleListCardProps) {
  const scale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const warehouseLabel = schedule.warehouse
    ? `${schedule.warehouse.warehouseName} · ${schedule.warehouse.city}, ${schedule.warehouse.state}`
    : "Warehouse not set";

  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index * 50, 250)).duration(350)}>
      <AnimatedPressable
        onPress={() => onPress(schedule)}
        onPressIn={() => {
          scale.value = withSpring(0.98);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
        }}
        style={[
          pressStyle,
          {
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
          <Text className="text-xl font-extrabold text-slate-900">{schedule.route.routeNumber}</Text>
          <ScheduleStatusBadge status={schedule.status} />
        </View>

        <Text className={`mt-2 ${typography.subtitle}`}>{schedule.route.routeName}</Text>

        <View className="mt-3 flex-row items-center gap-2">
          <Ionicons name="business-outline" size={16} color="#64748b" />
          <Text className={`flex-1 ${typography.caption}`}>{warehouseLabel}</Text>
        </View>

        <View className="mt-4 flex-row flex-wrap items-center gap-2">
          <VehicleTypeBadge vehicleType={schedule.route.vehicleType} />
          <View className="rounded-full bg-slate-100 px-3 py-1">
            <Text className={typography.caption}>{formatScheduleDate(schedule.scheduleDate)}</Text>
          </View>
        </View>

        <View className="mt-4 flex-row items-center rounded-2xl bg-slate-50 px-3 py-3">
          <Ionicons name="time-outline" size={16} color="#64748b" />
          <Text className="ml-2 text-sm font-semibold text-slate-800">
            {schedule.route.departureTime} → {schedule.route.arrivalTime}
          </Text>
        </View>

        <View className="mt-4 flex-row gap-4">
          <View className="flex-1">
            <Text className="text-xs font-medium text-slate-500">Team lead</Text>
            <Text className="mt-0.5 text-sm font-bold text-slate-900">{schedule.teamLead.name}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-xs font-medium text-slate-500">Driver</Text>
            <Text className="mt-0.5 text-sm font-bold text-slate-900">{schedule.driver.name}</Text>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

export const ScheduleListCard = memo(ScheduleListCardComponent);
