import { Text, View } from "react-native";
import { typography } from "@/shared/theme/typography";

type InfoRowProps = {
  label: string;
  value: string;
};

export function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View className="flex-row items-start justify-between border-b border-slate-100 py-4 last:border-b-0">
      <Text className={`max-w-[42%] ${typography.caption}`}>{label}</Text>
      <Text className={`max-w-[55%] text-right ${typography.body} font-semibold`}>{value}</Text>
    </View>
  );
}
