export type AuthMarketingMode = "login" | "signup" | "verify" | "forgot" | "otp" | "reset";

export const authHeroCopy = {
  login: {
    badge: "Global Expansion Intl Inc",
    heading: "Welcome back",
    body: "Sign in to access your account and manage your workspace securely.",
    footer: "Standard secure login.",
  },
  signup: {
    badge: "Global Expansion Intl Inc",
    heading: "Start your journey",
    body: "Create an account to join the dispatch team. We will verify your email before admin approval.",
    footer: "Enterprise account registration.",
  },
  verify: {
    badge: "Global Expansion Intl Inc",
    heading: "Verify your email",
    body: "Enter the 6-digit code we sent to your inbox. Your account stays pending until an admin approves it.",
    footer: "Code expires in 10 minutes.",
  },
  forgot: {
    badge: "Global Expansion Intl Inc",
    heading: "Reset access",
    body: "Enter your email and we will send a 6-digit code if an account exists.",
    footer: "Secure password recovery.",
  },
  otp: {
    badge: "Global Expansion Intl Inc",
    heading: "Enter your code",
    body: "Check your email for the 6-digit reset code, then continue to set a new password.",
    footer: "Code expires in 10 minutes.",
  },
  reset: {
    badge: "Global Expansion Intl Inc",
    heading: "New password",
    body: "Choose a strong password for your dispatch account.",
    footer: "Standard secure login.",
  },
} as const;
