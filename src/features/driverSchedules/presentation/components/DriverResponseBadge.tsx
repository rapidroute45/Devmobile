import { Text, View } from "react-native";
import {
  formatResponseStatus,
  responseBadgeStyles,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type { DriverResponseStatus } from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { typography } from "@/shared/theme/typography";

type Props = {
  status: DriverResponseStatus;
};

export function DriverResponseBadge({ status }: Props) {
  const style = responseBadgeStyles(status);
  return (
    <View
      className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 ${style.container}`}
    >
      <View className={`h-2 w-2 rounded-full ${style.dot}`} />
      <Text className={`${typography.chip} ${style.text}`}>{formatResponseStatus(status)}</Text>
    </View>
  );
}
