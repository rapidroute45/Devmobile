import { create } from "zustand";
import { registerAuthApiBridge } from "@/core/api/authBridge";
import { disconnectRealtimeSocket } from "@/core/realtime/socketClient";
import {
  clearAuthSession,
  persistAuthSession,
  readAuthSessionFromStorage,
} from "@/core/storage/secureStorage";
import type { User } from "@/features/auth/domain/types/user.types";

type AuthState = {
  user: User | null;
  token: string | null;
  /** True once we finish reading SecureStore on launch. */
  isHydrated: boolean;
  isAuthenticated: boolean;
  login: (user: User, token: string) => Promise<void>;
  setUser: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isHydrated: false,
  isAuthenticated: false,

  login: async (user, token) => {
    await persistAuthSession(token, JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },

  setUser: async (user) => {
    const token = get().token;
    if (token) {
      await persistAuthSession(token, JSON.stringify(user));
    }
    set({ user });
  },

  logout: async () => {
    disconnectRealtimeSocket();
    await clearAuthSession();
    set({ user: null, token: null, isAuthenticated: false });
  },

  restoreSession: async () => {
    try {
      const { token, userJson } = await readAuthSessionFromStorage();
      if (token && userJson) {
        const user = JSON.parse(userJson) as User;
        if (user.status === "REJECTED") {
          await clearAuthSession();
          set({ user: null, token: null, isAuthenticated: false });
        } else {
          set({ user, token, isAuthenticated: true });
        }
      } else {
        set({ user: null, token: null, isAuthenticated: false });
      }
    } catch {
      set({ user: null, token: null, isAuthenticated: false });
    } finally {
      set({ isHydrated: true });
    }
  },
}));

registerAuthApiBridge({
  getToken: () => useAuthStore.getState().token,
  onUnauthorized: async () => {
    await useAuthStore.getState().logout();
  },
});
