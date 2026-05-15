import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import type { MainDrawerParamList } from "@/app/navigation/types";
import { CustomDrawerContent } from "@/app/navigation/CustomDrawerContent";
import { UsersStackNavigator } from "@/app/navigation/UsersStackNavigator";
import { HomeScreen } from "@/features/home/presentation/screens/HomeScreen";
import { ProfileScreen } from "@/features/profile/presentation/screens/ProfileScreen";
import { ChangePasswordRequestScreen } from "@/features/profile/presentation/screens/ChangePasswordRequestScreen";
import { ChangePasswordOtpScreen } from "@/features/profile/presentation/screens/ChangePasswordOtpScreen";
import { ChangePasswordNewScreen } from "@/features/profile/presentation/screens/ChangePasswordNewScreen";

const Drawer = createDrawerNavigator<MainDrawerParamList>();

export function MainDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
      }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="PendingUsers" component={UsersStackNavigator} />
      <Drawer.Screen name="ChangePasswordRequest" component={ChangePasswordRequestScreen} />
      <Drawer.Screen name="ChangePasswordOtp" component={ChangePasswordOtpScreen} />
      <Drawer.Screen name="ChangePasswordNew" component={ChangePasswordNewScreen} />
    </Drawer.Navigator>
  );
}
