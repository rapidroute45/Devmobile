import type { TextProps } from "react-native";
import { Text } from "react-native";
import { typography } from "@/shared/theme/typography";

export type AppTextVariant =
  | "pageTitle"
  | "sectionTitle"
  | "cardTitle"
  | "subtitle"
  | "title"
  | "body"
  | "bodyLarge"
  | "label"
  | "caption"
  | "muted"
  | "link"
  | "linkSecondary"
  | "error";

const variantClass: Record<AppTextVariant, string> = {
  pageTitle: typography.pageTitle,
  sectionTitle: typography.sectionTitle,
  cardTitle: typography.cardTitle,
  subtitle: typography.subtitle,
  /** @deprecated alias for sectionTitle — prefer sectionTitle or cardTitle */
  title: typography.sectionTitle,
  body: typography.body,
  bodyLarge: typography.bodyLarge,
  label: typography.label,
  caption: typography.caption,
  muted: typography.muted,
  link: typography.link,
  linkSecondary: typography.linkSecondary,
  error: typography.error,
};

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
};

export function AppText({ variant = "body", className, ...rest }: AppTextProps) {
  return <Text className={`${variantClass[variant]} ${className ?? ""}`} {...rest} />;
}
