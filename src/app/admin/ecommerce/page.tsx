"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useCMSData, useDeleteProduct, useUpsertProduct } from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { SectorDetailsCard } from "@/components/admin/sector-details-card";
import type { EcommerceProduct } from "@/types/cms";

export default function AdminEcommercePage() {
  const { data: cms, isLoading } = useCMSData();
  const upsertProduct = useUpsertProduct();
  const deleteProduct = useDeleteProduct();

  const [notice, setNotice] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [form, setForm] = useState<Partial<EcommerceProduct>>({
    name: "",
    category: "Luxury Fragrances",
    badge: "Featured",
    short_description: "",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
  });

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Commerce Module...
      </div>
    );
  }

  const sector = cms.sectors.find((s) => s.slug === "ecommerce");

  const aiWrite = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "product",
          topic: form.name || "Luxury Flagship Product",
          currentText: form.short_description || "",
        }),
      });
      const json = await res.json();
      if (json.ok && json.text) {
        setForm((p) => ({ ...p, short_description: json.text }));
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    const slug = form.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    await upsertProduct.mutateAsync({
      id: `prod-${Date.now()}`,
      name: form.name,
      slug,
      category: form.category || "Luxury Fragrances",
      price: 0,
      currency: "AED",
      image:
        form.image ||
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
      badge: form.badge || "New",
      rating: 4.9,
      reviews_count: 24,
      stock: 50,
      short_description: form.short_description || "Curated NN Group flagship product.",
      featured: true,
    });
    setForm({ ...form, name: "", short_description: "" });
    setNotice("Product added live to /sectors/ecommerce!");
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#141413]">
            Add Marketplace Product
          </h2>
          <button
            type="button"
            onClick={aiWrite}
            disabled={aiLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] px-3.5 py-1.5 text-xs font-bold text-[#141413]"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#9B7530]" />
            )}
            AI Description
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            required
            placeholder="Product Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Category (e.g. Luxury Fragrances)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Badge (e.g. Bestseller)"
            value={form.badge}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <textarea
          rows={2}
          placeholder="Short product description..."
          value={form.short_description}
          onChange={(e) => setForm({ ...form, short_description: e.target.value })}
          className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
        />

        <CloudinaryUpload
          label="Product Photo"
          value={form.image || ""}
          onChange={(url) => setForm({ ...form, image: url })}
          folder="nn-group/products"
        />

        <button
          type="submit"
          className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="h-4 w-4 text-[#F0D28C]" /> Publish Product
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cms.products.map((prod) => (
          <div
            key={prod.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={prod.image}
                alt={prod.name}
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#141413]">{prod.name}</p>
                <p className="text-xs text-[#6B655D]">{prod.category}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await deleteProduct.mutateAsync(prod.id);
                setNotice("Product removed.");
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
