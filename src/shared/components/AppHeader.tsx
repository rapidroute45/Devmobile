import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { typography } from "@/shared/theme/typography";

type AppHeaderProps = {
  title?: string;
  onMenuPress?: () => void;
  onBackPress?: () => void;
  onProfilePress?: () => void;
};

export function AppHeader({
  title = "Dispatch App",
  onMenuPress,
  onBackPress,
  onProfilePress,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const leadingAction = onBackPress ?? onMenuPress;
  const leadingIcon = onBackPress ? "chevron-back" : "menu";

  return (
    <View
      className="border-b border-slate-200/80 bg-white/95 px-4 pb-4"
      style={{ paddingTop: insets.top + 10 }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          {leadingAction ? (
            <Pressable
              onPress={leadingAction}
              className="rounded-lg p-2.5 active:bg-slate-100"
              accessibilityLabel={onBackPress ? "Go back" : "Open menu"}
            >
              <Ionicons name={leadingIcon} size={28} color="#334155" />
            </Pressable>
          ) : null}
          <Text className={typography.headerTitle}>{title}</Text>
        </View>
        {onProfilePress ? (
          <Pressable
            onPress={onProfilePress}
            className="rounded-full bg-indigo-50 p-2.5 active:bg-indigo-100"
            accessibilityLabel="Open profile"
          >
            <Ionicons name="person-circle-outline" size={32} color="#4f46e5" />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
