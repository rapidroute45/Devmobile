import type { User, UserRole, UserStatus } from "../types/user.types";

export function canManagePendingUsers(role: UserRole) {
  return role === "admin" || role === "dispatch-team";
}

export function canManageRoutes(role?: UserRole) {
  return role === "admin" || role === "dispatch-team";
}

export function canManageSchedules(role?: UserRole) {
  return role === "admin" || role === "dispatch-team";
}

export function isDriverRole(role?: UserRole) {
  return role === "driver" || role === "team-driver";
}

export function isDispatchManagerRole(role?: UserRole) {
  return role === "dispatch-team";
}

export function isUserStatus(value: unknown): value is UserStatus {
  return value === "PENDING" || value === "ACTIVE" || value === "REJECTED";
}

export function isUserRole(value: unknown): value is UserRole {
  return (
    value === "driver" ||
    value === "team-driver" ||
    value === "area-manager" ||
    value === "dispatch-team" ||
    value === "admin"
  );
}

export function normalizeUserId(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

/** Coerce loose API fields into our `User` shape (defensive for evolving backends). */
export function toUser(raw: Record<string, unknown>, extras?: Partial<User>): User {
  const id = normalizeUserId(raw.id ?? raw._id ?? raw.userId);
  const name = typeof raw.name === "string" ? raw.name : "";
  const email = typeof raw.email === "string" ? raw.email : "";
  const role = isUserRole(raw.role) ? raw.role : "driver";
  const status = isUserStatus(raw.status) ? raw.status : "PENDING";
  const shortRole = typeof raw.shortRole === "string" ? raw.shortRole : undefined;
  const emailVerified =
    typeof raw.emailVerified === "boolean" ? raw.emailVerified : undefined;
  const accountStatus =
    typeof extras?.accountStatus === "string"
      ? extras.accountStatus
      : typeof raw.accountStatus === "string"
        ? raw.accountStatus
        : status;
  const createdAt =
    typeof raw.createdAt === "string"
      ? raw.createdAt
      : raw.createdAt instanceof Date
        ? raw.createdAt.toISOString()
        : undefined;
  const driverId =
    typeof raw.driverId === "string"
      ? raw.driverId
      : typeof raw.driver_id === "string"
        ? raw.driver_id
        : undefined;
  const managerId =
    typeof raw.managerId === "string"
      ? raw.managerId
      : typeof raw.manager_id === "string"
        ? raw.manager_id
        : undefined;
  const profileImageUrl =
    typeof raw.profileImageUrl === "string"
      ? raw.profileImageUrl
      : typeof raw.profile_image_url === "string"
        ? raw.profile_image_url
        : typeof raw.avatarUrl === "string"
          ? raw.avatarUrl
          : undefined;

  return {
    id,
    name,
    email,
    role,
    status,
    shortRole,
    emailVerified,
    accountStatus: extras?.accountStatus ?? accountStatus,
    createdAt,
    driverId,
    managerId,
    profileImageUrl,
  };
}
