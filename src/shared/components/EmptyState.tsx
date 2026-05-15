import { View } from "react-native";
import { AppText } from "@/shared/ui/AppText";

type EmptyStateProps = {
  title: string;
  description?: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <View className="items-center justify-center px-6 py-20">
      <AppText variant="subtitle" className="text-center">
        {title}
      </AppText>
      {description ? (
        <AppText variant="muted" className="mt-3 text-center">
          {description}
        </AppText>
      ) : null}
    </View>
  );
}
