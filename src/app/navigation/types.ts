import type { NavigatorScreenParams } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { DrawerScreenProps } from "@react-navigation/drawer";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  VerifyEmail: { email: string };
  ForgotPassword: undefined;
  ForgotPasswordOtp: { email: string };
  ChangePassword: { email: string; otp: string };
};

export type MainTabParamList = {
  Home: undefined;
  Schedule:
    | NavigatorScreenParams<DriverSchedulesStackParamList>
    | NavigatorScreenParams<SchedulesStackParamList>
    | undefined;
  Scan: undefined;
  Reports: undefined;
  ProfileTab: undefined;
};

export type MainDrawerParamList = {
  MainTabs: undefined;
  Home: undefined;
  Profile: undefined;
  Routes: NavigatorScreenParams<RoutesStackParamList> | undefined;
  Schedules: NavigatorScreenParams<SchedulesStackParamList> | undefined;
  PendingUsers: undefined;
  ChangePasswordRequest: undefined;
  ChangePasswordOtp: { email: string };
  ChangePasswordNew: { email: string; otp: string };
};

export type UsersStackParamList = {
  PendingUsersList: undefined;
  PendingUserDetail: { userId: string };
};

export type RoutesStackParamList = {
  RouteList: undefined;
  CreateRoute: undefined;
  EditRoute: { routeId: string };
};

export type SchedulesStackParamList = {
  ScheduleList: undefined;
  CreateSchedule: undefined;
  ScheduleDetails: { scheduleId: string };
  EditSchedule: { scheduleId: string };
};

export type DriverSchedulesStackParamList = {
  DriverScheduleList: undefined;
  DriverScheduleDetails: { scheduleId: string };
  StartRoute: { scheduleId: string };
  ActiveRouteTracking: { scheduleId: string };
};

export type RootStackParamList = {
  Boot: undefined;
  Auth: undefined;
  PendingApproval: undefined;
  Main: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type MainDrawerScreenProps<T extends keyof MainDrawerParamList> = DrawerScreenProps<
  MainDrawerParamList,
  T
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

export type UsersStackScreenProps<T extends keyof UsersStackParamList> = NativeStackScreenProps<
  UsersStackParamList,
  T
>;

export type RoutesStackScreenProps<T extends keyof RoutesStackParamList> = NativeStackScreenProps<
  RoutesStackParamList,
  T
>;

export type SchedulesStackScreenProps<T extends keyof SchedulesStackParamList> =
  NativeStackScreenProps<SchedulesStackParamList, T>;

export type DriverSchedulesStackScreenProps<
  T extends keyof DriverSchedulesStackParamList,
> = NativeStackScreenProps<DriverSchedulesStackParamList, T>;
