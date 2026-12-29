"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import {
  useCMSData,
  useDeleteInsight,
  useDeleteTestimonial,
  useUpsertInsight,
  useUpsertTestimonial,
} from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { CountryFlag } from "@/components/country-flag";
import type { InsightArticle, Testimonial } from "@/types/cms";

export default function AdminContentPage() {
  const { data: cms, isLoading } = useCMSData();
  const upsertTestimonial = useUpsertTestimonial();
  const deleteTestimonial = useDeleteTestimonial();
  const upsertInsight = useUpsertInsight();
  const deleteInsight = useDeleteInsight();

  const [notice, setNotice] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const [testForm, setTestForm] = useState<Partial<Testimonial>>({
    name: "",
    role: "Managing Director",
    location: "Dubai",
    sector: "Business Solutions",
    quote: "",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  });

  const [insForm, setInsForm] = useState<Partial<InsightArticle>>({
    title: "",
    category: "Impact",
    excerpt: "",
    content: "",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    author: "NN Group Advisory",
  });

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Countries &amp; Editorial...
      </div>
    );
  }

  const aiDraftArticle = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "insight",
          topic: insForm.title || "GCC & Malaysia Growth",
          currentText: insForm.content || "",
        }),
      });
      const json = await res.json();
      if (json.ok && json.text) {
        setInsForm((prev) => ({
          ...prev,
          excerpt: json.text.slice(0, 180),
          content: json.text,
        }));
      }
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {notice}
        </div>
      )}

      {/* 1. ACTIVE COUNTRIES OVERVIEW */}
      <section className="rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs">
        <h2 className="text-base font-extrabold text-[#141413]">
          Active Global Presence ({cms.countries.length} Markets)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cms.countries.map((c) => (
            <div
              key={c.id}
              className="flex items-start gap-3 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F4] p-4"
            >
              <CountryFlag code={c.code} className="mt-0.5 h-5 w-8" />
              <div>
                <p className="text-sm font-bold text-[#141413]">{c.name}</p>
                <p className="text-xs text-[#6B655D]">{c.hub_city}</p>
                <p className="mt-1 text-[11px] text-[#8A8378]">{c.office_address}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. IMPACT & INSIGHTS ARTICLES */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#141413]">
            Publish Impact / Insight Article
          </h2>
          <button
            type="button"
            onClick={aiDraftArticle}
            disabled={aiLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] px-3.5 py-1.5 text-xs font-bold text-[#141413]"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#9B7530]" />
            )}
            AI Draft
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!insForm.title) return;
            const slug = insForm.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            await upsertInsight.mutateAsync({
              id: `ins-${Date.now()}`,
              slug,
              title: insForm.title,
              category: insForm.category || "Impact",
              excerpt: insForm.excerpt || "Executive briefing from NN Group.",
              content: insForm.content || insForm.excerpt || "NN Group editorial briefing.",
              image:
                insForm.image ||
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
              author: insForm.author || "NN Group Advisory",
              read_time: "4 min read",
              published_at: new Date().toISOString().slice(0, 10),
              featured: false,
            });
            setInsForm({ ...insForm, title: "", excerpt: "", content: "" });
            setNotice("Article published live on /insights!");
            setTimeout(() => setNotice(null), 3000);
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Article Title *"
              value={insForm.title}
              onChange={(e) => setInsForm({ ...insForm, title: e.target.value })}
              className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Category (Impact / Real Estate / Business / Travel)"
              value={insForm.category}
              onChange={(e) => setInsForm({ ...insForm, category: e.target.value })}
              className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Short summary..."
            value={insForm.excerpt}
            onChange={(e) => setInsForm({ ...insForm, excerpt: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <textarea
            rows={3}
            placeholder="Full article body..."
            value={insForm.content}
            onChange={(e) => setInsForm({ ...insForm, content: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <CloudinaryUpload
            label="Cover Photo"
            value={insForm.image || ""}
            onChange={(url) => setInsForm({ ...insForm, image: url })}
            folder="nn-group/insights"
          />
          <button
            type="submit"
            className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
          >
            <Plus className="h-4 w-4 text-[#F0D28C]" /> Publish Article
          </button>
        </form>

        <div className="space-y-2.5 pt-2">
          {cms.insights.map((ins) => (
            <div
              key={ins.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F4] p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#141413]">{ins.title}</p>
                <p className="text-xs text-[#6B655D]">
                  {ins.category} · {ins.published_at}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await deleteInsight.mutateAsync(ins.id);
                  setNotice("Article deleted.");
                }}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CLIENT STORIES / TESTIMONIALS */}
      <section className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs">
        <h2 className="text-base font-extrabold text-[#141413]">Client Stories</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!testForm.name || !testForm.quote) return;
            await upsertTestimonial.mutateAsync({
              id: `test-${Date.now()}`,
              name: testForm.name,
              role: testForm.role || "Founder",
              location: testForm.location || "Dubai",
              sector: testForm.sector || "Business Solutions",
              quote: testForm.quote,
              avatar:
                testForm.avatar ||
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
              rating: 5,
            });
            setTestForm({ ...testForm, name: "", quote: "" });
            setNotice("Client story added to Homepage!");
            setTimeout(() => setNotice(null), 3000);
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              required
              placeholder="Client Name *"
              value={testForm.name}
              onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
              className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Role (e.g. Investor)"
              value={testForm.role}
              onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
              className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Location (e.g. Kuala Lumpur)"
              value={testForm.location}
              onChange={(e) => setTestForm({ ...testForm, location: e.target.value })}
              className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            placeholder="Client quote *"
            value={testForm.quote}
            onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
            className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
          >
            <Plus className="h-4 w-4 text-[#F0D28C]" /> Add Client Story
          </button>
        </form>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {cms.testimonials.map((t) => (
            <div
              key={t.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F4] p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#141413]">
                  {t.name} · <span className="font-normal text-[#6B655D]">{t.location}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#3D3A35]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await deleteTestimonial.mutateAsync(t.id);
                  setNotice("Testimonial deleted.");
                }}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
