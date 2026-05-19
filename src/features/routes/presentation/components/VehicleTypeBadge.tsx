import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  formatVehicleTypeLabel,
  vehicleTypeStyles,
} from "@/features/routes/domain/models/route.model";
import type { VehicleType } from "@/features/routes/domain/types/route.types";
import { typography } from "@/shared/theme/typography";

type VehicleTypeBadgeProps = {
  vehicleType: VehicleType;
};

export function VehicleTypeBadge({ vehicleType }: VehicleTypeBadgeProps) {
  const style = vehicleTypeStyles[vehicleType];

  return (
    <View className={`flex-row items-center gap-1.5 rounded-full px-3 py-1.5 ${style.badgeBg}`}>
      <Ionicons name={style.icon} size={14} color={style.accent} />
      <Text className={`${typography.chip} ${style.badgeText}`}>
        {formatVehicleTypeLabel(vehicleType)}
      </Text>
    </View>
  );
}
