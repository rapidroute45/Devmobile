import { ActivityIndicator, Alert, ScrollView, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useUpdateRouteMutation } from "@/features/routes/application/mutations/useUpdateRouteMutation";
import { useRouteDetailQuery } from "@/features/routes/application/queries/useRouteDetailQuery";
import type { RouteFormValues } from "@/features/routes/domain/schemas/route.schema";
import { RouteForm } from "@/features/routes/presentation/forms/RouteForm";
import type { RoutesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";

type Props = NativeStackScreenProps<RoutesStackParamList, "EditRoute">;

export function EditRouteScreen({ navigation, route }: Props) {
  const { routeId } = route.params;
  const detail = useRouteDetailQuery(routeId);
  const updateRoute = useUpdateRouteMutation(routeId);

  const handleSubmit = (values: RouteFormValues) => {
    updateRoute.mutate(values, {
      onSuccess: () => {
        Alert.alert("Route updated", "Changes were saved successfully.", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      },
      onError: (error) => {
        Alert.alert("Could not update route", getApiErrorMessage(error));
      },
    });
  };

  if (detail.isLoading) {
    return (
      <AppScreen className="flex-1 items-center justify-center">
        <ActivityIndicator color="#2563eb" size="large" />
        <Text className={`mt-4 ${typography.muted}`}>Loading route…</Text>
      </AppScreen>
    );
  }

  if (detail.isError || !detail.data) {
    return (
      <AppScreen className="flex-1 justify-center px-6">
        <EmptyState
          title="Route not found"
          description="This route may have been removed or you lack access."
        />
      </AppScreen>
    );
  }

  const data = detail.data;

  return (
    <AppScreen>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <RouteForm
            key={routeId}
            submitLabel="Save changes"
            loading={updateRoute.isPending}
            defaultValues={{
              routeNumber: data.routeNumber,
              routeName: data.routeName,
              arrivalTime: data.arrivalTime,
              departureTime: data.departureTime,
              vehicleType: data.vehicleType,
            }}
            onSubmit={handleSubmit}
          />
        </View>
      </ScrollView>
    </AppScreen>
  );
}
