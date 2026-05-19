import { Pressable, ScrollView, Text, View } from "react-native";
import { DRIVER_FILTER_TABS, type DriverFilterTab } from "@/features/driverSchedules/domain/models/driverSchedule.model";

type Props = {
  value: DriverFilterTab;
  onChange: (tab: DriverFilterTab) => void;
};

export function FilterTabBar({ value, onChange }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="flex-row gap-2 px-1">
        {DRIVER_FILTER_TABS.map((tab) => {
          const active = value === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onChange(tab.id)}
              className={`rounded-full px-4 py-2 ${
                active ? "bg-blue-600" : "border border-slate-200 bg-white"
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  active ? "text-white" : "text-slate-700"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
