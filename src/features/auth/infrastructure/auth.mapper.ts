import type { PendingUserDetail, User } from "../domain/types/user.types";
import { isUserRole, toUser } from "../domain/models/user.model";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Success message from `{ message: "..." }` style API envelopes. */
export function extractApiMessage(payload: unknown): string | undefined {
  if (!isRecord(payload)) return undefined;
  if (typeof payload.message === "string") return payload.message;
  if (isRecord(payload.data) && typeof payload.data.message === "string") {
    return payload.data.message as string;
  }
  return undefined;
}

/** Many backends wrap payloads as `{ data: T }` — unwrap when present. */
export function unwrapPayload<T>(payload: unknown): T {
  if (isRecord(payload) && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

function readTokenFromRecord(obj: Record<string, unknown>): string {
  if (typeof obj.token === "string") return obj.token;
  if (typeof obj.accessToken === "string") return obj.accessToken;
  return "";
}

/**
 * Supports common auth response shapes:
 * - `{ token, user }` at root
 * - `{ token, data: { user, ... } }` (token sibling of `data`)
 * - `{ data: { token, user } }`
 */
export function mapAuthSessionPayload(payload: unknown): { user: User; token: string } {
  if (!isRecord(payload)) {
    throw new Error("Invalid login response");
  }

  let token = readTokenFromRecord(payload);
  let userRaw: unknown = isRecord(payload.user) ? payload.user : undefined;

  if (isRecord(payload.data)) {
    const data = payload.data as Record<string, unknown>;
    if (!token) token = readTokenFromRecord(data);
    if (!isRecord(userRaw) && isRecord(data.user)) {
      userRaw = data.user;
    }
  }

  if (!isRecord(userRaw)) {
    const inner = unwrapPayload<Record<string, unknown>>(payload);
    if (isRecord(inner)) {
      if (!token) token = readTokenFromRecord(inner);
      if (isRecord(inner.user)) userRaw = inner.user;
      else if ("id" in inner || "_id" in inner) userRaw = inner;
    }
  }

  if (!isRecord(userRaw)) {
    throw new Error("Invalid login response: missing user");
  }

  let accountStatus: string | undefined;
  if (isRecord(payload.data) && typeof payload.data.accountStatus === "string") {
    accountStatus = payload.data.accountStatus;
  }

  return {
    token,
    user: toUser(userRaw, { accountStatus }),
  };
}

/** GET /auth/me — refresh profile for Home / Profile screens. */
export function mapMePayload(payload: unknown): User {
  if (!isRecord(payload)) {
    throw new Error("Invalid profile response");
  }

  const body = isRecord(payload.data) ? (payload.data as Record<string, unknown>) : payload;
  const accountStatus =
    typeof body.accountStatus === "string" ? body.accountStatus : undefined;

  if (isRecord(body.user)) {
    return toUser(body.user, { accountStatus });
  }

  return toUser(body, { accountStatus });
}

export function mapPendingUsersPayload(payload: unknown): User[] {
  const body = unwrapPayload<unknown>(payload);

  const list = Array.isArray(body)
    ? body.filter(isRecord)
    : isRecord(body) && Array.isArray(body.users)
      ? body.users.filter(isRecord)
      : isRecord(body) && Array.isArray(body.pendingUsers)
        ? body.pendingUsers.filter(isRecord)
        : [];

  return list.map((item) => toUser(item)).filter((u) => u.status === "PENDING");
}

export function mapSingleUserPayload(payload: unknown): PendingUserDetail {
  const body = unwrapPayload<unknown>(payload);
  if (!isRecord(body)) {
    throw new Error("Invalid user response");
  }

  const userRaw = isRecord(body.user) ? body.user : body;
  const roles = Array.isArray(body.assignableRoles)
    ? body.assignableRoles.filter(isUserRole)
    : [];

  return {
    user: toUser(userRaw),
    assignableRoles: roles.length > 0 ? roles : ["driver"],
  };
}
