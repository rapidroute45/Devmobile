import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { PriorityAlert } from "@/features/home/domain/types/dispatch.types";
import { SectionHeader } from "./SectionHeader";

type TodaysPrioritySectionProps = {
  alerts: PriorityAlert[];
};

function toneStyles(tone: PriorityAlert["tone"]) {
  switch (tone) {
    case "danger":
      return {
        iconBg: "#fef2f2",
        color: "#dc2626",
        icon: "person-outline" as const,
      };
    case "warning":
      return {
        iconBg: "#fffbeb",
        color: "#d97706",
        icon: "document-text-outline" as const,
      };
    default:
      return {
        iconBg: "#f5f3ff",
        color: "#7c3aed",
        icon: "return-down-back-outline" as const,
      };
  }
}

export function TodaysPrioritySection({ alerts }: TodaysPrioritySectionProps) {
  return (
    <View className="mt-8">
      <SectionHeader title="Today's Priority" onViewAllPress={() => {}} />

      <View style={styles.card}>
        {alerts.map((alert, index) => {
          const tone = toneStyles(alert.tone);
          return (
            <View
              key={alert.id}
              style={[styles.alertRow, index > 0 ? styles.alertRowBorder : null]}
            >
              <View style={[styles.iconWrap, { backgroundColor: tone.iconBg }]}>
                <Ionicons name={tone.icon} size={22} color={tone.color} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-slate-900">{alert.title}</Text>
                <Text className="mt-0.5 text-sm text-slate-500">{alert.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    backgroundColor: "#ffffff",
    shadowColor: "#e2e8f0",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 2,
  },
  alertRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  alertRowBorder: {
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  iconWrap: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
});
