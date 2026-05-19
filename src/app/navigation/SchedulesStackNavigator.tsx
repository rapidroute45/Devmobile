import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { SchedulesStackParamList } from "@/app/navigation/types";
import { CreateScheduleScreen } from "@/features/schedules/presentation/screens/CreateScheduleScreen";
import { EditScheduleScreen } from "@/features/schedules/presentation/screens/EditScheduleScreen";
import { ScheduleDetailsScreen } from "@/features/schedules/presentation/screens/ScheduleDetailsScreen";
import { SchedulesListScreen } from "@/features/schedules/presentation/screens/SchedulesListScreen";

const Stack = createNativeStackNavigator<SchedulesStackParamList>();

export function SchedulesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen
        name="ScheduleList"
        component={SchedulesListScreen}
        options={{ title: "Schedules" }}
      />
      <Stack.Screen
        name="CreateSchedule"
        component={CreateScheduleScreen}
        options={{ title: "Create schedule" }}
      />
      <Stack.Screen
        name="ScheduleDetails"
        component={ScheduleDetailsScreen}
        options={{ title: "Schedule details" }}
      />
      <Stack.Screen
        name="EditSchedule"
        component={EditScheduleScreen}
        options={{ title: "Edit schedule" }}
      />
    </Stack.Navigator>
  );
}
