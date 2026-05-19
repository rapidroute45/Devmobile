import { Text, View } from "react-native";
import { AppScreen } from "@/shared/components/AppScreen";
import { typography } from "@/shared/theme/typography";

type PlaceholderTabScreenProps = {
  title: string;
  description: string;
};

export function PlaceholderTabScreen({ title, description }: PlaceholderTabScreenProps) {
  return (
    <AppScreen className="flex-1">
      <View className="flex-1 items-center justify-center px-8">
        <Text className={typography.pageTitle}>{title}</Text>
        <Text className={`mt-4 text-center ${typography.muted}`}>{description}</Text>
      </View>
    </AppScreen>
  );
}
