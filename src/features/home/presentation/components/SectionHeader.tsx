import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { typography } from "@/shared/theme/typography";

type SectionHeaderProps = {
  title: string;
  onViewAllPress?: () => void;
};

export function SectionHeader({ title, onViewAllPress }: SectionHeaderProps) {
  return (
    <View className="mb-3 flex-row items-center justify-between">
      <Text className={typography.cardTitle}>{title}</Text>
      {onViewAllPress ? (
        <Pressable
          onPress={onViewAllPress}
          style={styles.viewAllPressable}
          accessibilityRole="button"
        >
          <Text className="text-base font-semibold text-blue-600">View All</Text>
          <Ionicons name="chevron-forward" size={18} color="#2563eb" />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  viewAllPressable: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
});
