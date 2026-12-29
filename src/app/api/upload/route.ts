import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deleteCloudinaryByUrl,
  getConfiguredCloudinary,
} from "@/lib/cloudinary";

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized admin access" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "nn-group";
    const previousUrl = (formData.get("previousUrl") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = `data:${file.type || "image/webp"};base64,${buffer.toString("base64")}`;

    const client = getConfiguredCloudinary();
    if (client) {
      const uploaded = await client.uploader.upload(base64, {
        folder,
        resource_type: "image",
        format: "webp",
        quality: "auto:good",
        transformation: [
          {
            width: 1920,
            crop: "limit",
            quality: "auto:good",
            fetch_format: "webp",
          },
        ],
      });

      // Permanently delete replaced Cloudinary image if one existed
      if (previousUrl && previousUrl !== uploaded.secure_url) {
        await deleteCloudinaryByUrl(previousUrl);
      }

      return NextResponse.json({
        ok: true,
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        bytes: uploaded.bytes,
        format: uploaded.format,
        provider: "cloudinary",
      });
    }

    return NextResponse.json({
      ok: true,
      url: base64,
      provider: "local-preview",
      notice:
        "Converted to WebP locally. Add Cloudinary env keys in .env.local for CDN storage.",
    });
  } catch (error) {
    console.error("POST /api/upload failed:", error);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized admin access" }, { status: 401 });
    }

    const { url } = (await request.json()) as { url?: string };
    if (!url) {
      return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
    }

    const deleted = await deleteCloudinaryByUrl(url);
    return NextResponse.json({ ok: true, deletedFromCloudinary: deleted });
  } catch (error) {
    console.error("DELETE /api/upload failed:", error);
    return NextResponse.json({ error: "Image deletion failed" }, { status: 500 });
  }
}
