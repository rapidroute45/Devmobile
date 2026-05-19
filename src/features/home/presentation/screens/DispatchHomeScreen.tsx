import { Alert, RefreshControl, ScrollView, View } from "react-native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";
import { useDispatchNotificationsCountQuery } from "@/features/home/application/queries/useDispatchNotificationsCountQuery";
import {
  dummyDashboardMetrics,
  dummyLiveOperationStatuses,
  dummyPriorityAlerts,
} from "@/features/home/domain/models/dispatch.model";
import { DashboardMetricsGrid } from "@/features/home/presentation/components/DashboardMetricsGrid";
import { DispatchQuickActionsSection } from "@/features/home/presentation/components/DispatchQuickActionsSection";
import { DriverHomeHeader } from "@/features/home/presentation/components/DriverHomeHeader";
import { LiveOperationsSection } from "@/features/home/presentation/components/LiveOperationsSection";
import { ManagerInfoCard } from "@/features/home/presentation/components/ManagerInfoCard";
import { TodaysPrioritySection } from "@/features/home/presentation/components/TodaysPrioritySection";
import type { MainDrawerParamList, MainTabParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";

type DispatchHomeNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "Home">,
  DrawerNavigationProp<MainDrawerParamList>
>;

export function DispatchHomeScreen() {
  const navigation = useNavigation<DispatchHomeNav>();
  const me = useMeQuery();
  const notifications = useDispatchNotificationsCountQuery();

  const refreshing = me.isFetching || notifications.isFetching;

  const refetchAll = () => Promise.all([me.refetch(), notifications.refetch()]);

  return (
    <AppScreen>
      <DriverHomeHeader
        user={me.data}
        unreadCount={notifications.data ?? 0}
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        onNotificationsPress={() =>
          Alert.alert("Notifications", "Notifications screen will be available soon.")
        }
        onProfilePress={() => navigation.navigate("ProfileTab")}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void refetchAll()} />}
      >
        <ManagerInfoCard user={me.data} loading={me.isLoading} />

        <DashboardMetricsGrid metrics={dummyDashboardMetrics} />

        <LiveOperationsSection statuses={dummyLiveOperationStatuses} />

        <TodaysPrioritySection alerts={dummyPriorityAlerts} />

        <DispatchQuickActionsSection />

        <View className="h-4" />
      </ScrollView>
    </AppScreen>
  );
}
