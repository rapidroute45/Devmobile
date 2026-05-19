import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { DriverSchedulesStackScreenProps } from "@/app/navigation/types";
import { useDriverScheduleDetailQuery } from "@/features/driverSchedules/application/queries/useDriverScheduleDetailQuery";
import { useStartRouteMutation } from "@/features/driverSchedules/application/mutations/useStartRouteMutation";
import {
  formatScheduleDate,
} from "@/features/driverSchedules/domain/models/driverSchedule.model";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import {
  getCurrentLocationWithAddress,
  type GpsPointWithAddress,
} from "@/core/location/locationService";
import {
  pickImageFromCamera,
  pickImageFromLibrary,
  validatePickedImage,
  type PickedImage,
} from "@/core/upload/imagePickerService";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { typography } from "@/shared/theme/typography";
import { getApiErrorMessage } from "@/core/utils/apiError";

type Props = DriverSchedulesStackScreenProps<"StartRoute">;

export function StartRouteScreen({ navigation, route }: Props) {
  const { scheduleId } = route.params;
  const insets = useSafeAreaInsets();
  const detail = useDriverScheduleDetailQuery(scheduleId);
  const startRoute = useStartRouteMutation();

  const [image, setImage] = useState<PickedImage | null>(null);
  const [location, setLocation] = useState<GpsPointWithAddress | null>(null);
  const [capturingLocation, setCapturingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const captureLocation = async () => {
    setCapturingLocation(true);
    setLocationError(null);
    try {
      const point = await getCurrentLocationWithAddress();
      setLocation(point);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not get location";
      setLocationError(message);
    } finally {
      setCapturingLocation(false);
    }
  };

  const handlePick = async (mode: "camera" | "library") => {
    setPickerOpen(false);
    try {
      const picked = mode === "camera" ? await pickImageFromCamera() : await pickImageFromLibrary();
      if (!picked) return;
      const validationError = validatePickedImage(picked);
      if (validationError) {
        Alert.alert("Invalid image", validationError);
        return;
      }
      setImage(picked);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not pick image";
      Alert.alert("Image picker", message);
    }
  };

  const handleStart = () => {
    if (!location) {
      Alert.alert("Location required", "We need your current location to start the route.");
      return;
    }
    startRoute.mutate(
      {
        scheduleId,
        payload: {
          latitude: location.latitude,
          longitude: location.longitude,
          address: location.address,
          image: image
            ? {
                uri: image.uri,
                fileName: image.fileName,
                mimeType: image.mimeType,
              }
            : undefined,
        },
      },
      {
        onSuccess: () => {
          navigation.replace("ActiveRouteTracking", { scheduleId });
        },
        onError: (error) => {
          Alert.alert("Could not start route", getApiErrorMessage(error));
        },
      }
    );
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
          <EmptyState title="Schedule not found" description="You can't start this route right now." />
        </View>
      </AppScreen>
    );
  }

  const schedule = detail.data;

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
        <Text className={typography.headerTitle}>Start route</Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 18 }}>
        <View className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60">
          <Text className={typography.sectionEyebrow}>Pre-departure</Text>
          <Text className="mt-1 text-2xl font-extrabold text-slate-900">
            {schedule.route.routeNumber}
          </Text>
          <Text className={`mt-1 ${typography.subtitle}`}>{schedule.route.routeName}</Text>

          <View className="mt-4 flex-row items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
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
                <Text className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Depart
                </Text>
                <Text className="mt-1 text-base font-bold text-slate-900">
                  {schedule.route.departureTime ?? "—"}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#2563eb" />
              <View>
                <Text className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Arrive
                </Text>
                <Text className="mt-1 text-base font-bold text-slate-900">
                  {schedule.route.arrivalTime ?? "—"}
                </Text>
              </View>
            </View>
          ) : null}

          <View className="mt-4 flex-row items-start gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
            <Ionicons name="business-outline" size={18} color="#475569" />
            <View className="flex-1">
              <Text className="text-sm font-bold text-slate-900">
                {schedule.warehouse.warehouseName}
              </Text>
              {schedule.warehouse.city ? (
                <Text className={typography.caption}>
                  {schedule.warehouse.city}
                  {schedule.warehouse.state ? `, ${schedule.warehouse.state}` : ""}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        <View className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60">
          <View className="mb-4 flex-row items-center gap-3">
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50">
              <Ionicons name="location-outline" size={22} color="#059669" />
            </View>
            <View className="flex-1">
              <Text className={typography.cardTitle}>Current location</Text>
              <Text className={`mt-0.5 ${typography.caption}`}>
                Required before starting the route
              </Text>
            </View>
          </View>

          {capturingLocation ? (
            <View className="flex-row items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
              <ActivityIndicator color="#2563eb" />
              <Text className={typography.muted}>Getting your location…</Text>
            </View>
          ) : location ? (
            <View className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <View className="flex-row items-center gap-2">
                <Ionicons name="checkmark-circle" size={20} color="#059669" />
                <Text className="text-base font-bold text-emerald-800">Location captured</Text>
              </View>
              <Text className="mt-2 text-sm font-semibold text-slate-900">
                {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
              </Text>
              {location.address ? (
                <Text className={`mt-1 ${typography.caption}`}>{location.address}</Text>
              ) : null}
              <Pressable
                onPress={captureLocation}
                className="mt-3 flex-row items-center gap-2 self-start rounded-xl bg-white px-3 py-2"
              >
                <Ionicons name="refresh" size={16} color="#2563eb" />
                <Text className="text-sm font-bold text-blue-700">Re-capture</Text>
              </Pressable>
            </View>
          ) : (
            <View className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <View className="flex-row items-center gap-2">
                <Ionicons name="alert-circle-outline" size={20} color="#b45309" />
                <Text className="text-base font-bold text-amber-800">Location required</Text>
              </View>
              {locationError ? (
                <Text className={`mt-1 ${typography.caption}`}>{locationError}</Text>
              ) : (
                <Text className={`mt-1 ${typography.caption}`}>
                  Tap below to capture your current GPS position before starting.
                </Text>
              )}
              <Text className={`mt-2 ${typography.caption}`}>
                Simulator: set a mock location (iOS Features → Location, or Android Extended Controls → Location), then capture.
              </Text>
              <Pressable
                onPress={captureLocation}
                disabled={capturingLocation}
                className="mt-3 self-start rounded-xl bg-amber-600 px-4 py-2 active:bg-amber-700"
              >
                {capturingLocation ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text className="text-sm font-bold text-white">Capture location</Text>
                )}
              </Pressable>
            </View>
          )}
        </View>

        <View className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60">
          <View className="mb-4 flex-row items-center gap-3">
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-blue-50">
              <Ionicons name="image-outline" size={22} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className={typography.cardTitle}>Parking lot photo</Text>
              <Text className={`mt-0.5 ${typography.caption}`}>
                Optional · JPG / PNG / WEBP up to 5 MB
              </Text>
            </View>
          </View>

          {image ? (
            <View className="overflow-hidden rounded-2xl border border-slate-100">
              <Image
                source={{ uri: image.uri }}
                style={{ width: "100%", height: 200 }}
                resizeMode="cover"
              />
              <View className="flex-row gap-2 p-3">
                <Pressable
                  onPress={() => setPickerOpen(true)}
                  className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-slate-100 py-3 active:bg-slate-200"
                >
                  <Ionicons name="swap-horizontal-outline" size={18} color="#0f172a" />
                  <Text className="text-sm font-bold text-slate-900">Change</Text>
                </Pressable>
                <Pressable
                  onPress={() => setImage(null)}
                  className="flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-3 active:bg-red-100"
                >
                  <Ionicons name="trash-outline" size={18} color="#dc2626" />
                  <Text className="text-sm font-bold text-red-600">Remove</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <Pressable
              onPress={() => setPickerOpen(true)}
              className="items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-8"
            >
              <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
                <Ionicons name="camera-outline" size={26} color="#2563eb" />
              </View>
              <Text className="mt-3 text-base font-bold text-slate-900">Add a photo</Text>
              <Text className={`mt-1 ${typography.caption}`}>
                Tap to take a photo or pick from gallery
              </Text>
            </Pressable>
          )}
        </View>

        <Pressable
          onPress={handleStart}
          disabled={!location || startRoute.isPending}
          className={`items-center rounded-2xl py-4 ${
            !location || startRoute.isPending ? "bg-slate-300" : "bg-blue-600 active:bg-blue-700"
          }`}
        >
          {startRoute.isPending ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <View className="flex-row items-center gap-2">
              <Ionicons name="play-circle-outline" size={22} color="#ffffff" />
              <Text className="text-base font-bold text-white">Start route</Text>
            </View>
          )}
        </Pressable>
      </ScrollView>

      {pickerOpen ? (
        <Pressable
          className="absolute inset-0 items-center justify-end bg-black/40 px-5 pb-8"
          onPress={() => setPickerOpen(false)}
        >
          <Pressable
            onPress={(event) => event.stopPropagation()}
            className="w-full rounded-3xl bg-white p-2"
            style={{ paddingBottom: Math.max(insets.bottom, 12) }}
          >
            <PickerOption
              icon="camera-outline"
              label="Take photo with camera"
              onPress={() => handlePick("camera")}
            />
            <PickerOption
              icon="image-outline"
              label="Pick from gallery"
              onPress={() => handlePick("library")}
            />
            <Pressable
              onPress={() => setPickerOpen(false)}
              className="items-center rounded-2xl py-4 active:bg-slate-100"
            >
              <Text className="text-base font-bold text-slate-600">Cancel</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      ) : null}
    </AppScreen>
  );
}

function PickerOption({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 rounded-2xl px-4 py-4 active:bg-slate-100"
    >
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
        <Ionicons name={icon} size={22} color="#2563eb" />
      </View>
      <Text className="text-base font-bold text-slate-900">{label}</Text>
    </Pressable>
  );
}
