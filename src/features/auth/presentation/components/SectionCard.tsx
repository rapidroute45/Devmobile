import type { PropsWithChildren } from "react";
import { View } from "react-native";

type SectionCardProps = PropsWithChildren<{
  className?: string;
}>;

/** White card container used across auth screens for visual consistency. */
export function SectionCard({ children, className }: SectionCardProps) {
  return (
    <View
      className={`rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200 ${className ?? ""}`}
    >
      {children}
    </View>
  );
}
