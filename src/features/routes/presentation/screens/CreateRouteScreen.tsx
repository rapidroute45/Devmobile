import { Alert, ScrollView, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCreateRouteMutation } from "@/features/routes/application/mutations/useCreateRouteMutation";
import type { RouteFormValues } from "@/features/routes/domain/schemas/route.schema";
import { RouteForm } from "@/features/routes/presentation/forms/RouteForm";
import type { RoutesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { getApiErrorMessage } from "@/core/utils/apiError";

type Props = NativeStackScreenProps<RoutesStackParamList, "CreateRoute">;

export function CreateRouteScreen({ navigation }: Props) {
  const createRoute = useCreateRouteMutation();

  const handleSubmit = (values: RouteFormValues) => {
    createRoute.mutate(values, {
      onSuccess: () => {
        Alert.alert("Route created", "The route was created successfully.", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      },
      onError: (error) => {
        Alert.alert("Could not create route", getApiErrorMessage(error));
      },
    });
  };

  return (
    <AppScreen>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <RouteForm
            submitLabel="Create route"
            loading={createRoute.isPending}
            onSubmit={handleSubmit}
          />
        </View>
      </ScrollView>
    </AppScreen>
  );
}
