import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { placeholderColor, typography } from "@/shared/theme/typography";

type RouteSearchBarProps = {
  routeNumber: string;
  routeName: string;
  onRouteNumberChange: (value: string) => void;
  onRouteNameChange: (value: string) => void;
};

type SearchFieldProps = {
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
};

function SearchField({
  icon,
  placeholder,
  value,
  onChangeText,
  autoCapitalize = "none",
}: SearchFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`flex-row items-center rounded-2xl border bg-slate-50 px-4 ${
        focused ? "border-blue-400 bg-white" : "border-slate-200"
      }`}
    >
      <View
        className={`mr-3 h-9 w-9 items-center justify-center rounded-xl ${
          focused ? "bg-blue-50" : "bg-white"
        }`}
      >
        <Ionicons name={icon} size={18} color={focused ? "#2563eb" : "#64748b"} />
      </View>
      <TextInput
        className={`flex-1 py-3.5 ${typography.input}`}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
      />
    </View>
  );
}

export function RouteSearchBar({
  routeNumber,
  routeName,
  onRouteNumberChange,
  onRouteNameChange,
}: RouteSearchBarProps) {
  return (
    <View className="rounded-[22px] border border-slate-100 bg-white p-4 shadow-md shadow-slate-200/60">
      <View className="mb-3 flex-row items-center gap-2">
        <Ionicons name="search-outline" size={18} color="#2563eb" />
        <Text className="text-base font-bold text-slate-900">Search routes</Text>
      </View>
      <View className="gap-3">
        <SearchField
          icon="pricetag-outline"
          placeholder="Search by route number"
          value={routeNumber}
          onChangeText={onRouteNumberChange}
          autoCapitalize="characters"
        />
        <SearchField
          icon="document-text-outline"
          placeholder="Search by route name"
          value={routeName}
          onChangeText={onRouteNameChange}
          autoCapitalize="words"
        />
      </View>
    </View>
  );
}
