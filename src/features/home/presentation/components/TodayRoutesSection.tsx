import { ActivityIndicator, Text, View } from "react-native";
import { pickPrimaryTodayRoute } from "@/features/home/domain/models/home.model";
import type { TodayRoute } from "@/features/home/domain/types/home.types";
import { EmptyState } from "@/shared/components/EmptyState";
import { RouteCard } from "./RouteCard";
import { SectionHeader } from "./SectionHeader";

type TodayRoutesSectionProps = {
  routes?: TodayRoute[];
  loading?: boolean;
  error?: boolean;
  onStartRoute?: (route: TodayRoute) => void;
  onViewAllPress?: () => void;
};

export function TodayRoutesSection({
  routes = [],
  loading,
  error,
  onStartRoute,
  onViewAllPress,
}: TodayRoutesSectionProps) {
  const primaryRoute = pickPrimaryTodayRoute(routes);

  return (
    <View className="mt-8">
      <SectionHeader title="Today Routes" onViewAllPress={onViewAllPress} />

      {loading ? (
        <View className="items-center justify-center rounded-3xl border border-slate-100 bg-white py-12">
          <ActivityIndicator color="#2563eb" size="large" />
        </View>
      ) : error ? (
        <View className="rounded-3xl border border-red-100 bg-red-50 px-4 py-6">
          <Text className="text-center text-base text-red-700">
            Could not load today's routes. Pull to refresh and try again.
          </Text>
        </View>
      ) : primaryRoute ? (
        <RouteCard
          route={primaryRoute}
          onStartPress={() => onStartRoute?.(primaryRoute)}
        />
      ) : (
        <EmptyState
          title="No route for today"
          description="You don't have any schedules assigned for today. Check the Schedule tab for upcoming assignments."
        />
      )}
    </View>
  );
}
