import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";

import { usePendingUsersQuery } from "@/features/auth/application/queries/usePendingUsersQuery";
import type { User } from "@/features/auth/domain/types/user.types";

import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { typography } from "@/shared/theme/typography";

type Props = any;

function formatDate(value?: string) {
  if (!value) return "";
  try {
    return new Date(value).toLocaleDateString();
  } catch {
    return value;
  }
}

export function PendingUsersScreen({ navigation }: Props) {
  const query = usePendingUsersQuery(true);

  const onSelect = (item: User) => {
    navigation.navigate("PendingUserDetail", { userId: item.id });
  };

  return (
    <AppScreen>
      <View className="flex-1 bg-slate-50 px-4 pt-3">
        <View className="mb-5">
          <Text className={typography.sectionTitle}>Pending Users</Text>
          <Text className={`mt-2 ${typography.muted}`}>
            Review and approve new user registrations
          </Text>
        </View>

        {query.isLoading ? (
          <View className="mt-20 items-center">
            <ActivityIndicator color="#6366f1" size="large" />
            <Text className={`mt-4 ${typography.muted}`}>Loading pending requests…</Text>
          </View>
        ) : query.isError ? (
          <EmptyState
            title="Failed to load users"
            description="Pull down to refresh or check your connection."
          />
        ) : (
          <FlatList
            data={query.data ?? []}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={query.isFetching}
                onRefresh={() => void query.refetch()}
              />
            }
            ListEmptyComponent={
              <EmptyState
                title="No pending users"
                description="All users are already approved."
              />
            }
            contentContainerStyle={{
              paddingBottom: 30,
              gap: 12,
            }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => onSelect(item)}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm active:scale-[0.99]"
              >
                <Text className={typography.listTitle}>{item.name || "Unnamed User"}</Text>
                <Text className={`mt-1 ${typography.listMeta}`}>{item.email}</Text>

                <View className="mt-4 flex-row items-center justify-between">
                  <View className="rounded-full bg-amber-50 px-3 py-1.5">
                    <Text className={`${typography.chip} uppercase text-amber-700`}>
                      {item.status}
                    </Text>
                  </View>

                  {item.createdAt ? (
                    <Text className={typography.caption}>{formatDate(item.createdAt)}</Text>
                  ) : null}
                </View>
              </Pressable>
            )}
          />
        )}
      </View>
    </AppScreen>
  );
}
