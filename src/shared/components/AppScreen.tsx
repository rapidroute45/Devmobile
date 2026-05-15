import type { PropsWithChildren } from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type AppScreenProps = PropsWithChildren<{
  className?: string;
}>;

/** App shell background used on authenticated screens. */
export function AppScreen({ children, className }: AppScreenProps) {
  return (
    <View className={`flex-1 ${className ?? ""}`}>
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#eef2ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
      />
      {children}
    </View>
  );
}
