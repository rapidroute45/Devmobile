import { useState } from "react";
import type { TextInputProps } from "react-native";
import { Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  authErrorClassName,
  authFieldSpacing,
  authInputClassName,
  authLabelClassName,
  placeholderColor,
} from "@/features/auth/presentation/components/authSizing";

type AuthPasswordFieldProps = Omit<TextInputProps, "secureTextEntry"> & {
  label: string;
  error?: string;
};

export function AuthPasswordField({ label, error, className, ...rest }: AuthPasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View className={authFieldSpacing}>
      <Text className={authLabelClassName}>{label}</Text>
      <View className="relative justify-center">
        <TextInput
          className={`${authInputClassName} pr-14 ${error ? "border-red-300" : "border-slate-200"} ${className ?? ""}`}
          placeholderTextColor={placeholderColor}
          secureTextEntry={!visible}
          {...rest}
        />
        <Pressable
          onPress={() => setVisible((v) => !v)}
          style={{ position: "absolute", right: 14, top: 0, bottom: 0, justifyContent: "center" }}
          hitSlop={12}
          accessibilityLabel={visible ? "Hide password" : "Show password"}
        >
          <Ionicons
            name={visible ? "eye-off-outline" : "eye-outline"}
            size={24}
            color="#64748b"
          />
        </Pressable>
      </View>
      {error ? <Text className={authErrorClassName}>{error}</Text> : null}
    </View>
  );
}
