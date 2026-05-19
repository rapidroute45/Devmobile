import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { DriverSchedulesStackParamList } from "@/app/navigation/types";
import { ActiveRouteTrackingScreen } from "@/features/driverSchedules/presentation/screens/ActiveRouteTrackingScreen";
import { DriverScheduleDetailsScreen } from "@/features/driverSchedules/presentation/screens/DriverScheduleDetailsScreen";
import { DriverSchedulesScreen } from "@/features/driverSchedules/presentation/screens/DriverSchedulesScreen";
import { StartRouteScreen } from "@/features/driverSchedules/presentation/screens/StartRouteScreen";

const Stack = createNativeStackNavigator<DriverSchedulesStackParamList>();

export function DriverSchedulesStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DriverScheduleList" component={DriverSchedulesScreen} />
      <Stack.Screen name="DriverScheduleDetails" component={DriverScheduleDetailsScreen} />
      <Stack.Screen name="StartRoute" component={StartRouteScreen} />
      <Stack.Screen name="ActiveRouteTracking" component={ActiveRouteTrackingScreen} />
    </Stack.Navigator>
  );
}
