import { Pressable, Text, View } from "react-native";
import type { VehicleType } from "@/features/routes/domain/types/route.types";
import { vehicleTypes } from "@/features/routes/domain/types/route.types";
import { formatVehicleTypeLabel } from "@/features/routes/domain/models/route.model";
import { AppText } from "@/shared/ui/AppText";
import { typography } from "@/shared/theme/typography";

type VehicleTypeSelectProps = {
  value: VehicleType;
  onChange: (value: VehicleType) => void;
  error?: string;
};

export function VehicleTypeSelect({ value, onChange, error }: VehicleTypeSelectProps) {
  return (
    <View>
      <AppText variant="label" className="mb-2">
        Vehicle type
      </AppText>
      <View className="flex-row flex-wrap gap-2">
        {vehicleTypes.map((type) => {
          const selected = value === type;
          return (
            <Pressable
              key={type}
              onPress={() => onChange(type)}
              className={`rounded-xl border px-4 py-3 active:opacity-80 ${
                selected ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white"
              }`}
            >
              <Text
                className={`${typography.chip} ${selected ? "text-blue-700" : "text-slate-600"}`}
              >
                {formatVehicleTypeLabel(type)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <AppText variant="error" className="mt-2">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
