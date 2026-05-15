import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { typography } from "@/shared/theme/typography";

type AppHeaderProps = {
  title?: string;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
};

export function AppHeader({
  title = "Dispatch App",
  onMenuPress,
  onProfilePress,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b border-slate-200/80 bg-white/95 px-4 pb-4"
      style={{ paddingTop: insets.top + 10 }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          {onMenuPress ? (
            <Pressable onPress={onMenuPress} className="rounded-lg p-2.5 active:bg-slate-100">
              <Ionicons name="menu" size={28} color="#334155" />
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
