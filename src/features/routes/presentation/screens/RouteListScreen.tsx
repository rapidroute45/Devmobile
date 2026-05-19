import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useDebouncedValue } from "@/core/hooks/useDebouncedValue";
import { useRoutesInfiniteQuery } from "@/features/routes/application/queries/useRoutesInfiniteQuery";
import type { Route } from "@/features/routes/domain/types/route.types";
import { RouteListFab } from "@/features/routes/presentation/components/RouteListFab";
import { RouteListItem } from "@/features/routes/presentation/components/RouteListItem";
import { RouteListSkeleton } from "@/features/routes/presentation/components/RouteListSkeleton";
import { RouteSearchBar } from "@/features/routes/presentation/components/RouteSearchBar";
import { RoutesEmptyState } from "@/features/routes/presentation/components/RoutesEmptyState";
import { RoutesListHeader } from "@/features/routes/presentation/components/RoutesListHeader";
import type { RoutesStackParamList } from "@/app/navigation/types";
import { AppScreen } from "@/shared/components/AppScreen";
import { EmptyState } from "@/shared/components/EmptyState";
import { typography } from "@/shared/theme/typography";

type Props = NativeStackScreenProps<RoutesStackParamList, "RouteList">;

export function RouteListScreen({ navigation }: Props) {
  const [routeNumberSearch, setRouteNumberSearch] = useState("");
  const [routeNameSearch, setRouteNameSearch] = useState("");
  const debouncedRouteNumber = useDebouncedValue(routeNumberSearch, 400);
  const debouncedRouteName = useDebouncedValue(routeNameSearch, 400);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const query = useRoutesInfiniteQuery({
    routeNumber: debouncedRouteNumber || undefined,
    routeName: debouncedRouteName || undefined,
  });

  const routes = useMemo(
    () => query.data?.pages.flatMap((page) => page.routes) ?? [],
    [query.data?.pages]
  );

  const totalCount = query.data?.pages[0]?.pagination.total;

  const onSelect = useCallback(
    (route: Route) => navigation.navigate("EditRoute", { routeId: route.id }),
    [navigation]
  );

  const goToCreate = useCallback(() => navigation.navigate("CreateRoute"), [navigation]);

  const renderItem = useCallback(
    ({ item, index }: { item: Route; index: number }) => (
      <RouteListItem route={item} index={index} onPress={onSelect} />
    ),
    [onSelect]
  );

  const keyExtractor = useCallback((item: Route) => item.id, []);

  const loadMore = () => {
    if (query.hasNextPage && !query.isFetchingNextPage) {
      void query.fetchNextPage();
    }
  };

  const listHeader = (
    <View className="gap-5 pb-2">
      <RoutesListHeader routeCount={query.isSuccess ? totalCount : undefined} />
      <RouteSearchBar
        routeNumber={routeNumberSearch}
        routeName={routeNameSearch}
        onRouteNumberChange={setRouteNumberSearch}
        onRouteNameChange={setRouteNameSearch}
      />
      {routes.length > 0 ? (
        <View className="flex-row items-center justify-between px-1">
          <Text className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            All routes
          </Text>
          <View className="flex-row items-center gap-1">
            <Ionicons name="filter-outline" size={16} color="#64748b" />
            <Text className={typography.caption}>Sorted by latest</Text>
          </View>
        </View>
      ) : null}
    </View>
  );

  return (
    <AppScreen>
      <View className="flex-1 px-4">
        {query.isLoading ? (
          <View className="flex-1">
            {listHeader}
            <RouteListSkeleton />
          </View>
        ) : query.isError ? (
          <View className="flex-1">
            {listHeader}
            <EmptyState
              title="Failed to load routes"
              description="Pull down to refresh or check your connection."
            />
          </View>
        ) : (
          <FlatList
            data={routes}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120, gap: 14 }}
            ListHeaderComponent={listHeader}
            refreshControl={
              <RefreshControl
                refreshing={query.isRefetching && !query.isFetchingNextPage}
                onRefresh={() => void query.refetch()}
                tintColor="#2563eb"
              />
            }
            onEndReached={loadMore}
            onEndReachedThreshold={0.35}
            ListEmptyComponent={<RoutesEmptyState onAddPress={goToCreate} />}
            ListFooterComponent={
              query.isFetchingNextPage ? (
                <View className="items-center py-6">
                  <ActivityIndicator color="#2563eb" size="small" />
                  <Text className={`mt-2 ${typography.caption}`}>Loading more routes…</Text>
                </View>
              ) : null
            }
          />
        )}
      </View>

      <RouteListFab onPress={goToCreate} />
    </AppScreen>
  );
}
