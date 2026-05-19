import { ActivityIndicator, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { formatRoleLabel } from "@/features/home/domain/models/home.model";
import type { User } from "@/features/auth/domain/types/user.types";
import { typography } from "@/shared/theme/typography";

type ManagerInfoCardProps = {
  user?: User | null;
  loading?: boolean;
};

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-1 flex-row items-center gap-3">
      <View className="h-11 w-11 items-center justify-center rounded-2xl bg-white/70">
        <Ionicons name={icon} size={22} color="#2563eb" />
      </View>
      <View className="flex-1">
        <Text className="text-sm font-medium text-blue-900/70">{label}</Text>
        <Text className="mt-0.5 text-lg font-bold text-slate-900">{value}</Text>
      </View>
    </View>
  );
}

export function ManagerInfoCard({ user, loading }: ManagerInfoCardProps) {
  if (loading) {
    return (
      <View className="mt-4 items-center justify-center rounded-3xl bg-blue-50 px-6 py-10">
        <ActivityIndicator color="#2563eb" />
        <Text className={`mt-3 ${typography.muted}`}>Loading manager info…</Text>
      </View>
    );
  }

  const managerId = user?.managerId || user?.id || "—";
  const roleLabel = formatRoleLabel(user?.role, user?.shortRole ?? "Dispatch Manager");

  return (
    <LinearGradient
      colors={["#dbeafe", "#bfdbfe", "#dbeafe"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="mt-4 overflow-hidden rounded-3xl"
      style={{ borderRadius: 24 }}
    >
      <View className="flex-row gap-4 px-5 py-5">
        <InfoTile icon="card-outline" label="Manager ID" value={managerId} />
        <InfoTile icon="person-outline" label="Role" value={roleLabel} />
      </View>
    </LinearGradient>
  );
}
