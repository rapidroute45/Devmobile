import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { UsersStackParamList } from "@/app/navigation/types";
import { PendingUsersScreen } from "@/features/users/presentation/screens/PendingUsersScreen";
import { PendingUserDetailScreen } from "@/features/users/presentation/screens/PendingUserDetailScreen";

const Stack = createNativeStackNavigator<UsersStackParamList>();

export function UsersStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen
        name="PendingUsersList"
        component={PendingUsersScreen}
        options={{ title: "Pending users" }}
      />
      <Stack.Screen
        name="PendingUserDetail"
        component={PendingUserDetailScreen}
        options={{ title: "Approve user" }}
      />
    </Stack.Navigator>
  );
}
