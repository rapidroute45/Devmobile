import type { PropsWithChildren } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import {
  authHeroCopy,
  type AuthMarketingMode,
} from "@/features/auth/presentation/components/authTheme";

import { AuthFooterLinks } from "@/features/auth/presentation/components/AuthFooterLinks";
import { typography } from "@/shared/theme/typography";

type AuthMarketingLayoutProps = PropsWithChildren<{
  mode: AuthMarketingMode;
  formTitle: string;
  formSubtitle: string;
  compactHero?: boolean;
  onBack?: () => void;
  alternateLink?: {
    label: string;
    onPress: () => void;
  };
  secondaryLink?: {
    label: string;
    onPress: () => void;
  };
}>;

export function AuthMarketingLayout({
  mode,
  formTitle,
  formSubtitle,
  compactHero = true,
  children,
  alternateLink,
  secondaryLink,
}: AuthMarketingLayoutProps) {
  const hero = authHeroCopy[mode];

  return (
    <View className="flex-1 bg-stone-100">
      {/* Background Gradient */}
      <LinearGradient
        colors={["#f8fafc", "#eef2ff", "#e0f2fe"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      <SafeAreaView className="flex-1" edges={["top", "left", "right"]}>
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 12,
              paddingBottom: 32,
            }}
          >
            {/* Main Card */}
            <View className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/90 shadow-xl shadow-slate-200/50">
              
              {/* HERO SECTION */}
              <LinearGradient
                colors={["#e0e7ff", "#f5f3ff", "#e0f2fe"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  paddingHorizontal: 24,
                  paddingTop: compactHero ? 24 : 34,
                  paddingBottom: compactHero ? 24 : 34,
                }}
              >
                {/* Badge */}
                <View className="items-center">
                  <View className="rounded-full border border-indigo-300/60 bg-white/70 px-5 py-2 shadow-sm">
                    <Text className={typography.badge}>{hero.badge}</Text>
                  </View>
                </View>

                {/* Heading */}
                <Text className={`mt-5 ${typography.heroTitle}`}>{hero.heading}</Text>

                {/* Body / Footer */}
                {!compactHero ? (
                  <>
                    <Text className={`mt-4 ${typography.heroBody}`}>{hero.body}</Text>

                    {/* Info Card */}
                    <View className="mt-6 rounded-2xl border border-indigo-200/70 bg-white/70 px-4 py-4">
                      <View className="flex-row items-center gap-3">
                        <View className="h-11 w-11 items-center justify-center rounded-full bg-indigo-100">
                          <Ionicons
                            name="shield-checkmark-outline"
                            size={22}
                            color="#4f46e5"
                          />
                        </View>

                        <Text className={`flex-1 ${typography.heroFooter}`}>{hero.footer}</Text>
                      </View>
                    </View>
                  </>
                ) : (
                  <View className="mt-6 flex-row items-center rounded-2xl border border-white/60 bg-white/60 px-4 py-3">
                    <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={20}
                        color="#4f46e5"
                      />
                    </View>

                    <Text className={`flex-1 ${typography.heroFooter}`}>{hero.footer}</Text>
                  </View>
                )}
              </LinearGradient>

              {/* FORM SECTION */}
              <View className="bg-white px-6 pb-7 pt-6">
                <Text className={typography.pageTitle}>{formTitle}</Text>

                <Text className={`mt-3 ${typography.muted}`}>{formSubtitle}</Text>

                <View className="mt-7">
                  {children}
                </View>

                {/* Footer Links */}
                <View className="mt-6">
                  <AuthFooterLinks
                    alternateLink={alternateLink}
                    secondaryLink={secondaryLink}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}