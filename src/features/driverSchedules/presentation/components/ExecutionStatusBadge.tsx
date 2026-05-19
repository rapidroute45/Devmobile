import { Text, View } from "react-native";
import {
  executionBadgeStyles,
  formatExecutionStatus,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type { RouteExecutionStatus } from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { typography } from "@/shared/theme/typography";

type Props = {
  status: RouteExecutionStatus;
};

export function ExecutionStatusBadge({ status }: Props) {
  const style = executionBadgeStyles(status);
  return (
    <View
      className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 ${style.container}`}
    >
      <View className={`h-2 w-2 rounded-full ${style.dot}`} />
      <Text className={`${typography.chip} ${style.text}`}>{formatExecutionStatus(status)}</Text>
    </View>
  );
}
