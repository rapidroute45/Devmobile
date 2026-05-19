import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  AppState,
  type AppStateStatus,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQueryClient } from "@tanstack/react-query";
import type { DriverSchedulesStackScreenProps } from "@/app/navigation/types";
import { driverScheduleQueryKeys } from "@/features/driverSchedules/application/queries/queryKeys";
import { useDriverScheduleDetailQuery } from "@/features/driverSchedules/application/queries/useDriverScheduleDetailQuery";
import { useCompleteRouteMutation } from "@/features/driverSchedules/application/mutations/useCompleteRouteMutation";
import { useUpdateLiveLocationMutation } from "@/features/driverSchedules/application/mutations/useUpdateLiveLocationMutation";
import {
  formatClockTime,
  formatRelativeTime,
  formatScheduleDate,
  ROUTE_LOCATION_INTERVAL_MS,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import type {
  DriverSchedule,
  GeoPointWithTimestamp,
} from "@/features/driverSchedules/domain/types/driverSchedule.types";
import { ConfirmActionModal } from "@/features/driverSchedules/presentation/components/ConfirmActionModal";
import { DriverResponseBadge } from "@/features/driverSchedules/presentation/components/DriverResponseBadge";
import { ExecutionStatusBadge } from "@/features/driverSchedules/presentation/components/ExecutionStatusBadge";
import { LivePulseDot } from "@/features/driverSchedules/presentation/components/LivePulseDot";
import { LocationCard } from "@/features/driverSchedules/presentation/components/LocationCard";
import {
  ensureForegroundLocationPermission,
  getCurrentLocation,
  type GpsPoint,
} from "@/core/location/locationService";
import { useScheduleSocket } from "@/core/realtime/useScheduleSocket";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { typography } from "@/shared/theme/typography";
import { getApiErrorMessage } from "@/core/utils/apiError";

type Props = DriverSchedulesStackScreenProps<"ActiveRouteTracking">;

type TrackingState = "idle" | "active" | "paused" | "stopped";

export function ActiveRouteTrackingScreen({ navigation, route }: Props) {
  const { scheduleId } = route.params;
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const detail = useDriverScheduleDetailQuery(scheduleId);
  const updateLocation = useUpdateLiveLocationMutation();
  const completeRoute = useCompleteRouteMutation();

  const [trackingState, setTrackingState] = useState<TrackingState>("idle");
  const [latestPoint, setLatestPoint] = useState<GeoPointWithTimestamp | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);
  const [confirmComplete, setConfirmComplete] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inFlightRef = useRef(false);
  const detailRef = useRef<DriverSchedule | undefined>(undefined);
  detailRef.current = detail.data;

  const refetchDetail = useCallback(() => {
    void detail.refetch();
  }, [detail]);

  useScheduleSocket(scheduleId, {
    onLocationUpdated: refetchDetail,
    onRouteCompleted: refetchDetail,
    onRouteStarted: refetchDetail,
  });

  useEffect(() => {
    if (detail.data?.latestDriverLocation) {
      setLatestPoint(detail.data.latestDriverLocation);
    }
  }, [detail.data?.latestDriverLocation]);

  const stopTracking = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTrackingState((prev) => (prev === "stopped" ? prev : "paused"));
  }, []);

  const pushLocation = useCallback(
    async (reason: "tick" | "initial" | "manual") => {
      if (inFlightRef.current) return;
      const current = detailRef.current;
      if (!current || current.routeExecutionStatus !== "in_progress") {
        stopTracking();
        return;
      }

      inFlightRef.current = true;
      try {
        let point: GpsPoint;
        try {
          point = await getCurrentLocation();
        } catch (error) {
          const message = error instanceof Error ? error.message : "Could not read GPS";
          setLastError(message);
          if (reason === "initial") {
            stopTracking();
          }
          return;
        }

        await updateLocation.mutateAsync({
          scheduleId,
          payload: { latitude: point.latitude, longitude: point.longitude },
        });

        const now = new Date().toISOString();
        setLatestPoint({
          latitude: point.latitude,
          longitude: point.longitude,
          address: null,
          updatedAt: now,
        });
        setLastSyncedAt(now);
        setLastError(null);
      } catch (error) {
        setLastError(getApiErrorMessage(error, "Could not sync location"));
      } finally {
        inFlightRef.current = false;
      }
    },
    [scheduleId, stopTracking, updateLocation]
  );

  const beginTracking = useCallback(async () => {
    const current = detailRef.current;
    if (!current || current.routeExecutionStatus !== "in_progress") return;

    const granted = await ensureForegroundLocationPermission();
    if (!granted) {
      setLastError("Location permission denied. Enable it in Settings to keep tracking.");
      setTrackingState("paused");
      return;
    }

    setTrackingState("active");
    void pushLocation("initial");

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      void pushLocation("tick");
    }, ROUTE_LOCATION_INTERVAL_MS);
  }, [pushLocation]);

  useEffect(() => {
    if (!detail.data) return;
    if (detail.data.routeExecutionStatus === "in_progress" && trackingState === "idle") {
      void beginTracking();
    }
    if (detail.data.routeExecutionStatus === "completed") {
      stopTracking();
      setTrackingState("stopped");
    }
  }, [detail.data, trackingState, beginTracking, stopTracking]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (next: AppStateStatus) => {
      if (next === "active") {
        if (
          detailRef.current?.routeExecutionStatus === "in_progress" &&
          intervalRef.current === null &&
          trackingState !== "stopped"
        ) {
          void beginTracking();
        }
      } else if (next === "background" || next === "inactive") {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    });
    return () => subscription.remove();
  }, [beginTracking, trackingState]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  const handleComplete = () => {
    completeRoute.mutate(scheduleId, {
      onSuccess: () => {
        stopTracking();
        setTrackingState("stopped");
        setConfirmComplete(false);
        void queryClient.invalidateQueries({ queryKey: driverScheduleQueryKeys.lists() });
        Alert.alert("Route completed", "Great work — the route has been marked complete.", [
          {
            text: "Done",
            onPress: () => navigation.navigate("DriverScheduleList"),
          },
        ]);
      },
      onError: (error) => {
        setConfirmComplete(false);
        Alert.alert("Could not complete route", getApiErrorMessage(error));
      },
    });
  };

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
          <EmptyState title="Route unavailable" description="Could not load the route to track." />
        </View>
      </AppScreen>
    );
  }

  const schedule = detail.data;
  const isCompleted = schedule.routeExecutionStatus === "completed";
  const isActive = schedule.routeExecutionStatus === "in_progress";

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
        <Text className={typography.headerTitle}>Active route</Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}>
        <View
          className="overflow-hidden rounded-[24px] border border-slate-100 p-5"
          style={{ backgroundColor: isActive ? "#0f172a" : "#1e293b" }}
        >
          <View className="flex-row items-center gap-3">
            <LivePulseDot
              active={isActive && trackingState === "active"}
              color={isActive ? "#22c55e" : "#f59e0b"}
              size={12}
            />
            <Text className="text-sm font-bold uppercase tracking-wider text-white/80">
              {isCompleted
                ? "Completed"
                : isActive
                  ? trackingState === "active"
                    ? "Tracking live"
                    : "Tracking paused"
                  : "Not started"}
            </Text>
          </View>

          <Text className="mt-4 text-3xl font-extrabold text-white">{schedule.route.routeNumber}</Text>
          <Text className="mt-1 text-base font-semibold text-white/80">{schedule.route.routeName}</Text>

          <View className="mt-5 flex-row items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3">
            <View>
              <Text className="text-xs font-semibold uppercase tracking-wider text-white/60">Started</Text>
              <Text className="mt-1 text-base font-bold text-white">
                {formatClockTime(schedule.startedAt)}
              </Text>
            </View>
            <View>
              <Text className="text-xs font-semibold uppercase tracking-wider text-white/60">Completed</Text>
              <Text className="mt-1 text-base font-bold text-white">
                {formatClockTime(schedule.completedAt)}
              </Text>
            </View>
            <View>
              <Text className="text-xs font-semibold uppercase tracking-wider text-white/60">Date</Text>
              <Text className="mt-1 text-base font-bold text-white">
                {formatScheduleDate(schedule.scheduleDate).split(",")[0]}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row gap-2">
          <DriverResponseBadge status={schedule.driverResponseStatus} />
          <ExecutionStatusBadge status={schedule.routeExecutionStatus} />
        </View>

        <View className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm shadow-slate-200/60">
          <View className="mb-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50">
                <Ionicons name="pulse-outline" size={22} color="#059669" />
              </View>
              <View>
                <Text className={typography.cardTitle}>Live tracking</Text>
                <Text className={`mt-0.5 ${typography.caption}`}>
                  Updates every {Math.round(ROUTE_LOCATION_INTERVAL_MS / 1000)} seconds
                </Text>
              </View>
            </View>
            <LivePulseDot active={isActive && trackingState === "active"} color="#059669" size={10} />
          </View>

          <View className="flex-row items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3">
            <Ionicons
              name={trackingState === "active" ? "navigate" : "pause-circle-outline"}
              size={18}
              color="#0f172a"
            />
            <Text className="flex-1 text-sm font-semibold text-slate-800">
              {trackingState === "active"
                ? "Sending updates to dispatch"
                : trackingState === "paused"
                  ? "Tracking paused — tap resume"
                  : isCompleted
                    ? "Tracking stopped — route completed"
                    : "Preparing tracking…"}
            </Text>
            {trackingState === "paused" && !isCompleted ? (
              <Pressable
                onPress={() => void beginTracking()}
                className="rounded-xl bg-blue-600 px-3 py-2"
              >
                <Text className="text-sm font-bold text-white">Resume</Text>
              </Pressable>
            ) : null}
          </View>

          {lastSyncedAt ? (
            <Text className={`mt-3 ${typography.caption}`}>
              Last synced {formatRelativeTime(lastSyncedAt)}
            </Text>
          ) : null}

          {lastError ? (
            <View className="mt-3 flex-row items-center gap-2 rounded-2xl border border-red-100 bg-red-50 px-4 py-3">
              <Ionicons name="alert-circle-outline" size={18} color="#dc2626" />
              <Text className="flex-1 text-sm font-semibold text-red-700">{lastError}</Text>
            </View>
          ) : null}
        </View>

        <LocationCard
          title="Current driver location"
          icon="locate-outline"
          iconColor="#059669"
          iconBg="bg-emerald-50"
          point={latestPoint ?? schedule.latestDriverLocation}
        />

        <LocationCard
          title="Route start location"
          icon="flag-outline"
          iconColor="#7c3aed"
          iconBg="bg-violet-50"
          point={schedule.routeStartLocation}
        />

        <View className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm shadow-slate-200/60">
          <View className="flex-row items-center gap-3">
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-blue-50">
              <Ionicons name="business-outline" size={22} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className={typography.cardTitle}>{schedule.warehouse.warehouseName}</Text>
              {schedule.warehouse.city ? (
                <Text className={`mt-0.5 ${typography.caption}`}>
                  {schedule.warehouse.city}
                  {schedule.warehouse.state ? `, ${schedule.warehouse.state}` : ""}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        {isCompleted ? (
          <View className="items-center rounded-2xl border border-emerald-200 bg-emerald-50 py-5">
            <View className="flex-row items-center gap-2">
              <Ionicons name="checkmark-done-circle-outline" size={26} color="#059669" />
              <Text className="text-lg font-extrabold text-emerald-700">Route completed</Text>
            </View>
            <Text className={`mt-1 ${typography.caption}`}>
              Completed at {formatClockTime(schedule.completedAt)}
            </Text>
          </View>
        ) : (
          <Pressable
            onPress={() => setConfirmComplete(true)}
            disabled={!isActive || completeRoute.isPending}
            className={`items-center rounded-2xl py-4 ${
              !isActive || completeRoute.isPending
                ? "bg-slate-300"
                : "bg-emerald-600 active:bg-emerald-700"
            }`}
          >
            {completeRoute.isPending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <View className="flex-row items-center gap-2">
                <Ionicons name="checkmark-circle-outline" size={22} color="#ffffff" />
                <Text className="text-base font-bold text-white">Complete Route</Text>
              </View>
            )}
          </Pressable>
        )}
      </ScrollView>

      <ConfirmActionModal
        visible={confirmComplete}
        title="Complete this route?"
        description="This stops live tracking and marks the route as completed. You can't undo this from the app."
        confirmLabel="Complete route"
        tone="success"
        loading={completeRoute.isPending}
        onConfirm={handleComplete}
        onClose={() => (completeRoute.isPending ? null : setConfirmComplete(false))}
      />
    </AppScreen>
  );
}
