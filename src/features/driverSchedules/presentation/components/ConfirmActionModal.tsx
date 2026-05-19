import { ActivityIndicator, Modal, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { typography } from "@/shared/theme/typography";

type ConfirmActionModalProps = {
  visible: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: "primary" | "danger" | "success";
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

const toneClasses: Record<NonNullable<ConfirmActionModalProps["tone"]>, {
  button: string;
  iconBg: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
}> = {
  primary: {
    button: "bg-blue-600 active:bg-blue-700",
    iconBg: "bg-blue-50",
    icon: "alert-circle-outline",
    iconColor: "#2563eb",
  },
  danger: {
    button: "bg-red-600 active:bg-red-700",
    iconBg: "bg-red-50",
    icon: "warning-outline",
    iconColor: "#dc2626",
  },
  success: {
    button: "bg-emerald-600 active:bg-emerald-700",
    iconBg: "bg-emerald-50",
    icon: "checkmark-circle-outline",
    iconColor: "#059669",
  },
};

export function ConfirmActionModal({
  visible,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "primary",
  loading,
  onConfirm,
  onClose,
}: ConfirmActionModalProps) {
  const palette = toneClasses[tone];

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 items-center justify-center bg-black/45 px-6" onPress={onClose}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          className="w-full max-w-md rounded-[24px] bg-white p-6"
        >
          <View className={`mb-4 h-14 w-14 items-center justify-center rounded-2xl ${palette.iconBg}`}>
            <Ionicons name={palette.icon} size={28} color={palette.iconColor} />
          </View>
          <Text className={typography.cardTitle}>{title}</Text>
          <Text className={`mt-2 ${typography.muted}`}>{description}</Text>

          <View className="mt-6 flex-row gap-3">
            <Pressable
              onPress={onClose}
              disabled={loading}
              className="flex-1 items-center rounded-2xl border border-slate-200 bg-white py-3.5 active:bg-slate-100"
            >
              <Text className="text-base font-bold text-slate-700">{cancelLabel}</Text>
            </Pressable>
            <Pressable
              onPress={onConfirm}
              disabled={loading}
              className={`flex-1 items-center rounded-2xl py-3.5 ${palette.button} ${loading ? "opacity-70" : ""}`}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text className="text-base font-bold text-white">{confirmLabel}</Text>
              )}
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
