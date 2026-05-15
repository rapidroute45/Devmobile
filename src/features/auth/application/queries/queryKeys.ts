export const authQueryKeys = {
  pendingUsers: ["auth", "pending-users"] as const,
  pendingUserDetail: (userId: string) => ["auth", "pending-user", userId] as const,
};
