import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

export function isCloudinaryReady(): boolean {
  return Boolean(
    cloudName &&
      apiKey &&
      apiSecret &&
      !cloudName.includes("your-cloud-name")
  );
}

export function getConfiguredCloudinary() {
  if (!isCloudinaryReady()) return null;
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
  return cloudinary;
}

/**
 * Extracts the exact Cloudinary public_id from a res.cloudinary.com URL.
 * Example:
 *   https://res.cloudinary.com/demo/image/upload/v1735461234/nn-group/products/oud_abc.webp
 *   -> "nn-group/products/oud_abc"
 */
export function extractCloudinaryPublicId(url?: string | null): string | null {
  if (!url || !url.includes("res.cloudinary.com")) return null;
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const uploadIdx = parts.findIndex((p) => p === "upload");
    if (uploadIdx === -1) return null;

    let afterUpload = parts.slice(uploadIdx + 1);
    // Strip transformation segments (e.g. w_1200,q_auto) and version segment (v123456)
    while (
      afterUpload.length > 0 &&
      (afterUpload[0].includes(",") ||
        /^(c_|w_|h_|q_|f_|fl_)/.test(afterUpload[0]) ||
        /^v\d+$/.test(afterUpload[0]))
    ) {
      afterUpload = afterUpload.slice(1);
    }

    if (afterUpload.length === 0) return null;
    const joined = afterUpload.join("/");
    // Remove file extension (.webp, .jpg, .png, etc.)
    return joined.replace(/\.[^/.]+$/, "");
  } catch {
    return null;
  }
}

/**
 * Permanently deletes an image from Cloudinary and invalidates its CDN cache.
 * Safely no-ops for non-Cloudinary URLs (Unsplash, local /images/, etc.).
 */
export async function deleteCloudinaryByUrl(url?: string | null): Promise<boolean> {
  const publicId = extractCloudinaryPublicId(url);
  if (!publicId) return false;

  const client = getConfiguredCloudinary();
  if (!client) return false;

  try {
    const res = await client.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true,
    });
    return res?.result === "ok" || res?.result === "not found";
  } catch (err) {
    console.error(`Cloudinary delete failed for ${publicId}:`, err);
    return false;
  }
}

export async function deleteCloudinaryUrls(urls: (string | null | undefined)[]): Promise<void> {
  const unique = Array.from(new Set(urls.filter((u): u is string => Boolean(u))));
  if (unique.length === 0) return;
  await Promise.allSettled(unique.map((u) => deleteCloudinaryByUrl(u)));
}
