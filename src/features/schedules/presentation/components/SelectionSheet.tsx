import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { placeholderColor, typography } from "@/shared/theme/typography";

export type SelectionSheetItem = {
  id: string;
  title: string;
  subtitle?: string;
  meta?: string;
};

type SelectionSheetProps = {
  visible: boolean;
  title: string;
  items: SelectionSheetItem[];
  selectedId?: string;
  loading?: boolean;
  searchPlaceholder?: string;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export function SelectionSheet({
  visible,
  title,
  items,
  selectedId,
  loading,
  searchPlaceholder = "Search…",
  onClose,
  onSelect,
}: SelectionSheetProps) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.meta?.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      <View
        className="max-h-[80%] rounded-t-[28px] bg-white px-5 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View className="mb-4 flex-row items-center justify-between">
          <Text className={typography.cardTitle}>{title}</Text>
          <Pressable onPress={onClose} className="rounded-full bg-slate-100 p-2">
            <Ionicons name="close" size={22} color="#64748b" />
          </Pressable>
        </View>

        <View className="mb-4 flex-row items-center rounded-2xl border border-slate-200 bg-slate-50 px-4">
          <Ionicons name="search-outline" size={18} color="#64748b" />
          <TextInput
            className={`ml-2 flex-1 py-3 ${typography.input}`}
            placeholder={searchPlaceholder}
            placeholderTextColor={placeholderColor}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {loading ? (
          <View className="items-center py-12">
            <ActivityIndicator color="#2563eb" size="large" />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {filtered.map((item) => {
              const selected = item.id === selectedId;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => {
                    onSelect(item.id);
                    onClose();
                    setQuery("");
                  }}
                  className={`mb-3 rounded-2xl border p-4 ${
                    selected ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white"
                  }`}
                >
                  <Text className="text-base font-bold text-slate-900">{item.title}</Text>
                  {item.subtitle ? (
                    <Text className={`mt-1 ${typography.caption}`}>{item.subtitle}</Text>
                  ) : null}
                  {item.meta ? (
                    <Text className={`mt-1 ${typography.caption}`}>{item.meta}</Text>
                  ) : null}
                </Pressable>
              );
            })}
            {filtered.length === 0 ? (
              <Text className={`py-8 text-center ${typography.muted}`}>No results found</Text>
            ) : null}
          </ScrollView>
        )}
      </View>
    </Modal>
  );
}
