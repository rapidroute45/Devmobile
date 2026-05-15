import type { PropsWithChildren } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { layout, typography } from "@/shared/theme/typography";

type AppButtonProps = PropsWithChildren<{
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost" | "brand";
  disabled?: boolean;
  className?: string;
}>;

export function AppButton({
  children,
  onPress,
  loading,
  variant = "primary",
  disabled,
  className,
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  const rounding = variant === "brand" ? "rounded-2xl" : "rounded-xl";
  const styles =
    variant === "primary"
      ? "bg-slate-900 active:bg-slate-800"
      : variant === "brand"
        ? "bg-indigo-500 active:bg-indigo-600"
        : variant === "secondary"
          ? "bg-white border border-slate-200 active:bg-slate-100"
          : "bg-transparent";

  const textColor =
    variant === "primary" || variant === "brand" ? "text-white" : "text-slate-900";

  const spinnerColor = variant === "primary" || variant === "brand" ? "#ffffff" : "#0f172a";

  return (
    <Pressable
      className={`${layout.buttonMinHeight} items-center justify-center ${layout.buttonPadding} ${rounding} ${styles} ${isDisabled ? "opacity-50" : ""} ${className ?? ""}`}
      onPress={onPress}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <Text className={`${typography.button} ${textColor}`}>{children}</Text>
      )}
    </Pressable>
  );
}
