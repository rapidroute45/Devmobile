import { Platform } from "react-native";

/** Default API host for physical Android devices: set EXPO_PUBLIC_API_HOST in .env if needed. */
const DEV_HOST =
  process.env.EXPO_PUBLIC_API_HOST ??
  (Platform.OS === "android" ? "10.0.2.2" : "localhost");

export const API_BASE_URL = `http://${DEV_HOST}:4000`;

export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  AUTH_USER: "auth_user",
} as const;
