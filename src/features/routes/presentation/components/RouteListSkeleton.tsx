import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

function SkeletonBlock({ className }: { className: string }) {
  const opacity = useSharedValue(0.45);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(1, { duration: 700 }), withTiming(0.45, { duration: 700 })),
      -1,
      false
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return <Animated.View style={animatedStyle} className={`rounded-xl bg-slate-200 ${className}`} />;
}

function SkeletonCard() {
  return (
    <View className="overflow-hidden rounded-[20px] border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/50">
      <View className="flex-row items-start justify-between">
        <SkeletonBlock className="h-7 w-28" />
        <SkeletonBlock className="h-7 w-16 rounded-full" />
      </View>
      <SkeletonBlock className="mt-4 h-5 w-40" />
      <SkeletonBlock className="mt-5 h-4 w-full" />
    </View>
  );
}

export function RouteListSkeleton() {
  return (
    <View className="gap-4 px-1 pt-2">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
}
