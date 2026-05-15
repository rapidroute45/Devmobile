import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/application/store/authStore";

/** Loads token + user from SecureStore once on app start. */
export function useAuthBootstrap() {
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);
}
