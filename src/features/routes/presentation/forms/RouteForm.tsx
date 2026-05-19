import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import {
  routeFormSchema,
  type RouteFormValues,
} from "@/features/routes/domain/schemas/route.schema";
import type { VehicleType } from "@/features/routes/domain/types/route.types";
import { VehicleTypeSelect } from "@/features/routes/presentation/components/VehicleTypeSelect";
import { AppButton } from "@/shared/ui/AppButton";
import { AppTextInput } from "@/shared/ui/AppTextInput";

type RouteFormProps = {
  defaultValues?: Partial<RouteFormValues>;
  submitLabel: string;
  loading?: boolean;
  onSubmit: (values: RouteFormValues) => void;
};

const emptyDefaults: RouteFormValues = {
  routeNumber: "",
  routeName: "",
  arrivalTime: "",
  departureTime: "",
  vehicleType: "van",
};

export function RouteForm({ defaultValues, submitLabel, loading, onSubmit }: RouteFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: { ...emptyDefaults, ...defaultValues },
  });

  return (
    <View className="gap-1">
      <Controller
        control={control}
        name="routeNumber"
        render={({ field }) => (
          <AppTextInput
            label="Route number"
            placeholder="R-1024"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errors.routeNumber?.message}
            autoCapitalize="characters"
          />
        )}
      />

      <Controller
        control={control}
        name="routeName"
        render={({ field }) => (
          <AppTextInput
            label="Route name"
            placeholder="North district loop"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errors.routeName?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="arrivalTime"
        render={({ field }) => (
          <AppTextInput
            label="Arrival time"
            placeholder="09:30"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errors.arrivalTime?.message}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
        )}
      />

      <Controller
        control={control}
        name="departureTime"
        render={({ field }) => (
          <AppTextInput
            label="Departure time"
            placeholder="17:45"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errors.departureTime?.message}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
        )}
      />

      <Controller
        control={control}
        name="vehicleType"
        render={({ field }) => (
          <VehicleTypeSelect
            value={field.value as VehicleType}
            onChange={field.onChange}
            error={errors.vehicleType?.message}
          />
        )}
      />

      <View className="mt-4">
        <AppButton variant="brand" onPress={handleSubmit(onSubmit)} loading={loading}>
          {submitLabel}
        </AppButton>
      </View>
    </View>
  );
}
