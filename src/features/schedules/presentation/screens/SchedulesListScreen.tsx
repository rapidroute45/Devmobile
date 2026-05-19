import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSchedulesQuery } from "@/features/schedules/application/queries/useSchedulesQuery";
import { useTeamLeadsQuery } from "@/features/schedules/application/queries/useTeamLeadsQuery";
import { useWarehousesQuery } from "@/features/schedules/application/queries/useWarehousesQuery";
import { buildUpcomingDates } from "@/features/schedules/domain/models/schedule.model";
import type { Schedule, ScheduleStatus } from "@/features/schedules/domain/types/schedule.types";
import { ScheduleListCard } from "@/features/schedules/presentation/components/ScheduleListCard";
import { SelectionSheet } from "@/features/schedules/presentation/components/SelectionSheet";
import type { SchedulesStackParamList } from "@/app/navigation/types";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { useQuery } from "@tanstack/react-query";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { typography } from "@/shared/theme/typography";

type Props = NativeStackScreenProps<SchedulesStackParamList, "ScheduleList">;

const STATUS_OPTIONS: { label: string; value?: ScheduleStatus }[] = [
  { label: "All" },
  { label: "Scheduled", value: "scheduled" },
  { label: "In progress", value: "in_progress" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export function SchedulesListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<ScheduleStatus | undefined>();
  const [scheduleDate, setScheduleDate] = useState<string | undefined>();
  const [warehouseId, setWarehouseId] = useState<string | undefined>();
  const [routeId, setRouteId] = useState<string | undefined>();
  const [teamLeadId, setTeamLeadId] = useState<string | undefined>();
  const [filterSheet, setFilterSheet] = useState<"warehouse" | "route" | "teamLead" | null>(null);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const query = useSchedulesQuery({
    status,
    scheduleDate,
    warehouseId,
    routeId,
    teamLeadId,
    limit: 50,
  });
  const warehouses = useWarehousesQuery();
  const teamLeads = useTeamLeadsQuery();
  const routes = useQuery({
    queryKey: ["routes", "schedule-filters"],
    queryFn: () => routeService.getRoutes({ page: 1, limit: 100 }),
  });

  const schedules = query.data?.schedules ?? [];
  const dateChips = useMemo(() => buildUpcomingDates(7), []);

  const onSelect = useCallback(
    (schedule: Schedule) => navigation.navigate("ScheduleDetails", { scheduleId: schedule.id }),
    [navigation]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Schedule; index: number }) => (
      <ScheduleListCard schedule={item} index={index} onPress={onSelect} />
    ),
    [onSelect]
  );

  const listHeader = (
    <View className="gap-4 pb-2">
      <LinearGradient
        colors={["#eff6ff", "#f8fafc", "transparent"]}
        style={{ paddingTop: insets.top + 8 }}
        className="px-1 pb-2"
      >
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-3xl font-extrabold text-slate-900">Schedules</Text>
            <Text className={`mt-1 ${typography.muted}`}>View and manage delivery schedules</Text>
          </View>
          <Pressable
            onPress={() => navigation.navigate("CreateSchedule")}
            className="h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-md"
          >
            <Ionicons name="add" size={28} color="#fff" />
          </Pressable>
        </View>
      </LinearGradient>

      <View className="rounded-[22px] border border-slate-100 bg-white p-4 shadow-md shadow-slate-200/60">
        <Text className="mb-3 text-base font-bold text-slate-900">Filters</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
          <View className="flex-row gap-2">
            {dateChips.map((chip) => {
              const active = scheduleDate === chip.value;
              return (
                <Pressable
                  key={chip.value}
                  onPress={() => setScheduleDate(active ? undefined : chip.value)}
                  className={`rounded-full px-4 py-2 ${active ? "bg-blue-600" : "bg-slate-100"}`}
                >
                  <Text className={`text-sm font-semibold ${active ? "text-white" : "text-slate-700"}`}>
                    {chip.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
          <View className="flex-row gap-2">
            {STATUS_OPTIONS.map((opt) => {
              const active = status === opt.value;
              return (
                <Pressable
                  key={opt.label}
                  onPress={() => setStatus(opt.value)}
                  className={`rounded-full px-4 py-2 ${active ? "bg-blue-600" : "bg-slate-100"}`}
                >
                  <Text className={`text-sm font-semibold ${active ? "text-white" : "text-slate-700"}`}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <View className="flex-row flex-wrap gap-2">
          <FilterChip label="Warehouse" onPress={() => setFilterSheet("warehouse")} active={Boolean(warehouseId)} />
          <FilterChip label="Route" onPress={() => setFilterSheet("route")} active={Boolean(routeId)} />
          <FilterChip label="Team lead" onPress={() => setFilterSheet("teamLead")} active={Boolean(teamLeadId)} />
          {(scheduleDate || status || warehouseId || routeId || teamLeadId) ? (
            <Pressable
              onPress={() => {
                setScheduleDate(undefined);
                setStatus(undefined);
                setWarehouseId(undefined);
                setRouteId(undefined);
                setTeamLeadId(undefined);
              }}
              className="rounded-full bg-red-50 px-4 py-2"
            >
              <Text className="text-sm font-semibold text-red-600">Clear all</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );

  return (
    <AppScreen>
      <View className="flex-1 px-4">
        {query.isLoading ? (
          <View className="flex-1">
            {listHeader}
            <View className="mt-12 items-center">
              <ActivityIndicator color="#2563eb" size="large" />
            </View>
          </View>
        ) : query.isError ? (
          <View className="flex-1">
            {listHeader}
            <EmptyState title="Failed to load schedules" description="Pull to refresh and try again." />
          </View>
        ) : (
          <FlatList
            data={schedules}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListHeaderComponent={listHeader}
            contentContainerStyle={{ paddingBottom: 32, gap: 14 }}
            refreshControl={
              <RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} />
            }
            ListEmptyComponent={
              <EmptyState
                title="No schedules found"
                description="Create a schedule or adjust your filters."
              />
            }
          />
        )}
      </View>

      <SelectionSheet
        visible={filterSheet === "warehouse"}
        title="Filter by warehouse"
        items={(warehouses.data ?? []).map((w) => ({
          id: w.id,
          title: w.warehouseName,
          subtitle: `${w.city}, ${w.state}`,
        }))}
        selectedId={warehouseId}
        loading={warehouses.isLoading}
        onClose={() => setFilterSheet(null)}
        onSelect={setWarehouseId}
      />
      <SelectionSheet
        visible={filterSheet === "route"}
        title="Filter by route"
        items={(routes.data?.routes ?? []).map((r) => ({
          id: r.id,
          title: r.routeNumber,
          subtitle: r.routeName,
        }))}
        selectedId={routeId}
        loading={routes.isLoading}
        onClose={() => setFilterSheet(null)}
        onSelect={setRouteId}
      />
      <SelectionSheet
        visible={filterSheet === "teamLead"}
        title="Filter by team lead"
        items={(teamLeads.data ?? []).map((t) => ({
          id: t.id,
          title: t.name,
          subtitle: t.email,
        }))}
        selectedId={teamLeadId}
        loading={teamLeads.isLoading}
        onClose={() => setFilterSheet(null)}
        onSelect={setTeamLeadId}
      />
    </AppScreen>
  );
}

function FilterChip({
  label,
  onPress,
  active,
}: {
  label: string;
  onPress: () => void;
  active: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full px-4 py-2 ${active ? "bg-blue-100" : "border border-slate-200 bg-white"}`}
    >
      <Text className={`text-sm font-semibold ${active ? "text-blue-700" : "text-slate-700"}`}>{label}</Text>
    </Pressable>
  );
}
