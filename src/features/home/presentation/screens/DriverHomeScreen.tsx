import { Alert, RefreshControl, ScrollView, View } from "react-native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";
import { usePerformanceSnapshotQuery } from "@/features/home/application/queries/usePerformanceSnapshotQuery";
import { useTodayRoutesQuery } from "@/features/home/application/queries/useTodayRoutesQuery";
import { useUnreadNotificationsCountQuery } from "@/features/home/application/queries/useUnreadNotificationsCountQuery";
import type { TodayRoute } from "@/features/home/domain/types/home.types";
import { DriverHomeHeader } from "@/features/home/presentation/components/DriverHomeHeader";
import { DriverInfoCard } from "@/features/home/presentation/components/DriverInfoCard";
import { PerformanceSnapshotSection } from "@/features/home/presentation/components/PerformanceSnapshotSection";
import { QuickActionsSection } from "@/features/home/presentation/components/QuickActionsSection";
import { TodayRoutesSection } from "@/features/home/presentation/components/TodayRoutesSection";
import type { MainDrawerParamList, MainTabParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";

type DriverHomeNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "Home">,
  DrawerNavigationProp<MainDrawerParamList>
>;

export function DriverHomeScreen() {
  const navigation = useNavigation<DriverHomeNav>();
  const me = useMeQuery();
  const notifications = useUnreadNotificationsCountQuery();
  const todayRoutes = useTodayRoutesQuery();
  const performance = usePerformanceSnapshotQuery();

  const refreshing =
    me.isFetching || notifications.isFetching || todayRoutes.isFetching || performance.isFetching;

  const refetchAll = () =>
    Promise.all([me.refetch(), notifications.refetch(), todayRoutes.refetch(), performance.refetch()]);

  const openScheduleTab = (screen?: string, params?: { scheduleId: string }) => {
    if (screen && params) {
      navigation.navigate("Schedule", { screen, params } as never);
      return;
    }
    navigation.navigate("Schedule", { screen: "DriverScheduleList" } as never);
  };

  const handleTodayRouteAction = (route: TodayRoute) => {
    if (route.driverResponseStatus === "pending") {
      openScheduleTab("DriverScheduleDetails", { scheduleId: route.id });
      return;
    }
    if (route.routeExecutionStatus === "in_progress") {
      openScheduleTab("ActiveRouteTracking", { scheduleId: route.id });
      return;
    }
    if (
      route.driverResponseStatus === "accepted" &&
      route.routeExecutionStatus === "not_started"
    ) {
      openScheduleTab("StartRoute", { scheduleId: route.id });
      return;
    }
    openScheduleTab("DriverScheduleDetails", { scheduleId: route.id });
  };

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
        <DriverInfoCard user={me.data} loading={me.isLoading} />

        <TodayRoutesSection
          routes={todayRoutes.data}
          loading={todayRoutes.isLoading}
          error={todayRoutes.isError}
          onStartRoute={handleTodayRouteAction}
          onViewAllPress={() => openScheduleTab()}
        />

        <QuickActionsSection
          onActionPress={(key) => {
            if (key === "routes") {
              openScheduleTab();
              return;
            }
            Alert.alert(
              "Coming soon",
              `${key.charAt(0).toUpperCase()}${key.slice(1)} will be available soon.`
            );
          }}
        />

        <PerformanceSnapshotSection
          items={performance.data}
          loading={performance.isLoading}
          error={performance.isError}
          onViewAllPress={() =>
            Alert.alert("Performance", "Performance details will be available soon.")
          }
        />

        <View className="h-4" />
      </ScrollView>
    </AppScreen>
  );
}
