import { RefreshControl, ScrollView, View } from "react-native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import { useMeQuery } from "@/features/auth/application/queries/useMeQuery";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { AppHeader } from "@/shared/components/AppHeader";
import { AppScreen } from "@/shared/components/AppScreen";
import { UserInfoCard } from "@/shared/components/UserInfoCard";

type Nav = DrawerNavigationProp<MainDrawerParamList, "Home">;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const me = useMeQuery();

  return (
    <AppScreen>
      <AppHeader
        onMenuPress={() => navigation.openDrawer()}
        onProfilePress={() => navigation.navigate("Profile")}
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
