import { useCallback } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQueryClient } from "@tanstack/react-query";
import type { DriverSchedulesStackScreenProps } from "@/app/navigation/types";
import { useDriverScheduleDetailQuery } from "@/features/driverSchedules/application/queries/useDriverScheduleDetailQuery";
import { useRespondToAssignmentMutation } from "@/features/driverSchedules/application/mutations/useRespondToAssignmentMutation";
import { driverScheduleQueryKeys } from "@/features/driverSchedules/application/queries/queryKeys";
import {
  deriveCardAction,
  formatClockTime,
  formatScheduleDate,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type { DriverSchedule } from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { DetailRow } from "@/features/driverSchedules/presentation/components/DetailRow";
import { DriverResponseBadge } from "@/features/driverSchedules/presentation/components/DriverResponseBadge";
import { ExecutionStatusBadge } from "@/features/driverSchedules/presentation/components/ExecutionStatusBadge";
import { LocationCard } from "@/features/driverSchedules/presentation/components/LocationCard";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import { ConfirmActionModal } from "@/features/driverSchedules/presentation/components/ConfirmActionModal";
import { useScheduleSocket } from "@/core/realtime/useScheduleSocket";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";
import { useState } from "react";

type Props = DriverSchedulesStackScreenProps<"DriverScheduleDetails">;

export function DriverScheduleDetailsScreen({ navigation, route }: Props) {
  const { scheduleId } = route.params;
  const insets = useSafeAreaInsets();
  const detail = useDriverScheduleDetailQuery(scheduleId);
  const respond = useRespondToAssignmentMutation();
  const queryClient = useQueryClient();
  const [pendingAction, setPendingAction] = useState<"accepted" | "rejected" | null>(null);

  const refetchLists = useCallback(() => {
    void detail.refetch();
    void queryClient.invalidateQueries({ queryKey: driverScheduleQueryKeys.lists() });
  }, [detail, queryClient]);

  useScheduleSocket(scheduleId, {
    onAssignmentResponse: refetchLists,
    onRouteStarted: refetchLists,
    onLocationUpdated: refetchLists,
    onRouteCompleted: refetchLists,
  });

  if (detail.isLoading) {
    return (
      <AppScreen className="items-center justify-center">
        <ActivityIndicator color="#2563eb" size="large" />
      </AppScreen>
    );
  }

  if (detail.isError || !detail.data) {
    return (
      <AppScreen>
        <View className="flex-1 justify-center px-6">
          <EmptyState
            title="Schedule unavailable"
            description={getApiErrorMessage(detail.error, "This schedule may no longer be assigned to you.")}
          />
          <View className="items-center">
            <Pressable
              onPress={() => navigation.goBack()}
              className="rounded-2xl bg-slate-900 px-5 py-3"
            >
              <Text className="text-base font-bold text-white">Back</Text>
            </Pressable>
          </View>
        </View>
      </AppScreen>
    );
  }

  const schedule = detail.data;
  const action = deriveCardAction(schedule);

  const handleConfirmResponse = () => {
    if (!pendingAction) return;
    respond.mutate(
      { scheduleId: schedule.id, response: pendingAction },
      {
        onSuccess: () => setPendingAction(null),
        onError: (error) => {
          setPendingAction(null);
          Alert.alert("Could not update response", getApiErrorMessage(error));
        },
      }
    );
  };

  return (
    <AppScreen>
      <View
        className="flex-row items-center justify-between border-b border-slate-100 bg-white/95 px-4 pb-3"
        style={{ paddingTop: insets.top + 6 }}
      >
        <Pressable
          onPress={() => navigation.goBack()}
          className="rounded-xl p-2 active:bg-slate-100"
        >
          <Ionicons name="chevron-back" size={26} color="#0f172a" />
        </Pressable>
        <Text className={typography.headerTitle}>Schedule details</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}
        refreshControl={
          <RefreshControl
            refreshing={detail.isRefetching}
            onRefresh={() => void detail.refetch()}
            tintColor="#2563eb"
          />
        }
      >
        <View className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-md shadow-slate-200/60">
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1 pr-3">
              <Text className={typography.sectionEyebrow}>Route</Text>
              <Text className="mt-1 text-[26px] font-extrabold leading-tight text-slate-900">
                {schedule.route.routeNumber}
              </Text>
              <Text className={`mt-1 ${typography.subtitle}`}>{schedule.route.routeName}</Text>
            </View>
            <View className="gap-2">
              <DriverResponseBadge status={schedule.driverResponseStatus} />
              <ExecutionStatusBadge status={schedule.routeExecutionStatus} />
            </View>
          </View>

          <View className="mt-5 flex-row items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <View className="flex-row items-center gap-2">
              <Ionicons name="calendar-outline" size={16} color="#475569" />
              <Text className="text-sm font-semibold text-slate-700">
                {formatScheduleDate(schedule.scheduleDate)}
              </Text>
            </View>
            <VehicleTypeBadge vehicleType={schedule.route.vehicleType} />
          </View>

          {schedule.route.departureTime || schedule.route.arrivalTime ? (
            <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-blue-50 px-4 py-3">
              <View>
                <Text className="text-xs font-semibold uppercase tracking-wider text-blue-700">Depart</Text>
                <Text className="mt-1 text-base font-bold text-slate-900">
                  {schedule.route.departureTime ?? "—"}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#2563eb" />
              <View>
                <Text className="text-xs font-semibold uppercase tracking-wider text-blue-700">Arrive</Text>
                <Text className="mt-1 text-base font-bold text-slate-900">
                  {schedule.route.arrivalTime ?? "—"}
                </Text>
              </View>
            </View>
          ) : null}
        </View>

        <SectionCard title="Warehouse" icon="business-outline">
          <DetailRow label="Name" value={schedule.warehouse.warehouseName} />
          <DetailRow
            label="Location"
            value={
              schedule.warehouse.city
                ? `${schedule.warehouse.city}${schedule.warehouse.state ? `, ${schedule.warehouse.state}` : ""}`
                : undefined
            }
          />
        </SectionCard>

        <SectionCard title="Team lead" icon="people-outline">
          <DetailRow label="Name" value={schedule.teamLead?.name} />
          <DetailRow label="Email" value={schedule.teamLead?.email} />
        </SectionCard>

        {schedule.notes ? (
          <SectionCard title="Notes from dispatch" icon="document-text-outline">
            <Text className={typography.body}>{schedule.notes}</Text>
          </SectionCard>
        ) : null}

        <SectionCard title="Execution" icon="navigate-outline">
          <DetailRow label="Started" value={formatClockTime(schedule.startedAt)} />
          <DetailRow label="Completed" value={formatClockTime(schedule.completedAt)} />
          <DetailRow
            label="Live tracking"
            value={schedule.liveTrackingEnabled ? "Active" : "Off"}
          />
        </SectionCard>

        {schedule.parkingLotImage ? (
          <SectionCard title="Parking lot photo" icon="image-outline">
            <Image
              source={{ uri: schedule.parkingLotImage }}
              style={{ width: "100%", height: 200, borderRadius: 16, marginTop: 8 }}
              resizeMode="cover"
            />
          </SectionCard>
        ) : null}

        <LocationCard
          title="Route start location"
          point={schedule.routeStartLocation}
          icon="flag-outline"
          iconColor="#7c3aed"
          iconBg="bg-violet-50"
        />

        <LocationCard
          title="Latest driver location"
          point={schedule.latestDriverLocation}
          icon="locate-outline"
          iconColor="#059669"
          iconBg="bg-emerald-50"
        />

        <View className="mt-2 gap-3">{renderPrimaryAction(action, schedule, navigation, setPendingAction)}</View>
      </ScrollView>

      <ConfirmActionModal
        visible={pendingAction !== null}
        title={pendingAction === "accepted" ? "Accept this assignment?" : "Reject this assignment?"}
        description={
          pendingAction === "accepted"
            ? "Dispatch will be notified. You'll be able to start the route immediately."
            : "Dispatch will be notified that you can't take this route."
        }
        confirmLabel={pendingAction === "accepted" ? "Accept" : "Reject"}
        tone={pendingAction === "accepted" ? "success" : "danger"}
        loading={respond.isPending}
        onConfirm={handleConfirmResponse}
        onClose={() => (respond.isPending ? null : setPendingAction(null))}
      />
    </AppScreen>
  );
}

function SectionCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
}) {
  return (
    <View className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm shadow-slate-200/60">
      <View className="mb-4 flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-2xl bg-blue-50">
          <Ionicons name={icon} size={22} color="#2563eb" />
        </View>
        <Text className={typography.cardTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function renderPrimaryAction(
  action: ReturnType<typeof deriveCardAction>,
  schedule: DriverSchedule,
  navigation: Props["navigation"],
  setPendingAction: (a: "accepted" | "rejected") => void
) {
  if (action === "accept-reject") {
    return (
      <View className="flex-row gap-3">
        <Pressable
          onPress={() => setPendingAction("rejected")}
          className="flex-1 items-center rounded-2xl border border-red-200 bg-red-50 py-4 active:bg-red-100"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="close-circle-outline" size={20} color="#dc2626" />
            <Text className="text-base font-bold text-red-600">Reject</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setPendingAction("accepted")}
          className="flex-1 items-center rounded-2xl bg-emerald-600 py-4 active:bg-emerald-700"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
            <Text className="text-base font-bold text-white">Accept</Text>
          </View>
        </Pressable>
      </View>
    );
  }

  if (action === "start-route") {
    return (
      <Pressable
        onPress={() => navigation.navigate("StartRoute", { scheduleId: schedule.id })}
        className="items-center rounded-2xl bg-blue-600 py-4 active:bg-blue-700"
      >
        <View className="flex-row items-center gap-2">
          <Ionicons name="play-circle-outline" size={22} color="#fff" />
          <Text className="text-base font-bold text-white">Start Route</Text>
        </View>
      </Pressable>
    );
  }

  if (action === "continue-tracking") {
    return (
      <Pressable
        onPress={() => navigation.navigate("ActiveRouteTracking", { scheduleId: schedule.id })}
        className="items-center rounded-2xl bg-indigo-600 py-4 active:bg-indigo-700"
      >
        <View className="flex-row items-center gap-2">
          <Ionicons name="navigate-circle-outline" size={22} color="#fff" />
          <Text className="text-base font-bold text-white">Continue Tracking</Text>
        </View>
      </Pressable>
    );
  }

  if (action === "completed-badge") {
    return (
      <View className="items-center rounded-2xl border border-emerald-200 bg-emerald-50 py-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="checkmark-done-circle-outline" size={22} color="#059669" />
          <Text className="text-base font-bold text-emerald-700">Route completed</Text>
        </View>
      </View>
    );
  }

  return null;
}
