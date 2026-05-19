import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  formatEstimatedDuration,
  formatRouteStatus,
} from "@/features/home/domain/models/home.model";
import type { TodayRoute } from "@/features/home/domain/types/home.types";
import { typography } from "@/shared/theme/typography";

type RouteCardProps = {
  route: TodayRoute;
  onStartPress?: () => void;
  starting?: boolean;
};

function statusBadgeClasses(status: TodayRoute["status"]) {
  switch (status) {
    case "IN_PROGRESS":
      return { container: "bg-blue-100", text: "text-blue-700" };
    case "COMPLETED":
      return { container: "bg-emerald-100", text: "text-emerald-700" };
    case "CANCELLED":
      return { container: "bg-slate-100", text: "text-slate-600" };
    default:
      return { container: "bg-amber-100", text: "text-amber-800" };
  }
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-1 items-center">
      <Ionicons name={icon} size={20} color="#64748b" />
      <Text className="mt-2 text-sm text-slate-500">{label}</Text>
      <Text className="mt-1 text-base font-bold text-slate-900">{value}</Text>
    </View>
  );
}

export function RouteCard({ route, onStartPress, starting }: RouteCardProps) {
  const badge = statusBadgeClasses(route.status);
  const isPendingAssignment = route.driverResponseStatus === "pending";
  const canStart =
    route.status === "NOT_STARTED" &&
    route.driverResponseStatus === "accepted" &&
    route.routeExecutionStatus === "not_started";
  const canContinue =
    route.routeExecutionStatus === "in_progress" || route.status === "IN_PROGRESS";

  return (
    <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm shadow-slate-200/70">
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1 flex-row items-center gap-2.5">
          <View className="h-10 w-10 items-center justify-center rounded-2xl bg-blue-50">
            <Ionicons name="bus-outline" size={22} color="#2563eb" />
          </View>
          <Text className="flex-1 text-lg font-bold text-slate-900">{route.code}</Text>
        </View>
        <View className={`rounded-full px-3 py-1.5 ${badge.container}`}>
          <Text className={`text-sm font-semibold ${badge.text}`}>
            {formatRouteStatus(route.status)}
          </Text>
        </View>
      </View>

      <View className="mt-5 flex-row">
        <Metric
          icon="business-outline"
          label="Warehouse"
          value={route.warehouseName ?? "—"}
        />
        <Metric icon="bus-outline" label="Vehicle" value={route.vanNumber} />
        <Metric
          icon="time-outline"
          label="Est. Time"
          value={formatEstimatedDuration(route.estimatedDurationMinutes)}
        />
      </View>

      {isPendingAssignment ? (
        <Pressable
          onPress={onStartPress}
          className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 py-4 active:bg-amber-100"
        >
          <Ionicons name="hand-left-outline" size={20} color="#b45309" />
          <Text className="text-base font-bold text-amber-800">Review assignment</Text>
        </Pressable>
      ) : canStart ? (
        <Pressable
          onPress={onStartPress}
          disabled={starting}
          className="mt-5 flex-row items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 active:bg-blue-700 disabled:opacity-70"
          accessibilityRole="button"
          accessibilityLabel="Start route"
        >
          {starting ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <>
              <Text className="text-lg font-bold text-white">Start Route</Text>
              <View className="h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Ionicons name="arrow-forward" size={18} color="#ffffff" />
              </View>
            </>
          )}
        </Pressable>
      ) : canContinue ? (
        <Pressable
          onPress={onStartPress}
          className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 active:bg-indigo-700"
        >
          <Ionicons name="navigate-circle-outline" size={20} color="#ffffff" />
          <Text className="text-lg font-bold text-white">Continue Tracking</Text>
        </Pressable>
      ) : route.status === "COMPLETED" ? (
        <View className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3">
          <Text className={`text-center ${typography.subtitle} text-emerald-700`}>
            Route completed today
          </Text>
        </View>
      ) : null}
    </View>
  );
}
