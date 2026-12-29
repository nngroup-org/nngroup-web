"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { useCMSData, useUpdateSettings } from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { useToast } from "@/components/toast-provider";
import type { HeroSlide, SiteSettings } from "@/types/cms";

export default function AdminHomepageCMS() {
  const { data: cms, isLoading } = useCMSData();
  const updateSettings = useUpdateSettings();
  const { toast } = useToast();

  const [form, setForm] = useState<SiteSettings | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (cms?.settings && !form) {
      setForm(cms.settings);
    }
  }, [cms, form]);

  if (isLoading || !form) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Homepage CMS...
      </div>
    );
  }

  const slides: HeroSlide[] = form.hero_slides || [];

  const updateSlide = (idx: number, patch: Partial<HeroSlide>) => {
    const next = slides.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    setForm({ ...form, hero_slides: next, hero_image: next[0]?.src || form.hero_image });
  };

  const addSlide = () => {
    // Prevent adding another slide if an existing slide is still empty/incomplete
    const incompleteIdx = slides.findIndex(
      (s) => !s.src.trim() || !s.label.trim()
    );
    if (incompleteIdx !== -1) {
      toast.error(
        `Please complete Slide #${incompleteIdx + 1} (location label & image) before adding another slide.`
      );
      return;
    }

    const next = [...slides, { src: "", label: "", alt: "" }];
    setForm({ ...form, hero_slides: next });
    toast.info(`Slide #${next.length} added — upload a WebP image and enter its label.`);
  };

  const removeSlide = (idx: number) => {
    if (slides.length <= 1) {
      toast.error("At least one hero slide is required.");
      return;
    }
    const next = slides.filter((_, i) => i !== idx);
    setForm({ ...form, hero_slides: next, hero_image: next[0]?.src || form.hero_image });
    toast.info(`Slide #${idx + 1} removed. Click Save to apply.`);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const incompleteIdx = slides.findIndex(
      (s) => !s.src.trim() || !s.label.trim()
    );
    if (incompleteIdx !== -1) {
      toast.error(
        `Slide #${incompleteIdx + 1} is missing an image or label. Please fill or remove it before saving.`
      );
      return;
    }

    try {
      await updateSettings.mutateAsync(form);
      toast.success("Homepage, Hero Slides & Settings saved live!");
    } catch (err) {
      toast.error((err as Error).message || "Failed to save homepage settings.");
    }
  };

  const polishHero = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hero",
          topic: form.hero_title,
          currentText: form.hero_subtitle,
        }),
      });
      const json = await res.json();
      if (json.ok && json.text) {
        setForm((prev) => (prev ? { ...prev, hero_subtitle: json.text } : prev));
      }
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-7">
      {/* 1. HERO TEXT & CTAS */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE1] pb-4">
          <div>
            <h2 className="text-base font-extrabold text-[#141413]">1. Main Hero Copy</h2>
            <p className="text-xs text-[#6B655D]">
              Controls the top headline, eyebrow, subtitle, and buttons on the Homepage.
            </p>
          </div>
          <button
            type="button"
            onClick={polishHero}
            disabled={aiLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] bg-[#FAF8F4] px-4 py-2 text-xs font-bold text-[#141413] hover:border-[#141413]"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#9B7530]" />
            )}
            AI Polish Subtitle
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Eyebrow Label</label>
            <input
              value={form.hero_eyebrow}
              onChange={(e) => setForm({ ...form, hero_eyebrow: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Hero Headline</label>
            <input
              value={form.hero_title}
              onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Hero Subtitle</label>
          <textarea
            rows={2}
            value={form.hero_subtitle}
            onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Primary Button Text</label>
            <input
              value={form.hero_primary_cta}
              onChange={(e) => setForm({ ...form, hero_primary_cta: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3A35]">Secondary Button Text</label>
            <input
              value={form.hero_secondary_cta}
              onChange={(e) => setForm({ ...form, hero_secondary_cta: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. AUTO-SWIPEABLE HERO SLIDES */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-7">
        <div className="flex items-center justify-between border-b border-[#EFEAE1] pb-4">
          <div>
            <h2 className="text-base font-extrabold text-[#141413]">
              2. Auto-Swipeable Hero Slides ({slides.length})
            </h2>
            <p className="text-xs text-[#6B655D]">
              Upload or paste Cloudinary URLs for the rotating homepage hero photography.
            </p>
          </div>
          <button
            type="button"
            onClick={addSlide}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-bold text-[#F0D28C]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Slide
          </button>
        </div>

        <div className="space-y-4">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F4] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#141413]">
                  Slide #{idx + 1}
                </span>
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  value={slide.label}
                  onChange={(e) => updateSlide(idx, { label: e.target.value })}
                  placeholder="Location badge (e.g. Madinah · Saudi Arabia)"
                  className="rounded-xl border border-[#DFD8CA] bg-white px-3.5 py-2 text-sm"
                />
                <input
                  value={slide.alt}
                  onChange={(e) => updateSlide(idx, { alt: e.target.value })}
                  placeholder="Image alt description"
                  className="rounded-xl border border-[#DFD8CA] bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <CloudinaryUpload
                label={`Slide #${idx + 1} Image`}
                value={slide.src}
                onChange={(url) => updateSlide(idx, { src: url })}
                folder="nn-group/hero"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. TEA FOR MADINAH HOMEPAGE FEATURE BANNER */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-7">
        <div className="border-b border-[#EFEAE1] pb-4">
          <h2 className="text-base font-extrabold text-[#141413]">
            3. &ldquo;Tea for Madinah&rdquo; Homepage Feature Banner
          </h2>
          <p className="text-xs text-[#6B655D]">
            Controls the dark roasted coffee feature card on the homepage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            value={form.tea_eyebrow || "GLOBAL INITIATIVE"}
            onChange={(e) => setForm({ ...form, tea_eyebrow: e.target.value })}
            placeholder="Eyebrow"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.tea_title || "Tea for Madinah."}
            onChange={(e) => setForm({ ...form, tea_title: e.target.value })}
            placeholder="Banner Title"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.tea_cta || "Donate Tea Now"}
            onChange={(e) => setForm({ ...form, tea_cta: e.target.value })}
            placeholder="CTA Button Label"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <textarea
          rows={2}
          value={form.tea_subtitle || ""}
          onChange={(e) => setForm({ ...form, tea_subtitle: e.target.value })}
          placeholder="Banner description..."
          className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
        />

        <CloudinaryUpload
          label="Tea for Madinah Banner Image"
          value={form.tea_image || ""}
          onChange={(url) => setForm({ ...form, tea_image: url })}
          folder="nn-group/madinah"
        />
      </section>

      {/* 4. HOMEPAGE KPIS, NETWORK & CONTACT */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-7">
        <div className="border-b border-[#EFEAE1] pb-4">
          <h2 className="text-base font-extrabold text-[#141413]">
            4. Bottom KPI Strip, Global Network &amp; Contact Info
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            value={form.stat_experience}
            onChange={(e) => setForm({ ...form, stat_experience: e.target.value })}
            placeholder="Divisions count (e.g. 6+)"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.stat_countries}
            onChange={(e) => setForm({ ...form, stat_countries: e.target.value })}
            placeholder="Countries count (e.g. 6+)"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.stat_clients}
            onChange={(e) => setForm({ ...form, stat_clients: e.target.value })}
            placeholder="Customers served (e.g. 10K+)"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="WhatsApp (digits with country code)"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>
      </section>

      <div className="sticky bottom-4 z-20 flex justify-end">
        <button
          type="submit"
          disabled={updateSettings.isPending}
          className="btn-obsidian inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold shadow-xl disabled:opacity-60"
        >
          {updateSettings.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4 text-[#F0D28C]" />
          )}
          Save All Homepage Changes
        </button>
      </div>
    </form>
  );
}
