import { io, type Socket } from "socket.io-client";
import { API_BASE_URL } from "@/core/constants";
import { getAuthTokenForApi } from "@/core/api/authBridge";

let socket: Socket | null = null;

function buildSocket(token: string): Socket {
  return io(API_BASE_URL, {
    autoConnect: true,
    transports: ["websocket"],
    auth: { token },
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  });
}

/** Lazily initializes (or returns) the shared schedule realtime socket. */
export function getRealtimeSocket(): Socket | null {
  const token = getAuthTokenForApi();
  if (!token) return null;

  if (!socket) {
    socket = buildSocket(token);
    return socket;
  }

  const currentToken = socket.auth as { token?: string } | undefined;
  if (currentToken?.token !== token) {
    socket.disconnect();
    socket = buildSocket(token);
  }
  return socket;
}

/** Tear-down used on logout so the next session starts fresh. */
export function disconnectRealtimeSocket() {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}
