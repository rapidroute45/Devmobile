import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ActivityIndicator, View } from "react-native";
import type { RootStackParamList } from "@/app/navigation/types";
import { MainDrawerNavigator } from "@/app/navigation/MainDrawerNavigator";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { AuthNavigator } from "@/features/auth/navigation/AuthNavigator";
import { PendingApprovalScreen } from "@/features/auth/presentation/screens/PendingApprovalScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

function BootScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-stone-50">
      <ActivityIndicator color="#6366f1" />
    </View>
  );
}

export function RootNavigator() {
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isHydrated ? (
        <Stack.Screen name="Boot" component={BootScreen} />
      ) : !isAuthenticated ? (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      ) : user?.status === "PENDING" ? (
        <Stack.Screen
          name="PendingApproval"
          component={PendingApprovalScreen}
          options={{
            headerShown: true,
            title: "Awaiting approval",
            headerStyle: { backgroundColor: "#f8fafc" },
          }}
        />
      ) : (
        <Stack.Screen name="Main" component={MainDrawerNavigator} />
      )}
    </Stack.Navigator>
  );
}
