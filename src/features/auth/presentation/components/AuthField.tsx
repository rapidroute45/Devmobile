import type { TextInputProps } from "react-native";
import { Text, TextInput, View } from "react-native";
import {
  authErrorClassName,
  authFieldSpacing,
  authInputClassName,
  authLabelClassName,
  placeholderColor,
} from "@/features/auth/presentation/components/authSizing";

type AuthFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function AuthField({ label, error, className, ...rest }: AuthFieldProps) {
  return (
    <View className={authFieldSpacing}>
      <Text className={authLabelClassName}>{label}</Text>
      <TextInput
        className={`${authInputClassName} ${error ? "border-red-300" : "border-slate-200"} ${className ?? ""}`}
        placeholderTextColor={placeholderColor}
        {...rest}
      />
      {error ? <Text className={authErrorClassName}>{error}</Text> : null}
    </View>
  );
}
