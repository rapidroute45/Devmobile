import * as Location from "expo-location";

export type GpsPoint = {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  capturedAt: string;
};

export type GpsPointWithAddress = GpsPoint & {
  address?: string;
};

/**
 * Ensure foreground location permission. Returns true if granted; caller is
 * responsible for showing UI when this returns false.
 */
export async function ensureForegroundLocationPermission(): Promise<boolean> {
  const current = await Location.getForegroundPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await Location.requestForegroundPermissionsAsync();
  return next.granted;
}

export async function getCurrentLocation(): Promise<GpsPoint> {
  const granted = await ensureForegroundLocationPermission();
  if (!granted) {
    throw new Error(
      "Location permission denied. On a simulator, set a mock location (Features → Location) and allow location for this app in Settings."
    );
  }

  const reading = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    latitude: reading.coords.latitude,
    longitude: reading.coords.longitude,
    accuracy: reading.coords.accuracy ?? null,
    capturedAt: new Date(reading.timestamp || Date.now()).toISOString(),
  };
}

/**
 * Optional reverse geocoding. Returns undefined when the device can't resolve
 * the point — callers should treat the address as best-effort metadata.
 */
export async function reverseGeocode(point: {
  latitude: number;
  longitude: number;
}): Promise<string | undefined> {
  try {
    const results = await Location.reverseGeocodeAsync({
      latitude: point.latitude,
      longitude: point.longitude,
    });
    const first = results?.[0];
    if (!first) return undefined;
    const parts = [
      first.name,
      first.street,
      first.district,
      first.city,
      first.region,
      first.postalCode,
      first.country,
    ].filter((value): value is string => Boolean(value));
    return parts.length ? parts.join(", ") : undefined;
  } catch {
    return undefined;
  }
}

export async function getCurrentLocationWithAddress(): Promise<GpsPointWithAddress> {
  const point = await getCurrentLocation();
  const address = await reverseGeocode(point);
  return { ...point, address };
}
