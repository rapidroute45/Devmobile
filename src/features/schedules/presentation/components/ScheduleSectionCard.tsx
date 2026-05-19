import type { PropsWithChildren } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { typography } from "@/shared/theme/typography";

type ScheduleSectionCardProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}>;

export function ScheduleSectionCard({
  title,
  subtitle,
  icon = "layers-outline",
  children,
}: ScheduleSectionCardProps) {
  return (
    <View className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60">
      <View className="mb-4 flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-2xl bg-blue-50">
          <Ionicons name={icon} size={22} color="#2563eb" />
        </View>
        <View className="flex-1">
          <Text className={typography.cardTitle}>{title}</Text>
          {subtitle ? <Text className={`mt-0.5 ${typography.caption}`}>{subtitle}</Text> : null}
        </View>
      </View>
      {children}
    </View>
  );
}
