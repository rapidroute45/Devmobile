export const apiEndpoints = {
  health: "/health",
  signup: "/api/v1/auth/signup",
  verifyEmail: "/api/v1/auth/verify-email",
  login: "/api/v1/auth/login",
  me: "/api/v1/auth/me",
  forgotPassword: "/api/v1/auth/forgot-password",
  resetPassword: "/api/v1/auth/reset-password",
  pendingUsers: "/api/v1/auth/pending-users",
  pendingUser: (userId: string) => `/api/v1/auth/pending-users/${userId}`,
  approve: "/api/v1/auth/approve",
} as const;
