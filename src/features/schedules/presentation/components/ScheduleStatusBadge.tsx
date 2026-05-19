import { Text, View } from "react-native";
import {
  formatScheduleStatus,
  statusBadgeClasses,
} from "@/features/schedules/domain/models/schedule.model";
import type { ScheduleStatus } from "@/features/schedules/domain/types/schedule.types";
import { typography } from "@/shared/theme/typography";

type ScheduleStatusBadgeProps = {
  status: ScheduleStatus;
};

export function ScheduleStatusBadge({ status }: ScheduleStatusBadgeProps) {
  const badge = statusBadgeClasses(status);
  return (
    <View className={`rounded-full px-3 py-1.5 ${badge.container}`}>
      <Text className={`${typography.chip} ${badge.text}`}>{formatScheduleStatus(status)}</Text>
    </View>
  );
}
