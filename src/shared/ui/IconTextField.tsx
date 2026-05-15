import type { ComponentProps } from "react";
import { useState } from "react";
import type { TextInputProps } from "react-native";
import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "@/shared/ui/AppText";
import { layout, placeholderColor, typography } from "@/shared/theme/typography";

type IconName = ComponentProps<typeof Ionicons>["name"];

type IconTextFieldProps = Omit<TextInputProps, "style"> & {
  icon: IconName;
  error?: string;
  /** When true, shows eye toggle instead of static right icon. */
  showPasswordToggle?: boolean;
};

export function IconTextField({
  icon,
  error,
  secureTextEntry,
  showPasswordToggle,
  className,
  ...rest
}: IconTextFieldProps) {
  const [hidden, setHidden] = useState(true);
  const secure = showPasswordToggle ? hidden : Boolean(secureTextEntry);

  return (
    <View className={layout.fieldGap}>
      <View
        className={`flex-row items-center rounded-xl border border-gray-100 bg-white px-3 shadow-sm ${layout.inputMinHeight} ${error ? "border-red-200" : ""}`}
      >
        <Ionicons name={icon} size={24} color="#9ca3af" style={{ marginRight: 10 }} />
        <TextInput
          className={`flex-1 py-3 ${typography.input} ${className ?? ""}`}
          placeholderTextColor={placeholderColor}
          secureTextEntry={secure}
          {...rest}
        />
        {showPasswordToggle ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={12}
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
          >
            <Ionicons name={hidden ? "eye-off-outline" : "eye-outline"} size={24} color="#9ca3af" />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="error" className="mt-2 px-1">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
