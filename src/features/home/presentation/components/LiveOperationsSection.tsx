import { Text, View } from "react-native";
import type { LiveOperationStatus } from "@/features/home/domain/types/dispatch.types";
import { SectionHeader } from "./SectionHeader";

type LiveOperationsSectionProps = {
  statuses: LiveOperationStatus[];
};

export function LiveOperationsSection({ statuses }: LiveOperationsSectionProps) {
  return (
    <View className="mt-8">
      <SectionHeader title="Live Operations" onViewAllPress={() => {}} />

      <View className="flex-row overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm shadow-slate-200/60">
        {statuses.map((status, index) => (
            <View
              key={status.key}
              className={`flex-1 items-center px-2 py-5 ${index > 0 ? "border-l border-slate-100" : ""}`}
            >
              <Text className="text-2xl font-bold text-slate-900">{status.count}</Text>
              <Text className="mt-1 text-center text-xs font-medium text-slate-500">
                {status.label}
              </Text>
              <View
                className="mt-3 h-1 w-10 rounded-full"
                style={{ backgroundColor: status.accentColor }}
              />
            </View>
        ))}
      </View>
    </View>
  );
}
