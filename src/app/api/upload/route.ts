import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

function isCloudinaryReady() {
  return Boolean(
    cloudName &&
      apiKey &&
      apiSecret &&
      !cloudName.includes("your-cloud-name")
  );
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "nn-group";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

    if (isCloudinaryReady()) {
      cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        secure: true,
      });

      const uploaded = await cloudinary.uploader.upload(base64, {
        folder,
        resource_type: "image",
        format: "webp",
        quality: "auto:good",
      });

      return NextResponse.json({
        ok: true,
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        provider: "cloudinary",
      });
    }

    // Graceful local preview fallback when Cloudinary env vars are not yet added
    return NextResponse.json({
      ok: true,
      url: base64,
      provider: "local-preview",
      notice:
        "Cloudinary env keys are not configured yet — saved as inline preview. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env.local for CDN WebP uploads.",
    });
  } catch (error) {
    console.error("POST /api/upload failed:", error);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}
