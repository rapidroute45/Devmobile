import { memo } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import {
  deriveCardAction,
  formatScheduleDate,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type {
  DriverResponseAction,
  DriverSchedule,
} from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { DriverResponseBadge } from "./DriverResponseBadge";
import { ExecutionStatusBadge } from "./ExecutionStatusBadge";
import { typography } from "@/shared/theme/typography";

type Props = {
  schedule: DriverSchedule;
  index: number;
  onOpenDetails: (schedule: DriverSchedule) => void;
  onStartRoute: (schedule: DriverSchedule) => void;
  onContinueTracking: (schedule: DriverSchedule) => void;
  onRespond: (schedule: DriverSchedule, response: DriverResponseAction) => void;
  respondingScheduleId?: string | null;
  respondingAction?: DriverResponseAction | null;
};

function DriverScheduleCardComponent({
  schedule,
  index,
  onOpenDetails,
  onStartRoute,
  onContinueTracking,
  onRespond,
  respondingScheduleId,
  respondingAction,
}: Props) {
  const action = deriveCardAction(schedule);
  const warehouseLabel = schedule.warehouse.city
    ? `${schedule.warehouse.warehouseName} · ${schedule.warehouse.city}`
    : schedule.warehouse.warehouseName;
  const departureToArrival =
    schedule.route.departureTime && schedule.route.arrivalTime
      ? `${schedule.route.departureTime} → ${schedule.route.arrivalTime}`
      : "Time TBD";

  const respondingHere = respondingScheduleId === schedule.id;

  return (
    <Animated.View entering={FadeInUp.delay(Math.min(index * 50, 280)).duration(350)}>
      <Pressable
        onPress={() => onOpenDetails(schedule)}
        className="overflow-hidden rounded-[22px] border border-slate-100 bg-white"
        style={{
          shadowColor: "#0f172a",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.08,
          shadowRadius: 18,
          elevation: 4,
        }}
      >
        <View className="p-5">
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1 pr-2">
              <Text className="text-[11px] font-bold uppercase tracking-[1.5px] text-slate-500">
                Route Number
              </Text>
              <Text className="mt-1 text-2xl font-extrabold text-slate-900">
                {schedule.route.routeNumber}
              </Text>
            </View>
            <View className="gap-2">
              <DriverResponseBadge status={schedule.driverResponseStatus} />
              {schedule.driverResponseStatus === "accepted" ? (
                <ExecutionStatusBadge status={schedule.routeExecutionStatus} />
              ) : null}
            </View>
          </View>

          <Text className={`mt-3 ${typography.subtitle}`}>{schedule.route.routeName}</Text>

          <View className="mt-2 flex-row items-center gap-2">
            <Ionicons name="business-outline" size={16} color="#64748b" />
            <Text className={`flex-1 ${typography.caption}`}>{warehouseLabel}</Text>
          </View>

          <View className="mt-4 flex-row items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <View className="flex-row items-center gap-2">
              <Ionicons name="calendar-outline" size={16} color="#475569" />
              <Text className="text-sm font-semibold text-slate-700">
                {formatScheduleDate(schedule.scheduleDate)}
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Ionicons name="time-outline" size={16} color="#475569" />
              <Text className="text-sm font-semibold text-slate-700">{departureToArrival}</Text>
            </View>
          </View>

          <View className="mt-4 flex-row items-center gap-3">
            <View className="flex-1">
              <Text className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Team lead
              </Text>
              <Text
                className="mt-0.5 text-sm font-bold text-slate-900"
                numberOfLines={1}
              >
                {schedule.teamLead?.name ?? "—"}
              </Text>
            </View>
            <VehicleTypeBadge vehicleType={schedule.route.vehicleType} />
          </View>
        </View>

        {action === "accept-reject" ? (
          <View className="flex-row border-t border-slate-100">
            <Pressable
              onPress={() => onRespond(schedule, "rejected")}
              disabled={respondingHere}
              className="flex-1 flex-row items-center justify-center gap-2 border-r border-slate-100 py-4 active:bg-red-50"
            >
              {respondingHere && respondingAction === "rejected" ? (
                <ActivityIndicator color="#dc2626" />
              ) : (
                <>
                  <Ionicons name="close-circle-outline" size={20} color="#dc2626" />
                  <Text className="text-base font-bold text-red-600">Reject</Text>
                </>
              )}
            </Pressable>
            <Pressable
              onPress={() => onRespond(schedule, "accepted")}
              disabled={respondingHere}
              className="flex-1 flex-row items-center justify-center gap-2 py-4 active:bg-emerald-50"
            >
              {respondingHere && respondingAction === "accepted" ? (
                <ActivityIndicator color="#059669" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle-outline" size={20} color="#059669" />
                  <Text className="text-base font-bold text-emerald-600">Accept</Text>
                </>
              )}
            </Pressable>
          </View>
        ) : action === "start-route" ? (
          <Pressable
            onPress={() => onStartRoute(schedule)}
            className="flex-row items-center justify-center gap-2 border-t border-slate-100 bg-blue-600 py-4 active:bg-blue-700"
          >
            <Ionicons name="play-circle-outline" size={22} color="#ffffff" />
            <Text className="text-base font-bold text-white">Start Route</Text>
          </Pressable>
        ) : action === "continue-tracking" ? (
          <Pressable
            onPress={() => onContinueTracking(schedule)}
            className="flex-row items-center justify-center gap-2 border-t border-slate-100 bg-indigo-600 py-4 active:bg-indigo-700"
          >
            <Ionicons name="navigate-circle-outline" size={22} color="#ffffff" />
            <Text className="text-base font-bold text-white">Continue Tracking</Text>
          </Pressable>
        ) : action === "completed-badge" ? (
          <View className="flex-row items-center justify-center gap-2 border-t border-slate-100 bg-emerald-50 py-4">
            <Ionicons name="checkmark-done-circle-outline" size={22} color="#059669" />
            <Text className="text-base font-bold text-emerald-700">Route Completed</Text>
          </View>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

export const DriverScheduleCard = memo(DriverScheduleCardComponent);
