import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { GeoPoint, GeoPointWithTimestamp } from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { formatRelativeTime } from "@/features/driverSchedules/domain/models/driverSchedule.model";
import { typography } from "@/shared/theme/typography";

type Props = {
  title: string;
  icon?: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
  iconColor?: string;
  iconBg?: string;
  point: GeoPoint | GeoPointWithTimestamp | null | undefined;
  emptyText?: string;
};

function formatCoordinates(point: GeoPoint) {
  return `${point.latitude.toFixed(5)}, ${point.longitude.toFixed(5)}`;
}

export function LocationCard({
  title,
  icon = "location-outline",
  iconColor = "#2563eb",
  iconBg = "bg-blue-50",
  point,
  emptyText = "No location captured yet.",
}: Props) {
  return (
    <View className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-200/60">
      <View className="flex-row items-center gap-3">
        <View className={`h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
        <View className="flex-1">
          <Text className="text-sm font-bold uppercase tracking-wider text-slate-500">
            {title}
          </Text>
          {point ? (
            <Text className="mt-0.5 text-base font-bold text-slate-900">
              {formatCoordinates(point)}
            </Text>
          ) : (
            <Text className={`mt-0.5 ${typography.muted}`}>{emptyText}</Text>
          )}
        </View>
      </View>

      {point?.address ? (
        <Text className={`mt-3 ${typography.caption}`}>{point.address}</Text>
      ) : null}

      {point && "updatedAt" in point && point.updatedAt ? (
        <Text className={`mt-2 ${typography.caption}`}>
          Updated {formatRelativeTime(point.updatedAt)}
        </Text>
      ) : null}
    </View>
  );
}
