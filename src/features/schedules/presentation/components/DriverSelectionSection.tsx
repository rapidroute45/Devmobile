import { useMemo } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { getInitials } from "@/features/schedules/domain/models/schedule.model";
import type { ScheduleDriver } from "@/features/schedules/domain/types/schedule.types";
import { typography } from "@/shared/theme/typography";

type DriverSelectionSectionProps = {
  availableDrivers: ScheduleDriver[];
  assignedDrivers: ScheduleDriver[];
  loading: boolean;
  error: boolean;
  teamLeadName?: string;
  selectedDriverId?: string;
  onSelect: (driver: ScheduleDriver) => void;
};

function DriverCard({
  driver,
  selected,
  available,
  onPress,
}: {
  driver: ScheduleDriver;
  selected: boolean;
  available: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-2xl border p-4 ${
        selected ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white"
      }`}
    >
      <View className="flex-row items-center gap-3">
        <View
          className={`h-11 w-11 items-center justify-center rounded-full ${
            available ? "bg-emerald-100" : "bg-amber-100"
          }`}
        >
          <Text
            className={`font-bold ${available ? "text-emerald-700" : "text-amber-700"}`}
          >
            {getInitials(driver.name)}
          </Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold text-slate-900">{driver.name}</Text>
          <Text className={`mt-0.5 ${typography.caption}`}>{driver.email}</Text>
          {driver.teamName ? (
            <Text className={`mt-1 ${typography.caption}`}>{driver.teamName}</Text>
          ) : null}
        </View>
        {available ? (
          <View className="rounded-full bg-emerald-50 px-2.5 py-1">
            <Text className="text-xs font-semibold text-emerald-700">Available</Text>
          </View>
        ) : (
          <View className="rounded-full bg-amber-50 px-2.5 py-1">
            <Text className="text-xs font-semibold text-amber-800">Assigned</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

export function DriverSelectionSection({
  availableDrivers,
  assignedDrivers,
  loading,
  error,
  teamLeadName,
  selectedDriverId,
  onSelect,
}: DriverSelectionSectionProps) {
  const availableIds = useMemo(
    () => new Set(availableDrivers.map((d) => d.id)),
    [availableDrivers]
  );

  const mergedDrivers = useMemo(() => {
    const map = new Map<string, ScheduleDriver>();
    for (const driver of assignedDrivers) {
      map.set(driver.id, driver);
    }
    for (const driver of availableDrivers) {
      map.set(driver.id, { ...(map.get(driver.id) ?? driver), ...driver });
    }
    return Array.from(map.values()).sort((a, b) => {
      const aAvail = availableIds.has(a.id) ? 0 : 1;
      const bAvail = availableIds.has(b.id) ? 0 : 1;
      if (aAvail !== bAvail) return aAvail - bAvail;
      return a.name.localeCompare(b.name);
    });
  }, [assignedDrivers, availableDrivers, availableIds]);

  if (loading) {
    return (
      <View className="items-center py-6">
        <ActivityIndicator color="#2563eb" size="large" />
        <Text className={`mt-3 ${typography.muted}`}>Loading drivers…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <Text className="text-base text-red-600">
        Could not load drivers. Check your connection and try again.
      </Text>
    );
  }

  if (mergedDrivers.length === 0) {
    return (
      <View className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5">
        <Text className="text-base font-semibold text-slate-900">No drivers under this team lead</Text>
        <Text className={`mt-2 ${typography.muted}`}>
          {teamLeadName
            ? `No active drivers are assigned to ${teamLeadName} yet.`
            : "No active drivers are assigned to this team lead yet."}{" "}
          In the admin panel, approve users with the driver role and link them to this team lead.
        </Text>
      </View>
    );
  }

  const selectedDriver = selectedDriverId
    ? mergedDrivers.find((d) => d.id === selectedDriverId)
    : undefined;
  const selectedIsAssignedOnly = selectedDriver && !availableIds.has(selectedDriver.id);
  const noneAvailable = availableDrivers.length === 0;

  return (
    <View className="gap-3">
      {noneAvailable ? (
        <View className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
          <Text className="text-sm font-semibold text-amber-900">
            No drivers free for this slot
          </Text>
          <Text className={`mt-1 ${typography.caption} text-amber-900/90`}>
            {teamLeadName ? `${teamLeadName} has` : "This team lead has"}{" "}
            {assignedDrivers.length} assigned driver
            {assignedDrivers.length === 1 ? "" : "s"}, but none are available for this route and
            date (already booked or overlapping). Try another date, route, or cancel the
            conflicting schedule.
          </Text>
        </View>
      ) : (
        <Text className={typography.caption}>
          {availableDrivers.length} of {mergedDrivers.length} driver
          {mergedDrivers.length === 1 ? "" : "s"} available for this route and date.
        </Text>
      )}

      {mergedDrivers.map((driver) => (
        <DriverCard
          key={driver.id}
          driver={driver}
          selected={selectedDriverId === driver.id}
          available={availableIds.has(driver.id)}
          onPress={() => onSelect(driver)}
        />
      ))}

      {selectedIsAssignedOnly ? (
        <Text className={`${typography.caption} text-amber-700`}>
          Selecting an assigned but unavailable driver may fail when you create the schedule.
        </Text>
      ) : null}
    </View>
  );
}
