import { RefreshControl, ScrollView, View } from "react-native";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";
import type { MainTabParamList } from "@/app/navigation/types";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { UserInfoCard } from "@/shared/components/UserInfoCard";

type Nav = BottomTabNavigationProp<MainTabParamList, "Home">;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const me = useMeQuery();

  return (
    <AppScreen>
      <AppHeader
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        onProfilePress={() => navigation.navigate("ProfileTab")}
      />
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
        refreshControl={
          <RefreshControl refreshing={me.isFetching} onRefresh={() => void me.refetch()} />
        }
      >
        <View className="flex-1">
          <UserInfoCard user={me.data} loading={me.isLoading} title="Welcome back" />
        </View>
      </ScrollView>
    </AppScreen>
  );
}
