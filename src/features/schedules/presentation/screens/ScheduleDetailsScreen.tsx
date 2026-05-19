import { Alert, ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCancelScheduleMutation } from "@/features/schedules/application/mutations/useCancelScheduleMutation";
import { useScheduleDetailQuery } from "@/features/schedules/application/queries/useScheduleDetailQuery";
import { formatScheduleDate } from "@/features/schedules/domain/models/schedule.model";
import { ScheduleSectionCard } from "@/features/schedules/presentation/components/ScheduleSectionCard";
import { ScheduleStatusBadge } from "@/features/schedules/presentation/components/ScheduleStatusBadge";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import type { SchedulesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { AppButton } from "@/shared/ui/AppButton";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";
import { useScheduleLiveLocationQuery } from "@/features/driverSchedules/application/queries/useScheduleLiveLocationQuery";
import { useScheduleSocket } from "@/core/realtime/useScheduleSocket";
import {
  formatClockTime,
  formatRelativeTime,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import { ExecutionStatusBadge } from "@/features/driverSchedules/presentation/components/ExecutionStatusBadge";
import { LivePulseDot } from "@/features/driverSchedules/presentation/components/LivePulseDot";
import { LocationCard } from "@/features/driverSchedules/presentation/components/LocationCard";

type Props = NativeStackScreenProps<SchedulesStackParamList, "ScheduleDetails">;

export function ScheduleDetailsScreen({ navigation, route }: Props) {
  const { scheduleId } = route.params;
  const detail = useScheduleDetailQuery(scheduleId);
  const cancelSchedule = useCancelScheduleMutation(scheduleId);
  const liveLocation = useScheduleLiveLocationQuery(scheduleId, { pollingMs: 15_000 });

  useScheduleSocket(scheduleId, {
    onLocationUpdated: () => {
      void liveLocation.refetch();
    },
    onRouteStarted: () => {
      void liveLocation.refetch();
      void detail.refetch();
    },
    onRouteCompleted: () => {
      void liveLocation.refetch();
      void detail.refetch();
    },
    onAssignmentResponse: () => {
      void detail.refetch();
    },
  });

  const handleCancel = () => {
    Alert.alert("Cancel schedule", "Are you sure you want to cancel this schedule?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes, cancel",
        style: "destructive",
        onPress: () =>
          cancelSchedule.mutate(undefined, {
            onSuccess: () => Alert.alert("Schedule cancelled", "This schedule has been cancelled."),
            onError: (error) =>
              Alert.alert("Could not cancel schedule", getApiErrorMessage(error)),
          }),
      },
    ]);
  };

  if (detail.isLoading) {
    return (
      <AppScreen className="flex-1 items-center justify-center">
        <ActivityIndicator color="#2563eb" size="large" />
      </AppScreen>
    );
  }

  if (detail.isError || !detail.data) {
    return (
      <AppScreen className="flex-1 justify-center px-6">
        <EmptyState title="Schedule not found" description="This schedule may have been removed." />
      </AppScreen>
    );
  }

  const schedule = detail.data;
  const canCancel = schedule.status !== "cancelled" && schedule.status !== "completed";

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <View className="mb-5 flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text className="text-3xl font-extrabold text-slate-900">{schedule.route.routeNumber}</Text>
            <Text className={`mt-1 ${typography.muted}`}>{formatScheduleDate(schedule.scheduleDate)}</Text>
          </View>
          <ScheduleStatusBadge status={schedule.status} />
        </View>

        <ScheduleSectionCard title="Warehouse" icon="business-outline">
          <DetailLine label="Name" value={schedule.warehouse?.warehouseName} />
          <DetailLine
            label="Location"
            value={
              schedule.warehouse
                ? `${schedule.warehouse.city}, ${schedule.warehouse.state}`
                : undefined
            }
          />
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Route" icon="map-outline">
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-slate-900">{schedule.route.routeName}</Text>
            <VehicleTypeBadge vehicleType={schedule.route.vehicleType} />
          </View>
          <DetailLine label="Route number" value={schedule.route.routeNumber} />
          <DetailLine
            label="Schedule"
            value={`${schedule.route.departureTime} → ${schedule.route.arrivalTime}`}
          />
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Team & Driver" icon="people-outline">
          <DetailLine label="Team lead" value={schedule.teamLead.name} />
          <DetailLine label="Team lead email" value={schedule.teamLead.email} />
          <DetailLine label="Driver" value={schedule.driver.name} />
          <DetailLine label="Driver email" value={schedule.driver.email} />
          {schedule.driver.teamName ? (
            <DetailLine label="Team" value={schedule.driver.teamName} />
          ) : null}
        </ScheduleSectionCard>

        <View className="h-4" />

        {liveLocation.data ? (
          <>
            <ScheduleSectionCard
              title="Live route progress"
              icon="navigate-circle-outline"
              subtitle={
                liveLocation.data.routeExecutionStatus === "in_progress"
                  ? "Driver is on the move"
                  : liveLocation.data.routeExecutionStatus === "completed"
                    ? "Route completed"
                    : "Route not started yet"
              }
            >
              <View className="mb-3 flex-row items-center gap-3">
                <LivePulseDot
                  active={
                    liveLocation.data.routeExecutionStatus === "in_progress" &&
                    liveLocation.data.liveTrackingEnabled
                  }
                  color={
                    liveLocation.data.routeExecutionStatus === "in_progress"
                      ? "#16a34a"
                      : liveLocation.data.routeExecutionStatus === "completed"
                        ? "#0ea5e9"
                        : "#94a3b8"
                  }
                  size={11}
                />
                <ExecutionStatusBadge status={liveLocation.data.routeExecutionStatus} />
              </View>

              <DetailLine
                label="Started"
                value={formatClockTime(liveLocation.data.startedAt ?? schedule.createdAt)}
              />
              <DetailLine
                label="Completed"
                value={formatClockTime(liveLocation.data.completedAt)}
              />
              {liveLocation.data.latestDriverLocation?.updatedAt ? (
                <DetailLine
                  label="Last ping"
                  value={formatRelativeTime(liveLocation.data.latestDriverLocation.updatedAt)}
                />
              ) : null}
            </ScheduleSectionCard>

            <View className="h-4" />

            <LocationCard
              title="Latest driver location"
              point={liveLocation.data.latestDriverLocation}
              icon="locate-outline"
              iconColor="#059669"
              iconBg="bg-emerald-50"
            />

            <View className="h-4" />

            <LocationCard
              title="Route start location"
              point={liveLocation.data.routeStartLocation}
              icon="flag-outline"
              iconColor="#7c3aed"
              iconBg="bg-violet-50"
            />

            <View className="h-4" />
          </>
        ) : null}

        {schedule.notes ? (
          <>
            <ScheduleSectionCard title="Notes" icon="document-text-outline">
              <Text className={typography.body}>{schedule.notes}</Text>
            </ScheduleSectionCard>
            <View className="h-4" />
          </>
        ) : null}

        {(schedule.createdAt || schedule.updatedAt) && (
          <ScheduleSectionCard title="Timestamps" icon="time-outline">
            {schedule.createdAt ? <DetailLine label="Created" value={schedule.createdAt} /> : null}
            {schedule.updatedAt ? <DetailLine label="Updated" value={schedule.updatedAt} /> : null}
          </ScheduleSectionCard>
        )}

        <View className="mt-6 gap-3">
          <AppButton variant="brand" onPress={() => navigation.navigate("EditSchedule", { scheduleId })}>
            Edit schedule
          </AppButton>
          {canCancel ? (
            <Pressable
              onPress={handleCancel}
              className="items-center rounded-2xl border border-red-200 bg-red-50 py-4"
            >
              {cancelSchedule.isPending ? (
                <ActivityIndicator color="#dc2626" />
              ) : (
                <Text className="text-base font-bold text-red-600">Cancel schedule</Text>
              )}
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </AppScreen>
  );
}

function DetailLine({ label, value }: { label: string; value?: string }) {
  return (
    <View className="mt-3 border-t border-slate-100 pt-3 first:mt-0 first:border-t-0 first:pt-0">
      <Text className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</Text>
      <Text className="mt-1 text-base font-semibold text-slate-900">{value ?? "—"}</Text>
    </View>
  );
}
