import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";

import {
  signupSchema,
  type SignupFormValues,
} from "@/features/auth/domain/schemas";

import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthPasswordField } from "@/features/auth/presentation/components/AuthPasswordField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type SignupFormProps = {
  onSubmit: (values: SignupFormValues) => void;
  loading?: boolean;
};

export function SignupForm({ onSubmit, loading }: SignupFormProps) {
  const { control, handleSubmit, formState } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <View className="gap-6">
      {/* Intro */}      
      {/* Form Fields */}
      <View className="gap-5">
        {/* Full Name */}
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <AuthField
              label="Full Name"
              placeholder="Enter your full name"
              autoComplete="name"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.name?.message}
            />
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <AuthField
              label="Email Address"
              placeholder="you@company.com"
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.email?.message}
            />
          )}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <AuthPasswordField
              label="Password"
              placeholder="Create a secure password"
              autoComplete="password-new"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.password?.message}
            />
          )}
        />

        {/* Confirm Password */}
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <AuthPasswordField
              label="Confirm Password"
              placeholder="Re-enter your password"
              autoComplete="password-new"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.confirmPassword?.message}
            />
          )}
        />
      </View>

      {/* Submit */}
      <View className="pt-3">
        <AuthSubmitButton
          onPress={handleSubmit(onSubmit)}
          loading={loading}
        >
          Create Account
        </AuthSubmitButton>
      </View>
    </View>
  );
}