"use client";

import React, { useRef, useState } from "react";
import { CloudUpload, Loader2 } from "lucide-react";

interface CloudinaryUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

export function CloudinaryUpload({
  label,
  value,
  onChange,
  folder = "nn-group",
}: CloudinaryUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setNotice(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
      if (data.provider === "cloudinary") {
        setNotice("Uploaded to Cloudinary WebP CDN");
      } else if (data.notice) {
        setNotice("Local preview saved (configure Cloudinary env keys for CDN)");
      }
    } catch (err) {
      setNotice((err as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold text-[#2C413A]">{label}</label>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#DDD7CA] bg-[#FAF9F6] p-3 sm:flex-row sm:items-center">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E6E0D3] bg-[#062C22]/5">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[11px] text-[#556B63]">
              No image
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste Cloudinary / image URL or upload below"
            className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-xs text-[#0F231D] outline-none focus:border-[#062C22]"
          />
          <div className="flex flex-wrap items-center gap-2.5">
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
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#062C22] px-3.5 py-1.5 text-xs font-semibold text-[#E5C170] transition hover:bg-[#0A3D2F] disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading...
                </>
              ) : (
                <>
                  <CloudUpload className="h-3.5 w-3.5" /> Upload via Cloudinary
                </>
              )}
            </button>
            {notice && <span className="text-[11px] font-medium text-[#0F523F]">{notice}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
