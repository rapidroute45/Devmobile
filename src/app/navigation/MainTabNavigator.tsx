import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "@/app/navigation/types";
import { DriverTabBar } from "@/app/navigation/DriverTabBar";
import { DriverSchedulesStackNavigator } from "@/app/navigation/DriverSchedulesStackNavigator";
import { SchedulesStackNavigator } from "@/app/navigation/SchedulesStackNavigator";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import {
  canManageSchedules,
  isDispatchManagerRole,
  isDriverRole,
} from "@/features/auth/domain/models/user.model";
import { DispatchHomeScreen } from "@/features/home/presentation/screens/DispatchHomeScreen";
import { DriverHomeScreen } from "@/features/home/presentation/screens/DriverHomeScreen";
import { HomeScreen } from "@/features/home/presentation/screens/HomeScreen";
import { PlaceholderTabScreen } from "@/features/home/presentation/screens/PlaceholderTabScreen";
import { ProfileScreen } from "@/features/profile/presentation/screens/ProfileScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

function SchedulePlaceholderScreen() {
  return (
    <PlaceholderTabScreen
      title="Schedule"
      description="Your daily schedule will appear here."
    />
  );
}

function DriverMainTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <DriverTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={DriverHomeScreen} />
      <Tab.Screen name="Schedule" component={DriverSchedulesStackNavigator} />
      <Tab.Screen name="Scan">
        {() => (
          <PlaceholderTabScreen
            title="Scan"
            description="Package scanning will be available here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Reports">
        {() => (
          <PlaceholderTabScreen
            title="Reports"
            description="Delivery reports will appear here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
}

function DispatchMainTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <DriverTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={DispatchHomeScreen} />
      <Tab.Screen name="Schedule" component={SchedulesStackNavigator} />
      <Tab.Screen name="Scan">
        {() => (
          <PlaceholderTabScreen
            title="Scan"
            description="Package scanning will be available here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Reports">
        {() => (
          <PlaceholderTabScreen
            title="Documents"
            description="Documents will appear here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
}

function DefaultMainTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <DriverTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Schedule" component={SchedulePlaceholderScreen} />
      <Tab.Screen name="Scan">
        {() => (
          <PlaceholderTabScreen
            title="Scan"
            description="Package scanning will be available here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Reports">
        {() => (
          <PlaceholderTabScreen
            title="Reports"
            description="Reports will appear here."
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
}

export function MainTabNavigator() {
  const role = useAuthStore((s) => s.user?.role);

  if (isDriverRole(role)) {
    return <DriverMainTabs />;
  }

  if (isDispatchManagerRole(role) || canManageSchedules(role)) {
    return <DispatchMainTabs />;
  }

  return <DefaultMainTabs />;
}
