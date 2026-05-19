import { Text, View } from "react-native";

type ScheduleStepIndicatorProps = {
  currentStep: number;
  totalSteps: number;
  labels: string[];
};

export function ScheduleStepIndicator({
  currentStep,
  totalSteps,
  labels,
}: ScheduleStepIndicatorProps) {
  return (
    <View className="mb-5">
      <View className="flex-row items-center justify-between">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const active = index <= currentStep;
          return (
            <View key={labels[index] ?? index} className="flex-1 flex-row items-center">
              <View
                className={`h-2.5 flex-1 rounded-full ${active ? "bg-blue-600" : "bg-slate-200"} ${
                  index < totalSteps - 1 ? "mr-1.5" : ""
                }`}
              />
            </View>
          );
        })}
      </View>
      <Text className="mt-3 text-sm font-semibold text-blue-700">
        Step {currentStep + 1} of {totalSteps} · {labels[currentStep]}
      </Text>
    </View>
  );
}
