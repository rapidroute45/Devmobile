import { ActivityIndicator, Text, View } from "react-native";
import type { User } from "@/features/auth/domain/types/user.types";
import { InfoRow } from "@/shared/components/InfoRow";
import { typography } from "@/shared/theme/typography";

type UserInfoCardProps = {
  user?: User | null;
  loading?: boolean;
  title?: string;
};

function formatBool(value?: boolean) {
  if (value === undefined) return "—";
  return value ? "Yes" : "No";
}

function formatDate(value?: string) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString();
  } catch {
    return value;
  }
}

export function UserInfoCard({ user, loading, title = "Your profile" }: UserInfoCardProps) {
  if (loading) {
    return (
      <View className="items-center justify-center rounded-3xl border border-slate-100 bg-white p-12 shadow-sm">
        <ActivityIndicator size="large" color="#6366f1" />
        <Text className={`mt-4 ${typography.muted}`}>Loading profile…</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
        <Text className={`text-center ${typography.muted}`}>No profile data available.</Text>
      </View>
    );
  }

  return (
    <View className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-md shadow-slate-200/60">
      <View className="bg-indigo-500 px-6 py-6">
        <Text className={`${typography.caption} font-semibold text-indigo-100`}>{title}</Text>
        <Text className={`mt-2 ${typography.profileHeroName}`}>{user.name || "User"}</Text>
        <Text className={`mt-2 ${typography.body} text-indigo-100`}>{user.email}</Text>
      </View>
      <View className="px-5 py-3">
        <InfoRow label="Role" value={user.role} />
        <InfoRow label="Short role" value={user.shortRole ?? "—"} />
        <InfoRow label="Status" value={user.status} />
        <InfoRow label="Account status" value={user.accountStatus ?? user.status} />
        <InfoRow label="Email verified" value={formatBool(user.emailVerified)} />
        <InfoRow label="Member since" value={formatDate(user.createdAt)} />
      </View>
    </View>
  );
}
