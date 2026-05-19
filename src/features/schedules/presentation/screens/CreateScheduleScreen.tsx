import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { VehicleTypeBadge } from "@/features/routes/presentation/components/VehicleTypeBadge";
import { useCreateScheduleMutation } from "@/features/schedules/application/mutations/useCreateScheduleMutation";
import { useCreateWarehouseMutation } from "@/features/schedules/application/mutations/useCreateWarehouseMutation";
import { useAvailableDriversQuery } from "@/features/schedules/application/queries/useAvailableDriversQuery";
import { useTeamLeadDriversQuery } from "@/features/schedules/application/queries/useTeamLeadDriversQuery";
import { useTeamLeadsQuery } from "@/features/schedules/application/queries/useTeamLeadsQuery";
import { useWarehousesQuery } from "@/features/schedules/application/queries/useWarehousesQuery";
import { buildUpcomingDates, getInitials } from "@/features/schedules/domain/models/schedule.model";
import type { CreateSchedulePayload } from "@/features/schedules/domain/types/schedule.types";
import { DriverSelectionSection } from "@/features/schedules/presentation/components/DriverSelectionSection";
import { ScheduleSectionCard } from "@/features/schedules/presentation/components/ScheduleSectionCard";
import { ScheduleStepIndicator } from "@/features/schedules/presentation/components/ScheduleStepIndicator";
import { SelectionSheet } from "@/features/schedules/presentation/components/SelectionSheet";
import {
  initialCreateScheduleDraft,
  type CreateScheduleDraft,
} from "@/features/schedules/presentation/types/createSchedule.types";
import type { SchedulesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { AppButton } from "@/shared/ui/AppButton";
import { AppTextInput } from "@/shared/ui/AppTextInput";
import { getApiErrorMessage } from "@/core/utils/apiError";
import { typography } from "@/shared/theme/typography";

type Props = NativeStackScreenProps<SchedulesStackParamList, "CreateSchedule">;

const STEP_LABELS = ["Warehouse", "Date", "Route", "Team lead", "Driver", "Review"];

export function CreateScheduleScreen({ navigation }: Props) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<CreateScheduleDraft>(initialCreateScheduleDraft);
  const [warehouseSheetOpen, setWarehouseSheetOpen] = useState(false);
  const [routeSheetOpen, setRouteSheetOpen] = useState(false);
  const [teamLeadSheetOpen, setTeamLeadSheetOpen] = useState(false);

  const warehouses = useWarehousesQuery();
  const teamLeads = useTeamLeadsQuery();
  const routes = useQuery({
    queryKey: ["routes", "schedule-picker"],
    queryFn: () => routeService.getRoutes({ page: 1, limit: 100 }),
  });
  const availableDriversParams =
    draft.routeId && draft.scheduleDate && draft.teamLeadId
      ? {
          routeId: draft.routeId,
          scheduleDate: draft.scheduleDate,
          teamLeadId: draft.teamLeadId,
        }
      : null;

  const availableDrivers = useAvailableDriversQuery(availableDriversParams, step >= 4);
  const teamLeadDrivers = useTeamLeadDriversQuery(draft.teamLeadId, step >= 4);

  const driversLoading = availableDrivers.isLoading || teamLeadDrivers.isLoading;
  const driversError = availableDrivers.isError || teamLeadDrivers.isError;

  useEffect(() => {
    if (step === 4 && availableDriversParams) {
      void availableDrivers.refetch();
      void teamLeadDrivers.refetch();
    }
  }, [step, availableDriversParams?.routeId, availableDriversParams?.scheduleDate, availableDriversParams?.teamLeadId]);

  const createWarehouse = useCreateWarehouseMutation();
  const createSchedule = useCreateScheduleMutation();

  const warehouseItems = useMemo(
    () =>
      (warehouses.data ?? []).map((w) => ({
        id: w.id,
        title: w.warehouseName,
        subtitle: `${w.city}, ${w.state}`,
      })),
    [warehouses.data]
  );

  const routeItems = useMemo(
    () =>
      (routes.data?.routes ?? []).map((r) => ({
        id: r.id,
        title: r.routeNumber,
        subtitle: r.routeName,
        meta: `${r.departureTime} → ${r.arrivalTime}`,
      })),
    [routes.data?.routes]
  );

  const teamLeadItems = useMemo(
    () =>
      (teamLeads.data ?? []).map((t) => ({
        id: t.id,
        title: t.name,
        subtitle: t.email,
      })),
    [teamLeads.data]
  );

  const dateOptions = useMemo(() => buildUpcomingDates(21), []);

  const updateDraft = (patch: Partial<CreateScheduleDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const canGoNext = () => {
    switch (step) {
      case 0:
        return draft.useNewWarehouse
          ? Boolean(
              draft.manualWarehouse?.warehouseName &&
                draft.manualWarehouse.city &&
                draft.manualWarehouse.state
            )
          : Boolean(draft.warehouseId);
      case 1:
        return Boolean(draft.scheduleDate);
      case 2:
        return Boolean(draft.routeId);
      case 3:
        return Boolean(draft.teamLeadId);
      case 4:
        return Boolean(draft.driverId);
      default:
        return true;
    }
  };

  const buildPayload = (): CreateSchedulePayload | null => {
    if (!draft.scheduleDate || !draft.routeId || !draft.teamLeadId || !draft.driverId) return null;

    const base: CreateSchedulePayload = {
      scheduleDate: draft.scheduleDate,
      routeId: draft.routeId,
      teamLeadId: draft.teamLeadId,
      driverId: draft.driverId,
      notes: draft.notes.trim() || undefined,
    };

    if (draft.useNewWarehouse && draft.manualWarehouse) {
      return { ...base, warehouse: draft.manualWarehouse };
    }
    if (draft.warehouseId) {
      return { ...base, warehouseId: draft.warehouseId };
    }
    return null;
  };

  const handleSaveWarehouse = () => {
    if (!draft.manualWarehouse) return;
    createWarehouse.mutate(draft.manualWarehouse, {
      onSuccess: (warehouse) => {
        updateDraft({
          warehouseId: warehouse.id,
          warehouse,
          useNewWarehouse: false,
        });
        Alert.alert("Warehouse saved", `${warehouse.warehouseName} is ready to use.`);
      },
      onError: (error) => Alert.alert("Could not save warehouse", getApiErrorMessage(error)),
    });
  };

  const handleSubmit = () => {
    const payload = buildPayload();
    if (!payload) {
      Alert.alert("Incomplete schedule", "Please complete all required steps.");
      return;
    }
    console.log("Submitting schedule with payload:", payload);

    createSchedule.mutate(payload, {
      onSuccess: () => {
        Alert.alert("Schedule created", "Your schedule was created successfully.");
        navigation.navigate("ScheduleList");
      },
      onError: (error) => {
        console.error("Error creating schedule:", error);
        const message = getApiErrorMessage(error);
        Alert.alert("Could not create schedule", message);
        if (availableDriversParams) {
          void availableDrivers.refetch();
          void teamLeadDrivers.refetch();
        }
        setStep(4);
      },
    });
  };

  const renderWarehouseStep = () => (
    <ScheduleSectionCard
      title="Warehouse Information"
      subtitle="Select an existing warehouse or create a new one"
      icon="business-outline"
    >
      <View className="mb-4 flex-row items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
        <Text className="text-base font-semibold text-slate-800">Create new warehouse</Text>
        <Switch
          value={draft.useNewWarehouse}
          onValueChange={(value) =>
            updateDraft({
              useNewWarehouse: value,
              warehouseId: value ? undefined : draft.warehouseId,
            })
          }
        />
      </View>

      {draft.useNewWarehouse ? (
        <View className="gap-1">
          <AppTextInput
            label="Warehouse name"
            value={draft.manualWarehouse?.warehouseName ?? ""}
            onChangeText={(warehouseName) =>
              updateDraft({
                manualWarehouse: {
                  warehouseName,
                  city: draft.manualWarehouse?.city ?? "",
                  state: draft.manualWarehouse?.state ?? "",
                },
              })
            }
          />
          <AppTextInput
            label="City"
            value={draft.manualWarehouse?.city ?? ""}
            onChangeText={(city) =>
              updateDraft({
                manualWarehouse: {
                  warehouseName: draft.manualWarehouse?.warehouseName ?? "",
                  city,
                  state: draft.manualWarehouse?.state ?? "",
                },
              })
            }
          />
          <AppTextInput
            label="State"
            value={draft.manualWarehouse?.state ?? ""}
            onChangeText={(state) =>
              updateDraft({
                manualWarehouse: {
                  warehouseName: draft.manualWarehouse?.warehouseName ?? "",
                  city: draft.manualWarehouse?.city ?? "",
                  state,
                },
              })
            }
          />
          <View className="mt-3">
            <AppButton
              variant="secondary"
              onPress={handleSaveWarehouse}
              loading={createWarehouse.isPending}
            >
              Save warehouse
            </AppButton>
          </View>
          <Text className={`mt-2 ${typography.caption}`}>
            You can also continue without saving — the warehouse will be sent with the schedule.
          </Text>
        </View>
      ) : (
        <Pressable
          onPress={() => setWarehouseSheetOpen(true)}
          className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
        >
          <View className="flex-1 pr-3">
            <Text className="text-base font-bold text-slate-900">
              {draft.warehouse?.warehouseName ?? "Select warehouse"}
            </Text>
            {draft.warehouse ? (
              <Text className={`mt-1 ${typography.caption}`}>
                {draft.warehouse.city}, {draft.warehouse.state}
              </Text>
            ) : (
              <Text className={`mt-1 ${typography.caption}`}>Tap to choose from list</Text>
            )}
          </View>
          <Ionicons name="chevron-down" size={22} color="#64748b" />
        </Pressable>
      )}
    </ScheduleSectionCard>
  );

  const renderDateStep = () => (
    <ScheduleSectionCard title="Schedule Date" subtitle="Choose the delivery date" icon="calendar-outline">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        <View className="flex-row gap-2">
          {dateOptions.map((option) => {
            const selected = draft.scheduleDate === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => updateDraft({ scheduleDate: option.value })}
                className={`rounded-2xl px-4 py-3 ${
                  selected ? "bg-blue-600" : "border border-slate-200 bg-slate-50"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${selected ? "text-white" : "text-slate-700"}`}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      {draft.scheduleDate ? (
        <View className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4">
          <Text className="text-sm font-medium text-blue-800">Selected date</Text>
          <Text className="mt-1 text-lg font-bold text-blue-900">{draft.scheduleDate}</Text>
        </View>
      ) : null}
    </ScheduleSectionCard>
  );

  const renderRouteStep = () => (
    <ScheduleSectionCard title="Select Route" subtitle="Choose a route for this schedule" icon="map-outline">
      <Pressable
        onPress={() => setRouteSheetOpen(true)}
        className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
      >
        <View className="flex-1">
          <Text className="text-base font-bold text-slate-900">
            {draft.route?.routeNumber ?? "Select route"}
          </Text>
          {draft.route ? (
            <Text className={`mt-1 ${typography.caption}`}>{draft.route.routeName}</Text>
          ) : null}
        </View>
        <Ionicons name="chevron-down" size={22} color="#64748b" />
      </Pressable>

      {draft.route ? (
        <View className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
          <Text className="text-sm font-bold uppercase tracking-wider text-blue-800">
            Route details
          </Text>
          <View className="mt-3 flex-row items-center justify-between">
            <Text className="text-lg font-extrabold text-slate-900">{draft.route.routeNumber}</Text>
            <VehicleTypeBadge vehicleType={draft.route.vehicleType} />
          </View>
          <Text className={`mt-2 ${typography.subtitle}`}>{draft.route.routeName}</Text>
          <Text className={`mt-3 ${typography.caption}`}>
            {draft.route.departureTime} → {draft.route.arrivalTime}
          </Text>
        </View>
      ) : null}
    </ScheduleSectionCard>
  );

  const renderTeamLeadStep = () => (
    <ScheduleSectionCard title="Select Team Lead" subtitle="Assign a team lead" icon="people-outline">
      <Pressable
        onPress={() => setTeamLeadSheetOpen(true)}
        className="flex-row items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
      >
        <View className="h-12 w-12 items-center justify-center rounded-full bg-violet-100">
          <Text className="text-base font-bold text-violet-700">
            {draft.teamLead ? getInitials(draft.teamLead.name) : "?"}
          </Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold text-slate-900">
            {draft.teamLead?.name ?? "Select team lead"}
          </Text>
          {draft.teamLead?.email ? (
            <Text className={`mt-0.5 ${typography.caption}`}>{draft.teamLead.email}</Text>
          ) : null}
        </View>
        <Ionicons name="chevron-down" size={22} color="#64748b" />
      </Pressable>
    </ScheduleSectionCard>
  );

  const renderDriverStep = () => (
    <ScheduleSectionCard
      title="Select Driver"
      subtitle="Drivers must be ACTIVE and assigned to the selected team lead"
      icon="car-outline"
    >
      <DriverSelectionSection
        availableDrivers={availableDrivers.data ?? []}
        assignedDrivers={teamLeadDrivers.data ?? []}
        loading={driversLoading}
        error={driversError}
        teamLeadName={draft.teamLead?.name}
        selectedDriverId={draft.driverId}
        onSelect={(driver) => updateDraft({ driverId: driver.id, driver })}
      />
    </ScheduleSectionCard>
  );

  const renderReviewStep = () => (
    <View className="gap-4">
      <ScheduleSectionCard title="Review & Notes" subtitle="Confirm details before creating" icon="checkmark-circle-outline">
        <AppTextInput
          label="Notes (optional)"
          value={draft.notes}
          onChangeText={(notes) => updateDraft({ notes })}
          multiline
          numberOfLines={4}
          className="min-h-[100px]"
          textAlignVertical="top"
        />
      </ScheduleSectionCard>

      <View className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60">
        <Text className={typography.cardTitle}>Summary</Text>
        <SummaryRow label="Warehouse" value={draft.warehouse?.warehouseName ?? draft.manualWarehouse?.warehouseName} />
        <SummaryRow label="Date" value={draft.scheduleDate} />
        <SummaryRow label="Route" value={draft.route ? `${draft.route.routeNumber} · ${draft.route.routeName}` : undefined} />
        <SummaryRow label="Team lead" value={draft.teamLead?.name} />
        <SummaryRow label="Driver" value={draft.driver?.name} />
      </View>
    </View>
  );

  const stepContent = [
    renderWarehouseStep,
    renderDateStep,
    renderRouteStep,
    renderTeamLeadStep,
    renderDriverStep,
    renderReviewStep,
  ][step]();

  return (
    <AppScreen>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <ScheduleStepIndicator currentStep={step} totalSteps={STEP_LABELS.length} labels={STEP_LABELS} />
        {stepContent}

        <View className="mt-6 flex-row gap-3">
          {step > 0 ? (
            <View className="flex-1">
              <AppButton variant="secondary" onPress={() => setStep((s) => s - 1)}>
                Back
              </AppButton>
            </View>
          ) : null}
          <View className="flex-1">
            {step < STEP_LABELS.length - 1 ? (
              <AppButton
                variant="brand"
                disabled={!canGoNext()}
                onPress={() => {
                  if (step === 3) updateDraft({ driverId: undefined, driver: undefined });
                  setStep((s) => s + 1);
                }}
              >
                Continue
              </AppButton>
            ) : (
              <AppButton variant="brand" loading={createSchedule.isPending} onPress={handleSubmit}>
                Create schedule
              </AppButton>
            )}
          </View>
        </View>
      </ScrollView>

      <SelectionSheet
        visible={warehouseSheetOpen}
        title="Select warehouse"
        items={warehouseItems}
        selectedId={draft.warehouseId}
        loading={warehouses.isLoading}
        onClose={() => setWarehouseSheetOpen(false)}
        onSelect={(id) => {
          const warehouse = warehouses.data?.find((w) => w.id === id);
          updateDraft({ warehouseId: id, warehouse });
        }}
      />

      <SelectionSheet
        visible={routeSheetOpen}
        title="Select route"
        items={routeItems}
        selectedId={draft.routeId}
        loading={routes.isLoading}
        onClose={() => setRouteSheetOpen(false)}
        onSelect={(id) => {
          const route = routes.data?.routes.find((r) => r.id === id);
          if (!route) return;
          updateDraft({
            routeId: id,
            route: {
              id: route.id,
              routeNumber: route.routeNumber,
              routeName: route.routeName,
              vehicleType: route.vehicleType,
              arrivalTime: route.arrivalTime,
              departureTime: route.departureTime,
            },
            driverId: undefined,
            driver: undefined,
          });
        }}
      />

      <SelectionSheet
        visible={teamLeadSheetOpen}
        title="Select team lead"
        items={teamLeadItems}
        selectedId={draft.teamLeadId}
        loading={teamLeads.isLoading}
        onClose={() => setTeamLeadSheetOpen(false)}
        onSelect={(id) => {
          const teamLead = teamLeads.data?.find((t) => t.id === id);
          updateDraft({
            teamLeadId: id,
            teamLead,
            driverId: undefined,
            driver: undefined,
          });
        }}
      />
    </AppScreen>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <View className="mt-3 border-t border-slate-100 pt-3">
      <Text className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</Text>
      <Text className="mt-1 text-base font-semibold text-slate-900">{value ?? "—"}</Text>
    </View>
  );
}
