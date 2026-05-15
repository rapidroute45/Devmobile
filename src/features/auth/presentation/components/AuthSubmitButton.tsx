import { ActivityIndicator, Pressable, Text } from "react-native";
import { layout, typography } from "@/shared/theme/typography";

type AuthSubmitButtonProps = {
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  children: string;
};

export function AuthSubmitButton({ onPress, loading, disabled, children }: AuthSubmitButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`${layout.buttonMinHeight} w-full items-center justify-center rounded-xl bg-indigo-500 ${layout.buttonPadding} shadow-md shadow-indigo-200/60 ${
        isDisabled ? "opacity-60" : "active:opacity-90"
      }`}
    >
      {loading ? (
        <ActivityIndicator color="#fafaf9" />
      ) : (
        <Text className={`${typography.button} text-stone-50`}>{children}</Text>
      )}
    </Pressable>
  );
}
