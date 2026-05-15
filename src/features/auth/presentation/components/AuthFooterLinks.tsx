import { Pressable, Text, View } from "react-native";
import { typography } from "@/shared/theme/typography";

type LinkConfig = {
  label: string;
  onPress: () => void;
};

type AuthFooterLinksProps = {
  alternateLink?: LinkConfig;
  secondaryLink?: LinkConfig;
};

export function AuthFooterLinks({ alternateLink, secondaryLink }: AuthFooterLinksProps) {
  if (!alternateLink && !secondaryLink) return null;

  return (
    <View className="mt-6 items-center gap-2">
      {alternateLink ? (
        <Pressable onPress={alternateLink.onPress} className="py-2.5">
          <Text className={`text-center ${typography.linkSecondary}`}>{alternateLink.label}</Text>
        </Pressable>
      ) : null}
      {secondaryLink ? (
        <Pressable onPress={secondaryLink.onPress} className="py-2">
          <Text className={`text-center ${typography.link}`}>{secondaryLink.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
