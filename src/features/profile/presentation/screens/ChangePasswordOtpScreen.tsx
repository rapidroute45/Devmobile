import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { ForgotPasswordOtpFormValues } from "@/features/auth/domain/schemas";
import { ForgotPasswordOtpForm } from "@/features/auth/presentation/forms/ForgotPasswordOtpForm";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { AppText } from "@/shared/ui/AppText";
import { ScrollView, View } from "react-native";

type Nav = DrawerNavigationProp<MainDrawerParamList, "ChangePasswordOtp">;
type Route = RouteProp<MainDrawerParamList, "ChangePasswordOtp">;

export function ChangePasswordOtpScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { email } = route.params;

  const onSubmit = (values: ForgotPasswordOtpFormValues) => {
    navigation.navigate("ChangePasswordNew", { email, otp: values.otp });
  };

  return (
    <AppScreen>
      <AppHeader title="Enter code" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <AppText variant="muted" className="mb-4">
            Code sent to {email}
          </AppText>
          <ForgotPasswordOtpForm onSubmit={onSubmit} />
        </View>
      </ScrollView>
    </AppScreen>
  );
}
