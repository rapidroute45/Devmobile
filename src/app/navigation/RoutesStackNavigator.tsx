import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RoutesStackParamList } from "@/app/navigation/types";
import { CreateRouteScreen } from "@/features/routes/presentation/screens/CreateRouteScreen";
import { EditRouteScreen } from "@/features/routes/presentation/screens/EditRouteScreen";
import { RouteListScreen } from "@/features/routes/presentation/screens/RouteListScreen";

const Stack = createNativeStackNavigator<RoutesStackParamList>();

export function RoutesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="RouteList" component={RouteListScreen} options={{ title: "Routes" }} />
      <Stack.Screen
        name="CreateRoute"
        component={CreateRouteScreen}
        options={{ title: "Create route" }}
      />
      <Stack.Screen name="EditRoute" component={EditRouteScreen} options={{ title: "Edit route" }} />
    </Stack.Navigator>
  );
}
