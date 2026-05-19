import type { Ionicons } from "@expo/vector-icons";
import type { VehicleType } from "../types/route.types";

export function formatVehicleTypeLabel(type: VehicleType): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function formatRouteTimeRange(arrivalTime: string, departureTime: string): string {
  return `${departureTime} → ${arrivalTime}`;
}

export type VehicleTypeStyle = {
  badgeBg: string;
  badgeText: string;
  accent: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export const vehicleTypeStyles: Record<VehicleType, VehicleTypeStyle> = {
  van: {
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    accent: "#2563eb",
    icon: "bus-outline",
  },
  truck: {
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
    accent: "#ea580c",
    icon: "cube-outline",
  },
  bike: {
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    accent: "#059669",
    icon: "bicycle-outline",
  },
  car: {
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    accent: "#7c3aed",
    icon: "car-outline",
  },
};
