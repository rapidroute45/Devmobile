import { View } from "react-native";

export function DriverScheduleCardSkeleton() {
  return (
    <View
      className="overflow-hidden rounded-[22px] border border-slate-100 bg-white p-5"
      style={{
        shadowColor: "#0f172a",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
      }}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 gap-2">
          <View className="h-3 w-20 rounded-full bg-slate-200" />
          <View className="h-6 w-32 rounded-md bg-slate-200" />
        </View>
        <View className="h-7 w-28 rounded-full bg-slate-200" />
      </View>

      <View className="mt-4 h-5 w-3/4 rounded-md bg-slate-200" />
      <View className="mt-2 h-4 w-1/2 rounded-md bg-slate-100" />

      <View className="mt-4 h-12 rounded-2xl bg-slate-100" />

      <View className="mt-4 flex-row items-center gap-3">
        <View className="flex-1 gap-2">
          <View className="h-3 w-16 rounded-full bg-slate-200" />
          <View className="h-4 w-24 rounded-md bg-slate-200" />
        </View>
        <View className="h-8 w-24 rounded-full bg-slate-200" />
      </View>
    </View>
  );
}
