import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppButton } from "@/shared/ui/AppButton";
import { typography } from "@/shared/theme/typography";

type RoutesEmptyStateProps = {
  onAddPress: () => void;
  title?: string;
  description?: string;
};

export function RoutesEmptyState({
  onAddPress,
  title = "No routes available",
  description = "Create your first route to start organizing deliveries.",
}: RoutesEmptyStateProps) {
  return (
    <View className="items-center px-6 py-14">
      <View className="h-20 w-20 items-center justify-center rounded-3xl bg-blue-50">
        <Ionicons name="map-outline" size={40} color="#2563eb" />
      </View>
      <Text className={`mt-6 text-center ${typography.cardTitle}`}>{title}</Text>
      <Text className={`mt-2 text-center ${typography.muted}`}>{description}</Text>
      <View className="mt-8 w-full max-w-xs">
        <AppButton variant="brand" onPress={onAddPress}>
          Add route
        </AppButton>
      </View>
    </View>
  );
}
