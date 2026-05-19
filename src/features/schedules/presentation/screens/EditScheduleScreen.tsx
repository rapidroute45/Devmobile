import { useEffect, useMemo, useState } from "react";
import { Alert, ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { useUpdateScheduleMutation } from "@/features/schedules/application/mutations/useUpdateScheduleMutation";
import { useScheduleDetailQuery } from "@/features/schedules/application/queries/useScheduleDetailQuery";
import { useTeamLeadsQuery } from "@/features/schedules/application/queries/useTeamLeadsQuery";
import { useWarehousesQuery } from "@/features/schedules/application/queries/useWarehousesQuery";
import { useAvailableDriversQuery } from "@/features/schedules/application/queries/useAvailableDriversQuery";
import { buildUpcomingDates } from "@/features/schedules/domain/models/schedule.model";
import type { ScheduleStatus, UpdateSchedulePayload } from "@/features/schedules/domain/types/schedule.types";
import { ScheduleSectionCard } from "@/features/schedules/presentation/components/ScheduleSectionCard";
import { SelectionSheet } from "@/features/schedules/presentation/components/SelectionSheet";
import type { SchedulesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { AppButton } from "@/shared/ui/AppButton";
import { AppTextInput } from "@/shared/ui/AppTextInput";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";

type Props = NativeStackScreenProps<SchedulesStackParamList, "EditSchedule">;

const STATUS_OPTIONS: ScheduleStatus[] = [
  "scheduled",
  "pending",
  "in_progress",
  "completed",
  "cancelled",
];

export function EditScheduleScreen({ navigation, route }: Props) {
  const { scheduleId } = route.params;
  const detail = useScheduleDetailQuery(scheduleId);
  const updateSchedule = useUpdateScheduleMutation(scheduleId);

  const warehouses = useWarehousesQuery();
  const teamLeads = useTeamLeadsQuery();
  const routes = useQuery({
    queryKey: ["routes", "edit-schedule"],
    queryFn: () => routeService.getRoutes({ page: 1, limit: 100 }),
  });

  const [warehouseId, setWarehouseId] = useState<string>();
  const [scheduleDate, setScheduleDate] = useState<string>();
  const [routeId, setRouteId] = useState<string>();
  const [teamLeadId, setTeamLeadId] = useState<string>();
  const [driverId, setDriverId] = useState<string>();
  const [status, setStatus] = useState<ScheduleStatus>("scheduled");
  const [notes, setNotes] = useState("");
  const [sheet, setSheet] = useState<"warehouse" | "route" | "teamLead" | null>(null);

  useEffect(() => {
    if (!detail.data) return;
    const s = detail.data;
    setWarehouseId(s.warehouseId ?? s.warehouse?.id);
    setScheduleDate(s.scheduleDate);
    setRouteId(s.routeId);
    setTeamLeadId(s.teamLeadId);
    setDriverId(s.driverId);
    setStatus(s.status);
    setNotes(s.notes ?? "");
  }, [detail.data]);

  const availableDrivers = useAvailableDriversQuery(
    routeId && scheduleDate && teamLeadId
      ? { routeId, scheduleDate, teamLeadId }
      : null
  );

  const dateOptions = useMemo(() => buildUpcomingDates(21), []);

  const handleSave = () => {
    if (!scheduleDate || !routeId || !teamLeadId || !driverId) {
      Alert.alert("Missing fields", "Please complete all required fields.");
      return;
    }

    const payload: UpdateSchedulePayload = {
      scheduleDate,
      routeId,
      teamLeadId,
      driverId,
      status,
      notes: notes.trim() || undefined,
      ...(warehouseId ? { warehouseId } : {}),
    };

    updateSchedule.mutate(payload, {
      onSuccess: () => {
        Alert.alert("Schedule updated", "Changes were saved successfully.", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      },
      onError: (error) => Alert.alert("Could not update schedule", getApiErrorMessage(error)),
    });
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
        <EmptyState title="Schedule not found" />
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <ScheduleSectionCard title="Warehouse" icon="business-outline">
          <Pressable
            onPress={() => setSheet("warehouse")}
            className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
          >
            <Text className="text-base font-bold text-slate-900">
              {warehouses.data?.find((w) => w.id === warehouseId)?.warehouseName ?? "Select warehouse"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#64748b" />
          </Pressable>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Schedule date" icon="calendar-outline">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2">
              {dateOptions.map((opt) => (
                <Pressable
                  key={opt.value}
                  onPress={() => setScheduleDate(opt.value)}
                  className={`rounded-2xl px-3 py-2 ${
                    scheduleDate === opt.value ? "bg-blue-600" : "bg-slate-100"
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      scheduleDate === opt.value ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Route" icon="map-outline">
          <Pressable
            onPress={() => setSheet("route")}
            className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
          >
            <Text className="text-base font-bold text-slate-900">
              {routes.data?.routes.find((r) => r.id === routeId)?.routeNumber ?? "Select route"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#64748b" />
          </Pressable>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Team lead" icon="people-outline">
          <Pressable
            onPress={() => setSheet("teamLead")}
            className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
          >
            <Text className="text-base font-bold text-slate-900">
              {teamLeads.data?.find((t) => t.id === teamLeadId)?.name ?? "Select team lead"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#64748b" />
          </Pressable>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Driver" icon="car-outline">
          <View className="gap-2">
            {(availableDrivers.data ?? []).map((driver) => (
              <Pressable
                key={driver.id}
                onPress={() => setDriverId(driver.id)}
                className={`rounded-2xl border px-4 py-3 ${
                  driverId === driver.id ? "border-blue-500 bg-blue-50" : "border-slate-200"
                }`}
              >
                <Text className="font-bold text-slate-900">{driver.name}</Text>
                <Text className={typography.caption}>{driver.email}</Text>
              </Pressable>
            ))}
          </View>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Status" icon="flag-outline">
          <View className="flex-row flex-wrap gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <Pressable
                key={opt}
                onPress={() => setStatus(opt)}
                className={`rounded-full px-4 py-2 ${
                  status === opt ? "bg-blue-600" : "bg-slate-100"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    status === opt ? "text-white" : "text-slate-700"
                  }`}
                >
                  {opt.replace("_", " ")}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScheduleSectionCard>

        <View className="h-4" />

        <ScheduleSectionCard title="Notes" icon="document-text-outline">
          <AppTextInput label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={4} />
        </ScheduleSectionCard>

        <View className="mt-6">
          <AppButton variant="brand" loading={updateSchedule.isPending} onPress={handleSave}>
            Save changes
          </AppButton>
        </View>
      </ScrollView>

      <SelectionSheet
        visible={sheet === "warehouse"}
        title="Select warehouse"
        items={(warehouses.data ?? []).map((w) => ({
          id: w.id,
          title: w.warehouseName,
          subtitle: `${w.city}, ${w.state}`,
        }))}
        selectedId={warehouseId}
        onClose={() => setSheet(null)}
        onSelect={setWarehouseId}
      />
      <SelectionSheet
        visible={sheet === "route"}
        title="Select route"
        items={(routes.data?.routes ?? []).map((r) => ({
          id: r.id,
          title: r.routeNumber,
          subtitle: r.routeName,
        }))}
        selectedId={routeId}
        onClose={() => setSheet(null)}
        onSelect={(id) => {
          setRouteId(id);
          setDriverId(undefined);
        }}
      />
      <SelectionSheet
        visible={sheet === "teamLead"}
        title="Select team lead"
        items={(teamLeads.data ?? []).map((t) => ({
          id: t.id,
          title: t.name,
          subtitle: t.email,
        }))}
        selectedId={teamLeadId}
        onClose={() => setSheet(null)}
        onSelect={(id) => {
          setTeamLeadId(id);
          setDriverId(undefined);
        }}
      />
    </AppScreen>
  );
}
