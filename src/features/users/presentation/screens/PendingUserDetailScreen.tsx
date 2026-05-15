import { useCallback } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, View } from "react-native";

import type { UsersStackScreenProps } from "@/app/navigation/types";

import { useApproveUserMutation } from "@/features/auth/application/mutations/useApproveUserMutation";
import { usePendingUserDetailQuery } from "@/features/auth/application/queries/usePendingUserDetailQuery";

import type { ApproveUserFormValues } from "@/features/auth/domain/schemas/approveUser.schema";

import { ApproveUserForm } from "@/features/auth/presentation/forms/ApproveUserForm";

import { AppText } from "@/shared/ui/AppText";
import { typography } from "@/shared/theme/typography";
import { getApiErrorMessage } from "@/core/utils";

type Props = UsersStackScreenProps<"PendingUserDetail">;

export function PendingUserDetailScreen({ route, navigation }: Props) {
  const { userId } = route.params;

  const detail = usePendingUserDetailQuery(userId, true);
  const approve = useApproveUserMutation();

  const onSubmit = useCallback(
    (values: ApproveUserFormValues) => {
      approve.mutate(values, {
        onSuccess: () => {
          Alert.alert("User Approved", "The user has been successfully updated.", [
            { text: "OK", onPress: () => navigation.pop() },
          ]);
        },
        onError: (error) => {
          Alert.alert("Error", getApiErrorMessage(error));
        },
      });
    },
    [approve, navigation]
  );

  if (detail.isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator size="large" color="#6366f1" />
        <AppText variant="muted" className="mt-4">
          Loading user details…
        </AppText>
      </View>
    );
  }

  if (detail.isError || !detail.data) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50 px-6">
        <AppText variant="subtitle" className="text-center">
          Could not load this user
        </AppText>
        <AppText variant="muted" className="mt-3 text-center">
          Please try again later
        </AppText>
      </View>
    );
  }

  const profile = detail.data.user;
  const assignableRoles = detail.data.assignableRoles;

  return (
    <ScrollView
      className="flex-1 bg-slate-50"
      contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <Text className={typography.sectionTitle}>{profile.name}</Text>
        <Text className={`mt-2 ${typography.muted}`}>{profile.email}</Text>

        <View className="mt-5 flex-row flex-wrap gap-2">
          <View className="rounded-full bg-slate-100 px-3 py-1.5">
            <Text className={`${typography.chip} text-slate-700`}>
              Role: {profile.role || "N/A"}
            </Text>
          </View>

          <View className="rounded-full bg-amber-100 px-3 py-1.5">
            <Text className={`${typography.chip} text-amber-700`}>{profile.status}</Text>
          </View>

          <View className="rounded-full bg-indigo-100 px-3 py-1.5">
            <Text className={`${typography.chip} text-indigo-700`}>
              Email verified: {profile.emailVerified ? "Yes" : "No"}
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
        <Text className={`mb-3 ${typography.cardTitle}`}>Review information</Text>
        <Text className={typography.body}>
          This user is currently in <Text className="font-semibold">PENDING</Text> state. Once
          approved, the user will gain system access based on the assigned role.
        </Text>
      </View>

      <View className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
        <Text className={`mb-4 ${typography.cardTitle}`}>Approve user</Text>

        <ApproveUserForm
          userId={userId}
          assignableRoles={assignableRoles}
          onSubmit={onSubmit}
          loading={approve.isPending}
        />
      </View>
    </ScrollView>
  );
}
