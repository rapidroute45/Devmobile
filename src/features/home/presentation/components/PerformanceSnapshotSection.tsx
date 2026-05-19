import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";
import type { PerformanceSnapshotItem } from "@/features/home/domain/types/home.types";
import { EmptyState } from "@/shared/components/EmptyState";
import { SectionHeader } from "./SectionHeader";

type PerformanceSnapshotSectionProps = {
  items?: PerformanceSnapshotItem[];
  loading?: boolean;
  error?: boolean;
  onViewAllPress?: () => void;
};

export function PerformanceSnapshotSection({
  items = [],
  loading,
  error,
  onViewAllPress,
}: PerformanceSnapshotSectionProps) {
  return (
    <View className="mt-8">
      <SectionHeader title="Performance Snapshot" onViewAllPress={onViewAllPress} />

      {loading ? (
        <View className="h-36 items-center justify-center rounded-3xl border border-slate-100 bg-white">
          <ActivityIndicator color="#2563eb" size="large" />
        </View>
      ) : error ? (
        <View className="rounded-3xl border border-red-100 bg-red-50 px-4 py-6">
          <Text className="text-center text-base text-red-700">
            Could not load performance snapshot.
          </Text>
        </View>
      ) : items.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingRight: 4 }}
        >
          {items.map((item) => (
            <View
              key={item.id}
              className="w-44 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm shadow-slate-200/60"
            >
              <Image source={{ uri: item.imageUrl }} className="h-28 w-full bg-slate-100" />
              {item.title ? (
                <View className="px-3 py-2.5">
                  <Text className="text-sm font-semibold text-slate-900" numberOfLines={1}>
                    {item.title}
                  </Text>
                  {item.subtitle ? (
                    <Text className="mt-0.5 text-sm text-slate-500" numberOfLines={1}>
                      {item.subtitle}
                    </Text>
                  ) : null}
                </View>
              ) : null}
            </View>
          ))}
        </ScrollView>
      ) : (
        <EmptyState
          title="No snapshots yet"
          description="Your recent performance highlights will appear here."
        />
      )}
    </View>
  );
}
