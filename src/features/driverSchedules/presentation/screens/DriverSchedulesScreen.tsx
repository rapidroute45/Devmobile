import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { CompositeNavigationProp } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type {
  DriverSchedulesStackParamList,
  MainTabParamList,
} from "@/app/navigation/types";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";
import {
  DRIVER_FILTER_TABS,
  type DriverFilterTab,
  filterTabToQuery,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type {
  DriverResponseAction,
  DriverSchedule,
} from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { useDriverSchedulesInfiniteQuery } from "@/features/driverSchedules/application/queries/useDriverSchedulesInfiniteQuery";
import { useRespondToAssignmentMutation } from "@/features/driverSchedules/application/mutations/useRespondToAssignmentMutation";
import { ConfirmActionModal } from "@/features/driverSchedules/presentation/components/ConfirmActionModal";
import { DriverScheduleCard } from "@/features/driverSchedules/presentation/components/DriverScheduleCard";
import { DriverScheduleCardSkeleton } from "@/features/driverSchedules/presentation/components/DriverScheduleCardSkeleton";
import { FilterTabBar } from "@/features/driverSchedules/presentation/components/FilterTabBar";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";

type Navigation = CompositeNavigationProp<
  NativeStackNavigationProp<DriverSchedulesStackParamList, "DriverScheduleList">,
  BottomTabNavigationProp<MainTabParamList>
>;

type PendingResponse = {
  schedule: DriverSchedule;
  action: DriverResponseAction;
};

export function DriverSchedulesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Navigation>();
  const me = useMeQuery();
  const [tab, setTab] = useState<DriverFilterTab>("all");
  const [pending, setPending] = useState<PendingResponse | null>(null);
  const respond = useRespondToAssignmentMutation();

  const filters = useMemo(() => filterTabToQuery(tab), [tab]);
  const query = useDriverSchedulesInfiniteQuery({ ...filters, limit: 20 });

  const schedules = useMemo(
    () => query.data?.pages.flatMap((page) => page.schedules) ?? [],
    [query.data]
  );

  const respondingId = respond.isPending ? respond.variables?.scheduleId ?? null : null;
  const respondingAction = respond.isPending ? respond.variables?.response ?? null : null;

  const handleOpenDetails = useCallback(
    (schedule: DriverSchedule) =>
      navigation.navigate("DriverScheduleDetails", { scheduleId: schedule.id }),
    [navigation]
  );

  const handleStartRoute = useCallback(
    (schedule: DriverSchedule) =>
      navigation.navigate("StartRoute", { scheduleId: schedule.id }),
    [navigation]
  );

  const handleContinueTracking = useCallback(
    (schedule: DriverSchedule) =>
      navigation.navigate("ActiveRouteTracking", { scheduleId: schedule.id }),
    [navigation]
  );

  const handleRespond = useCallback(
    (schedule: DriverSchedule, action: DriverResponseAction) =>
      setPending({ schedule, action }),
    []
  );

  const confirmResponse = () => {
    if (!pending) return;
    respond.mutate(
      { scheduleId: pending.schedule.id, response: pending.action },
      {
        onSuccess: (schedule) => {
          setPending(null);
          if (schedule.driverResponseStatus === "accepted") {
            Alert.alert("Assignment accepted", "You can start the route when ready.");
          } else {
            Alert.alert("Assignment rejected", "Dispatch has been notified.");
          }
        },
        onError: (error) => {
          setPending(null);
          Alert.alert("Could not update response", getApiErrorMessage(error));
        },
      }
    );
  };

  const renderItem = useCallback(
    ({ item, index }: { item: DriverSchedule; index: number }) => (
      <DriverScheduleCard
        schedule={item}
        index={index}
        onOpenDetails={handleOpenDetails}
        onStartRoute={handleStartRoute}
        onContinueTracking={handleContinueTracking}
        onRespond={handleRespond}
        respondingScheduleId={respondingId}
        respondingAction={respondingAction}
      />
    ),
    [
      handleOpenDetails,
      handleStartRoute,
      handleContinueTracking,
      handleRespond,
      respondingId,
      respondingAction,
    ]
  );

  const listHeader = (
    <View className="gap-4 pb-2">
      <LinearGradient
        colors={["#eef2ff", "#f8fafc", "transparent"]}
        style={{ paddingTop: insets.top + 8 }}
        className="rounded-b-3xl px-1 pb-4"
      >
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1">
            <Text className={typography.sectionEyebrow}>Driver workspace</Text>
            <Text className="mt-1 text-[28px] font-extrabold leading-tight text-slate-900">
              My Schedules
            </Text>
            <Text className={`mt-1 ${typography.muted}`}>
              {me.data?.name
                ? `Welcome back, ${me.data.name.split(" ")[0]}.`
                : "Assigned routes will appear here."}
            </Text>
          </View>
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-md shadow-slate-200/80">
            <Ionicons name="navigate-outline" size={22} color="#2563eb" />
          </View>
        </View>
      </LinearGradient>

      <FilterTabBar value={tab} onChange={setTab} />
    </View>
  );

  const isInitialLoad = query.isLoading && schedules.length === 0;

  return (
    <AppScreen>
      <View className="flex-1 px-4">
        {isInitialLoad ? (
          <View className="flex-1">
            {listHeader}
            <View className="gap-3">
              {[0, 1, 2].map((key) => (
                <DriverScheduleCardSkeleton key={key} />
              ))}
            </View>
          </View>
        ) : query.isError && schedules.length === 0 ? (
          <View className="flex-1">
            {listHeader}
            <EmptyState
              title="Could not load schedules"
              description={getApiErrorMessage(query.error, "Pull to refresh and try again.")}
            />
            <View className="items-center">
              <Pressable
                onPress={() => void query.refetch()}
                className="rounded-2xl bg-blue-600 px-5 py-3 active:bg-blue-700"
              >
                <Text className="text-base font-bold text-white">Try again</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <FlatList
            data={schedules}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListHeaderComponent={listHeader}
            contentContainerStyle={{ paddingBottom: 32, gap: 14 }}
            refreshControl={
              <RefreshControl
                refreshing={query.isRefetching && !query.isFetchingNextPage}
                onRefresh={() => void query.refetch()}
                tintColor="#2563eb"
              />
            }
            onEndReachedThreshold={0.4}
            onEndReached={() => {
              if (query.hasNextPage && !query.isFetchingNextPage) {
                void query.fetchNextPage();
              }
            }}
            ListFooterComponent={
              query.isFetchingNextPage ? (
                <View className="py-6">
                  <ActivityIndicator color="#2563eb" />
                </View>
              ) : schedules.length > 0 && !query.hasNextPage ? (
                <Text className={`py-6 text-center ${typography.caption}`}>
                  You're all caught up.
                </Text>
              ) : null
            }
            ListEmptyComponent={
              !query.isLoading ? (
                <EmptyState
                  title={`No ${DRIVER_FILTER_TABS.find((t) => t.id === tab)?.label.toLowerCase() ?? ""} schedules`}
                  description="Pull to refresh — new assignments will land here."
                />
              ) : null
            }
          />
        )}
      </View>

      <ConfirmActionModal
        visible={pending !== null}
        title={pending?.action === "accepted" ? "Accept this assignment?" : "Reject this assignment?"}
        description={
          pending?.action === "accepted"
            ? "Dispatch will be notified that you've accepted. You'll be able to start the route from the schedules list."
            : "Dispatch will be notified that you can't take this route. You won't be able to start it."
        }
        confirmLabel={pending?.action === "accepted" ? "Accept" : "Reject"}
        tone={pending?.action === "accepted" ? "success" : "danger"}
        loading={respond.isPending}
        onConfirm={confirmResponse}
        onClose={() => (respond.isPending ? null : setPending(null))}
      />
    </AppScreen>
  );
}
