import * as SecureStore from "expo-secure-store";
import { STORAGE_KEYS } from "../constants";

export async function saveSecureItem(key: string, value: string) {
  await SecureStore.setItemAsync(key, value);
}

export async function readSecureItem(key: string) {
  return SecureStore.getItemAsync(key);
}

export async function deleteSecureItem(key: string) {
  await SecureStore.deleteItemAsync(key);
}

export async function persistAuthSession(token: string, userJson: string) {
  await saveSecureItem(STORAGE_KEYS.AUTH_TOKEN, token);
  await saveSecureItem(STORAGE_KEYS.AUTH_USER, userJson);
}

export async function clearAuthSession() {
  await deleteSecureItem(STORAGE_KEYS.AUTH_TOKEN);
  await deleteSecureItem(STORAGE_KEYS.AUTH_USER);
}

export async function readAuthSessionFromStorage(): Promise<{
  token: string | null;
  userJson: string | null;
}> {
  const [token, userJson] = await Promise.all([
    readSecureItem(STORAGE_KEYS.AUTH_TOKEN),
    readSecureItem(STORAGE_KEYS.AUTH_USER),
  ]);
  return { token, userJson };
}
