import { Text, View } from "react-native";

type Props = {
  label: string;
  value?: string | null;
};

export function DetailRow({ label, value }: Props) {
  return (
    <View className="mt-3 border-t border-slate-100 pt-3 first:mt-0 first:border-t-0 first:pt-0">
      <Text className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</Text>
      <Text className="mt-1 text-base font-semibold text-slate-900">{value || "—"}</Text>
    </View>
  );
}
