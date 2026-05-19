import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SectionHeader } from "./SectionHeader";

type QuickAction = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  backgroundClass: string;
  iconColor: string;
};

const actionIconBackground: Record<string, string> = {
  "assign-routes": "#eff6ff",
  "create-schedule": "#f5f3ff",
  "view-schedules": "#f0f9ff",
  "view-payroll": "#ecfdf5",
  reports: "#fff7ed",
};

const actions: QuickAction[] = [
  {
    key: "assign-routes",
    label: "Assign Routes",
    icon: "navigate-outline",
    backgroundClass: "bg-blue-50",
    iconColor: "#2563eb",
  },
  {
    key: "create-schedule",
    label: "Create Schedule",
    icon: "calendar-outline",
    backgroundClass: "bg-violet-50",
    iconColor: "#7c3aed",
  },
  {
    key: "view-schedules",
    label: "View Schedules",
    icon: "list-outline",
    backgroundClass: "bg-sky-50",
    iconColor: "#0284c7",
  },
  {
    key: "view-payroll",
    label: "View Payroll",
    icon: "wallet-outline",
    backgroundClass: "bg-emerald-50",
    iconColor: "#059669",
  },
  {
    key: "reports",
    label: "Reports",
    icon: "bar-chart-outline",
    backgroundClass: "bg-orange-50",
    iconColor: "#ea580c",
  },
];

type DispatchQuickActionsSectionProps = {
  onActionPress?: (actionKey: string) => void;
};

export function DispatchQuickActionsSection({ onActionPress }: DispatchQuickActionsSectionProps) {
  return (
    <View className="mt-8">
      <SectionHeader title="Quick Actions" />
      <View className="flex-row flex-wrap gap-3">
        {actions.map((action) => (
          <Pressable
            key={action.key}
            onPress={() => onActionPress?.(action.key)}
            style={styles.actionPressable}
            accessibilityRole="button"
            accessibilityLabel={action.label}
          >
            <View
              style={[styles.actionIconWrap, { backgroundColor: actionIconBackground[action.key] }]}
            >
              <Ionicons name={action.icon} size={28} color={action.iconColor} />
            </View>
            <Text className="text-center text-sm font-semibold text-slate-800">{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionPressable: {
    width: "47.5%",
    alignItems: "center",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    backgroundColor: "#ffffff",
    paddingHorizontal: 8,
    paddingVertical: 20,
    shadowColor: "#e2e8f0",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIconWrap: {
    marginBottom: 12,
    height: 56,
    width: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
});
