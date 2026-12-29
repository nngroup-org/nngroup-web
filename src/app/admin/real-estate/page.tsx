"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react";
import { useCMSData, useDeleteProperty, useUpsertProperty } from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { SectorDetailsCard } from "@/components/admin/sector-details-card";
import type { RealEstateProperty } from "@/types/cms";

export default function AdminRealEstatePage() {
  const { data: cms, isLoading } = useCMSData();
  const upsertProperty = useUpsertProperty();
  const deleteProperty = useDeleteProperty();

  const [notice, setNotice] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<RealEstateProperty>>({
    title: "",
    location: "Dubai Marina, UAE",
    category: "Apartments",
    badge: "Golden Visa Eligible",
    yield_label: "High Yield",
    beds: "2 Bed",
    baths: "3 Bath",
    area: "1,450 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
  });

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Real Estate Module...
      </div>
    );
  }

  const sector = cms.sectors.find((s) => s.slug === "real-estate");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;
    await upsertProperty.mutateAsync({
      id: `prop-${Date.now()}`,
      title: form.title,
      location: form.location || "Dubai, UAE",
      category: form.category || "Apartments",
      badge: form.badge || "Featured",
      yield_label: form.yield_label || "Prime Investment",
      beds: form.beds || "2 Bed",
      baths: form.baths || "2 Bath",
      area: form.area || "1,400 sq.ft",
      image:
        form.image ||
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      featured: true,
      active: true,
    });
    setForm({ ...form, title: "" });
    setNotice("Property listing published live on /sectors/real-estate!");
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {notice}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs"
      >
        <h2 className="text-base font-extrabold text-[#141413]">
          Add New Property Listing
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            required
            placeholder="Property Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Location (e.g. Palm Jumeirah, UAE)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value as RealEstateProperty["category"],
              })
            }
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          >
            <option value="Luxury Villas">Luxury Villas</option>
            <option value="Apartments">Apartments</option>
            <option value="Off-Plan">Off-Plan</option>
            <option value="Commercial">Commercial</option>
          </select>
          <input
            placeholder="Badge (e.g. Golden Visa Eligible)"
            value={form.badge}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <input
            placeholder="Beds (e.g. 3 Bed)"
            value={form.beds}
            onChange={(e) => setForm({ ...form, beds: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Baths (e.g. 4 Bath)"
            value={form.baths}
            onChange={(e) => setForm({ ...form, baths: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Area (e.g. 2,100 sq.ft)"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Highlight Tag (e.g. Waterfront)"
            value={form.yield_label}
            onChange={(e) => setForm({ ...form, yield_label: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <CloudinaryUpload
          label="Property Photo"
          value={form.image || ""}
          onChange={(url) => setForm({ ...form, image: url })}
          folder="nn-group/real-estate"
        />

        <button
          type="submit"
          className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="h-4 w-4 text-[#F0D28C]" /> Publish Property
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cms.properties.map((prop) => (
          <div
            key={prop.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={prop.image}
                alt={prop.title}
                className="h-14 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#141413]">{prop.title}</p>
                <p className="text-xs text-[#6B655D]">
                  {prop.location} · {prop.beds} · {prop.area}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await deleteProperty.mutateAsync(prop.id);
                setNotice("Property removed.");
              }}
              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {sector && <SectorDetailsCard sector={sector} />}
    </div>
  );
}
