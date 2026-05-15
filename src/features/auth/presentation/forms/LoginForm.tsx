import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";

import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/domain/schemas";

import { AuthField } from "@/features/auth/presentation/components/AuthField";
import { AuthPasswordField } from "@/features/auth/presentation/components/AuthPasswordField";
import { AuthSubmitButton } from "@/features/auth/presentation/components/AuthSubmitButton";

type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void;
  loading?: boolean;
};

export function LoginForm({ onSubmit, loading }: LoginFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const renderEmailField = ({ field }: any) => (
    <AuthField
      label="Email Address"
      placeholder="you@company.com"
      autoCapitalize="none"
      keyboardType="email-address"
      autoComplete="email"
      value={field.value}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      error={errors.email?.message}
    />
  );

  const renderPasswordField = ({ field }: any) => (
    <AuthPasswordField
      label="Password"
      placeholder="Enter your password"
      autoComplete="password"
      value={field.value}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      error={errors.password?.message}
    />
  );

  return (
    <View className="gap-6">
      {/* Header Text */}
     

      {/* Form Fields */}
      <View className="gap-5">
        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={renderEmailField}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={renderPasswordField}
        />
      </View>

      {/* Submit */}
      <View className="pt-3">
        <AuthSubmitButton
          onPress={handleSubmit(onSubmit)}
          loading={loading}
        >
          Sign In
        </AuthSubmitButton>
      </View>
    </View>
  );
}