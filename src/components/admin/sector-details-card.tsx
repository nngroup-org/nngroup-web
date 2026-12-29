"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Save, Sparkles } from "lucide-react";
import { useUpsertSector } from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { useToast } from "@/components/toast-provider";
import type { Sector } from "@/types/cms";

export function SectorDetailsCard({ sector }: { sector: Sector }) {
  const [form, setForm] = useState<Sector>(sector);
  const [aiLoading, setAiLoading] = useState(false);
  const upsertSector = useUpsertSector();
  const { toast } = useToast();

  useEffect(() => {
    setForm(sector);
  }, [sector]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await upsertSector.mutateAsync(form);
      toast.success(`${form.title} saved live!`);
    } catch (err) {
      toast.error((err as Error).message || "Failed to save division.");
    }
  };

  const enhanceCopy = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "sector",
          topic: form.title,
          currentText: form.hero_description,
        }),
      });
      const json = await res.json();
      if (json.ok && json.text) {
        setForm((f) => ({ ...f, hero_description: json.text }));
      }
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE1] pb-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#8C7240] uppercase">
            DIVISION LANDING PAGE COPY &amp; MEDIA
          </p>
          <h2 className="mt-1 text-base font-extrabold text-[#141413]">{form.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={enhanceCopy}
            disabled={aiLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] px-3.5 py-1.5 text-xs font-bold text-[#141413] hover:border-[#141413]"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#9B7530]" />
            )}
            AI Copy
          </button>
          <Link
            href={`/sectors/${form.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-[#EFEAE1] px-3.5 py-1.5 text-xs font-bold text-[#141413] hover:bg-[#E4DDD1]"
          >
            Open Page <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Division Title</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Tagline</label>
          <input
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Hero Description</label>
        <textarea
          rows={3}
          value={form.hero_description}
          onChange={(e) => setForm({ ...form, hero_description: e.target.value })}
          className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CloudinaryUpload
          label="Division Card Image"
          value={form.image}
          onChange={(url) => setForm({ ...form, image: url })}
          folder={`nn-group/sectors/${form.slug}`}
        />
        <CloudinaryUpload
          label="Division Hero Banner"
          value={form.hero_image}
          onChange={(url) => setForm({ ...form, hero_image: url })}
          folder={`nn-group/sectors/${form.slug}`}
        />
      </div>

      <button
        type="submit"
        disabled={upsertSector.isPending}
        className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
      >
        <Save className="h-3.5 w-3.5 text-[#F0D28C]" />
        {upsertSector.isPending ? "Saving..." : "Save Division Details"}
      </button>
    </form>
  );
}
