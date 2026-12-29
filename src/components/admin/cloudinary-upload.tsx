"use client";

import React, { useRef, useState } from "react";
import { CloudUpload, Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/components/toast-provider";

interface CloudinaryUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

/**
 * Converts any uploaded image file in the browser to high-quality WebP
 * (max 1920px wide, quality 0.86) before sending to Cloudinary —
 * dramatically reduces file size with zero visible quality loss.
 */
async function convertFileToOptimizedWebP(file: File): Promise<{
  webpFile: File;
  originalKB: number;
  optimizedKB: number;
}> {
  const originalKB = Math.round(file.size / 1024);

  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1920;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve({ webpFile: file, originalKB, optimizedKB: originalKB });
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve({ webpFile: file, originalKB, optimizedKB: originalKB });
            return;
          }
          const baseName = file.name.replace(/\.[^/.]+$/, "");
          const webpFile = new File([blob], `${baseName}.webp`, {
            type: "image/webp",
          });
          resolve({
            webpFile,
            originalKB,
            optimizedKB: Math.round(webpFile.size / 1024),
          });
        },
        "image/webp",
        0.86
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ webpFile: file, originalKB, optimizedKB: originalKB });
    };

    img.src = objectUrl;
  });
}

export function CloudinaryUpload({
  label,
  value,
  onChange,
  folder = "nn-group",
}: CloudinaryUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    setUploading(true);
    setNotice("Optimizing to WebP...");

    try {
      const { webpFile, originalKB, optimizedKB } =
        await convertFileToOptimizedWebP(rawFile);

      const fd = new FormData();
      fd.append("file", webpFile);
      fd.append("folder", folder);
      if (value) fd.append("previousUrl", value);

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      onChange(data.url);
      if (data.provider === "cloudinary") {
        const finalKB = data.bytes ? Math.round(data.bytes / 1024) : optimizedKB;
        const msg = `Uploaded WebP (${originalKB}KB → ${finalKB}KB)`;
        setNotice(msg);
        toast.success(msg);
      } else {
        const msg = `Converted to WebP (${originalKB}KB → ${optimizedKB}KB)`;
        setNotice(msg);
        toast.info(msg);
      }
    } catch (err) {
      const msg = (err as Error).message || "Upload failed";
      setNotice(msg);
      toast.error(msg);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDeleteImage = async () => {
    if (!value) return;
    setDeleting(true);
    setNotice(null);
    try {
      if (value.includes("res.cloudinary.com")) {
        await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: value }),
        });
        setNotice("Permanently deleted from Cloudinary");
        toast.success("Image permanently deleted from Cloudinary.");
      } else {
        setNotice("Image URL cleared");
        toast.info("Image cleared.");
      }
      onChange("");
    } catch {
      setNotice("Cleared URL (Cloudinary delete failed)");
      toast.error("Cleared URL, but Cloudinary deletion failed.");
      onChange("");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold text-[#3D3A35]">{label}</label>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#DFD8CA] bg-[#FAF8F4] p-3 sm:flex-row sm:items-center">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#EFEAE1]">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[11px] text-[#787268]">
              No image
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste Cloudinary / image URL or upload WebP below"
            className="w-full rounded-xl border border-[#DFD8CA] bg-white px-3 py-2 text-xs text-[#141413] outline-none focus:border-[#141413]"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading || deleting}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-[#F0D28C] transition hover:bg-[#272522] disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Optimizing &amp; Uploading...
                </>
              ) : (
                <>
                  <CloudUpload className="h-3.5 w-3.5" /> Upload WebP
                </>
              )}
            </button>

            {value && (
              <button
                type="button"
                onClick={handleDeleteImage}
                disabled={uploading || deleting}
                className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
              >
                {deleting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" />
                )}
                Remove
              </button>
            )}

            {notice && <span className="text-[11px] font-medium text-[#0F523F]">{notice}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
