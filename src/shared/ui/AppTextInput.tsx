import type { TextInputProps } from "react-native";
import { TextInput, View } from "react-native";
import { AppText } from "@/shared/ui/AppText";
import { layout, placeholderColor, typography } from "@/shared/theme/typography";

type AppTextInputProps = TextInputProps & {
  label: string;
  error?: string;
};

export function AppTextInput({ label, error, className, ...rest }: AppTextInputProps) {
  return (
    <View className={layout.fieldGap}>
      <AppText variant="label" className="mb-2">
        {label}
      </AppText>
      <TextInput
        className={`rounded-xl border border-slate-200 bg-white ${layout.inputPadding} ${layout.inputMinHeight} ${typography.input} ${className ?? ""}`}
        placeholderTextColor={placeholderColor}
        {...rest}
      />
      {error ? (
        <AppText variant="error" className="mt-2">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
