import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  SignupFormValues,
  VerifyEmailFormValues,
} from "@/features/auth/domain/schemas";
import type { ApproveUserFormValues } from "@/features/auth/domain/schemas/approveUser.schema";
import type { AuthSession } from "@/features/auth/domain/types/user.types";
import {
  extractApiMessage,
  mapAuthSessionPayload,
  mapMePayload,
  mapPendingUsersPayload,
  mapSingleUserPayload,
} from "@/features/auth/infrastructure/auth.mapper";

export type SignupOtpSentResult = {
  email: string;
  message: string;
};

export const authService = {
  /** Registers the user; backend sends OTP to email (no session yet). */
  async signup(input: SignupFormValues): Promise<SignupOtpSentResult> {
    const { confirmPassword: _confirm, ...payload } = input;
    const { data } = await api.post(apiEndpoints.signup, payload);
    const message =
      extractApiMessage(data) ?? "OTP sent to your email. Check your inbox for the 6-digit code.";
    return { email: input.email, message };
  },

  async verifyEmail(input: VerifyEmailFormValues): Promise<string> {
    const { data } = await api.post(apiEndpoints.verifyEmail, {
      email: input.email,
      otp: input.otp,
    });
    return extractApiMessage(data) ?? "Email verified. You can sign in once an admin approves your account.";
  },

  async fetchMe() {
    const { data } = await api.get(apiEndpoints.me);
    return mapMePayload(data);
  },

  async login(input: LoginFormValues): Promise<AuthSession> {
    const { data } = await api.post(apiEndpoints.login, input);
    const session = mapAuthSessionPayload(data);
    if (!session.token) {
      throw new Error("Login succeeded but no token was returned.");
    }
    if (session.user.status === "REJECTED") {
      throw new Error(
        "Your account has been rejected. Please contact support if you think this is a mistake."
      );
    }
    return { user: session.user, token: session.token };
  },

  async forgotPassword(input: ForgotPasswordFormValues): Promise<string> {
    const { data } = await api.post(apiEndpoints.forgotPassword, { email: input.email });
    return extractApiMessage(data) ?? "If an account exists for this email, you will receive a reset code.";
  },

  async resetPassword(input: {
    email: string;
    otp: string;
    password: string;
  }): Promise<string> {
    const { data } = await api.post(apiEndpoints.resetPassword, {
      email: input.email,
      otp: input.otp,
      password: input.password,
    });
    return extractApiMessage(data) ?? "Password has been reset successfully.";
  },

  async fetchPendingUsers() {
    const { data } = await api.get(apiEndpoints.pendingUsers);
    return mapPendingUsersPayload(data);
  },

  async fetchPendingUserById(userId: string) {
    const { data } = await api.get(apiEndpoints.pendingUser(userId));
    return mapSingleUserPayload(data);
  },

  async approveUser(input: ApproveUserFormValues) {
    const { data } = await api.patch(apiEndpoints.approve, input);
    return data;
  },
};
