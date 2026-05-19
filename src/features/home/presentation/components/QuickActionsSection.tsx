import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SectionHeader } from "./SectionHeader";

type QuickAction = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  backgroundClass: string;
  iconColor: string;
  onPress?: () => void;
};

const defaultActions: QuickAction[] = [
  {
    key: "routes",
    label: "Routes",
    icon: "map-outline",
    backgroundClass: "bg-blue-50",
    iconColor: "#2563eb",
  },
  {
    key: "deliveries",
    label: "Deliveries",
    icon: "cube-outline",
    backgroundClass: "bg-emerald-50",
    iconColor: "#059669",
  },
  {
    key: "support",
    label: "Support",
    icon: "call-outline",
    backgroundClass: "bg-violet-50",
    iconColor: "#7c3aed",
  },
];

type QuickActionsSectionProps = {
  onActionPress?: (actionKey: string) => void;
};

export function QuickActionsSection({ onActionPress }: QuickActionsSectionProps) {
  return (
    <View className="mt-8">
      <SectionHeader title="Quick Actions" />
      <View className="flex-row gap-3">
        {defaultActions.map((action) => (
          <Pressable
            key={action.key}
            onPress={() => onActionPress?.(action.key)}
            className="flex-1 items-center rounded-3xl border border-slate-100 bg-white px-2 py-5 shadow-sm shadow-slate-200/60 active:opacity-80"
            accessibilityRole="button"
            accessibilityLabel={action.label}
          >
            <View
              className={`mb-3 h-14 w-14 items-center justify-center rounded-2xl ${action.backgroundClass}`}
            >
              <Ionicons name={action.icon} size={28} color={action.iconColor} />
            </View>
            <Text className="text-base font-semibold text-slate-800">{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
