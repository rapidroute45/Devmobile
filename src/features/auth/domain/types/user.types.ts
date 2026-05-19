export type UserStatus = "PENDING" | "ACTIVE" | "REJECTED";

export type UserRole =
  | "driver"
  | "team-driver"
  | "area-manager"
  | "dispatch-team"
  | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  shortRole?: string;
  emailVerified?: boolean;
  accountStatus?: string;
  createdAt?: string;
  driverId?: string;
  managerId?: string;
  profileImageUrl?: string;
};

export type AuthSession = {
  user: User;
  token: string;
};

export type PendingUserDetail = {
  user: User;
  assignableRoles: UserRole[];
};
