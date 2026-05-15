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

export type MainDrawerParamList = {
  Home: undefined;
  Profile: undefined;
  PendingUsers: undefined;
  ChangePasswordRequest: undefined;
  ChangePasswordOtp: { email: string };
  ChangePasswordNew: { email: string; otp: string };
};

export type UsersStackParamList = {
  PendingUsersList: undefined;
  PendingUserDetail: { userId: string };
};

export type RootStackParamList = {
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

export type UsersStackScreenProps<T extends keyof UsersStackParamList> = NativeStackScreenProps<
  UsersStackParamList,
  T
>;
