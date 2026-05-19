import * as ImagePicker from "expo-image-picker";

export type PickedImage = {
  uri: string;
  fileName: string;
  mimeType: string;
  fileSize?: number;
};

const ALLOWED_MIME = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

function inferMime(asset: ImagePicker.ImagePickerAsset, fallback: string): string {
  if (asset.mimeType) return asset.mimeType;
  const name = (asset.fileName ?? asset.uri).toLowerCase();
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".webp")) return "image/webp";
  if (name.endsWith(".jpeg") || name.endsWith(".jpg")) return "image/jpeg";
  return fallback;
}

function inferFileName(asset: ImagePicker.ImagePickerAsset, mime: string): string {
  if (asset.fileName) return asset.fileName;
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  return `parking-lot-${Date.now()}.${ext}`;
}

function toPicked(asset: ImagePicker.ImagePickerAsset): PickedImage {
  const mimeType = inferMime(asset, "image/jpeg");
  return {
    uri: asset.uri,
    mimeType,
    fileName: inferFileName(asset, mimeType),
    fileSize: asset.fileSize ?? undefined,
  };
}

export function validatePickedImage(image: PickedImage): string | null {
  if (!ALLOWED_MIME.has(image.mimeType.toLowerCase())) {
    return "Only JPG, PNG, or WEBP images are allowed.";
  }
  if (typeof image.fileSize === "number" && image.fileSize > MAX_BYTES) {
    return "Image must be 5MB or smaller.";
  }
  return null;
}

async function ensureCameraPermission(): Promise<boolean> {
  const current = await ImagePicker.getCameraPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await ImagePicker.requestCameraPermissionsAsync();
  return next.granted;
}

async function ensureLibraryPermission(): Promise<boolean> {
  const current = await ImagePicker.getMediaLibraryPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await ImagePicker.requestMediaLibraryPermissionsAsync();
  return next.granted;
}

export async function pickImageFromCamera(): Promise<PickedImage | null> {
  const granted = await ensureCameraPermission();
  if (!granted) throw new Error("Camera permission denied. Enable it in Settings.");

  const result = await ImagePicker.launchCameraAsync({
    quality: 0.85,
    allowsEditing: false,
    exif: false,
  });
  if (result.canceled || !result.assets?.length) return null;
  return toPicked(result.assets[0]);
}

export async function pickImageFromLibrary(): Promise<PickedImage | null> {
  const granted = await ensureLibraryPermission();
  if (!granted) throw new Error("Photo library permission denied. Enable it in Settings.");

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.85,
    allowsEditing: false,
    exif: false,
  });
  if (result.canceled || !result.assets?.length) return null;
  return toPicked(result.assets[0]);
}

export const ACCEPTED_IMAGE_MIMES = Array.from(ALLOWED_MIME);
export const MAX_IMAGE_BYTES = MAX_BYTES;
