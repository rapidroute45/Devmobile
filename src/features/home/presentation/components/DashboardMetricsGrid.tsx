import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatMetricValue } from "@/features/home/domain/models/dispatch.model";
import type { DashboardMetricKey, DashboardMetrics } from "@/features/home/domain/types/dispatch.types";

type MetricConfig = {
  key: DashboardMetricKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
};

const metricConfigs: MetricConfig[] = [
  {
    key: "todayRoutes",
    label: "Today Routes",
    icon: "map-outline",
    iconBg: "bg-blue-50",
    iconColor: "#2563eb",
  },
  {
    key: "activeDrivers",
    label: "Active Drivers",
    icon: "people-outline",
    iconBg: "bg-emerald-50",
    iconColor: "#059669",
  },
  {
    key: "completed",
    label: "Completed",
    icon: "checkmark-circle-outline",
    iconBg: "bg-violet-50",
    iconColor: "#7c3aed",
  },
  {
    key: "pendingReturns",
    label: "Pending Returns",
    icon: "return-down-back-outline",
    iconBg: "bg-orange-50",
    iconColor: "#ea580c",
  },
  {
    key: "lateDeliveries",
    label: "Late Deliveries",
    icon: "car-outline",
    iconBg: "bg-red-50",
    iconColor: "#dc2626",
  },
  {
    key: "payrollPending",
    label: "Payroll Pending",
    icon: "cash-outline",
    iconBg: "bg-emerald-50",
    iconColor: "#059669",
  },
];

type DashboardMetricsGridProps = {
  metrics: DashboardMetrics;
};

export function DashboardMetricsGrid({ metrics }: DashboardMetricsGridProps) {
  return (
    <View className="mt-6 flex-row flex-wrap gap-3">
      {metricConfigs.map((config) => (
        <View
          key={config.key}
          className="w-[47.5%] rounded-3xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-200/60"
        >
          <View
            className={`mb-3 h-11 w-11 items-center justify-center rounded-2xl ${config.iconBg}`}
          >
            <Ionicons name={config.icon} size={22} color={config.iconColor} />
          </View>
          <Text className="text-2xl font-bold text-slate-900">
            {formatMetricValue(config.key, metrics[config.key])}
          </Text>
          <Text className="mt-1 text-sm font-medium text-slate-500">{config.label}</Text>
        </View>
      ))}
    </View>
  );
}
