import { Alert, ScrollView, View } from "react-native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { useResetPasswordMutation } from "@/features/auth/application/mutations/useResetPasswordMutation";
import type { ChangePasswordFormValues } from "@/features/auth/domain/schemas";
import { ChangePasswordForm } from "@/features/auth/presentation/forms/ChangePasswordForm";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { getApiErrorMessage } from "@/core/utils";

type Nav = DrawerNavigationProp<MainDrawerParamList, "ChangePasswordNew">;
type Route = RouteProp<MainDrawerParamList, "ChangePasswordNew">;

export function ChangePasswordNewScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { email, otp } = route.params;
  const reset = useResetPasswordMutation();

  const onSubmit = (values: ChangePasswordFormValues) => {
    reset.mutate(
      { email, otp, password: values.password },
      {
        onSuccess: () => {
          Alert.alert("Password updated", "You can sign in with your new password.", [
            { text: "OK", onPress: () => navigation.navigate("MainTabs") },
          ]);
        },
        onError: (error) => Alert.alert("Reset failed", getApiErrorMessage(error)),
      }
    );
  };

  return (
    <AppScreen>
      <AppHeader title="New password" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <ChangePasswordForm onSubmit={onSubmit} loading={reset.isPending} />
        </View>
      </ScrollView>
    </AppScreen>
  );
}
