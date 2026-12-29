"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Plus, Trash2 } from "lucide-react";
import {
  useCMSData,
  useDeleteMadinahItem,
  useUpsertMadinahItem,
} from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { useToast } from "@/components/toast-provider";
import type { MadinahCatalogItem } from "@/types/cms";

export default function AdminMadinahPage() {
  const { data: cms, isLoading } = useCMSData();
  const upsertItem = useUpsertMadinahItem();
  const deleteItem = useDeleteMadinahItem();
  const { toast } = useToast();

  const [form, setForm] = useState<Partial<MadinahCatalogItem>>({
    name: "",
    subtitle: "",
    category: "Beverages & Tea",
    price_inr: 25,
    badge: "",
    image: "",
  });

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Tea for Madinah Module...
      </div>
    );
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name?.trim() || !form.image?.trim()) {
      toast.error("Please enter an item name and upload a photo.");
      return;
    }
    try {
      await upsertItem.mutateAsync({
        id: `mad-${Date.now()}`,
        name: form.name.trim(),
        subtitle: form.subtitle || "Freshly prepared charity sponsorship item",
        category: form.category || "Beverages & Tea",
        price_inr: Number(form.price_inr || 25),
        image: form.image.trim(),
        badge: form.badge || undefined,
        presets: [1, 10, 20, 50, 100],
        active: true,
        display_order: cms.madinahItems.length + 1,
      });
      setForm({ ...form, name: "", subtitle: "", badge: "", image: "" });
      toast.success("Sponsorship item published live!");
    } catch (err) {
      toast.error((err as Error).message || "Failed to add item.");
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#0B3529] p-6 text-white shadow-lg">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
            CHARITY E-COMMERCE MODULE
          </p>
          <h2 className="mt-1 text-xl font-extrabold">
            Tea for Madinah &amp; Meal Sponsorship Catalog
          </h2>
          <p className="mt-1 text-xs text-white/75">
            Items added here appear live on /sectors/madinah-tea-service with automatic INR,
            SAR, AED, MYR &amp; USD conversion.
          </p>
        </div>
        <Link
          href="/sectors/madinah-tea-service"
          className="btn-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
        >
          Preview Live Store <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Add New Charity Item Form */}
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs"
      >
        <h3 className="text-base font-extrabold text-[#141413]">
          Add New Tea / Meal Sponsorship Item
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            required
            placeholder="Item Name (e.g. Arabic Coffee) *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value as MadinahCatalogItem["category"],
              })
            }
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          >
            <option value="Beverages & Tea">Beverages &amp; Tea</option>
            <option value="Biryani Meals">Biryani Meals</option>
            <option value="Dates & Full-Day">Dates &amp; Full-Day</option>
          </select>
          <input
            type="number"
            required
            min={1}
            placeholder="Base Price (INR ₹)"
            value={form.price_inr}
            onChange={(e) => setForm({ ...form, price_inr: Number(e.target.value) })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Badge (optional, e.g. Popular)"
            value={form.badge}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <input
          placeholder="Short description shown under item title..."
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
        />

        <CloudinaryUpload
          label="Item Photo"
          value={form.image || ""}
          onChange={(url) => setForm({ ...form, image: url })}
          folder="nn-group/madinah"
        />

        <button
          type="submit"
          disabled={upsertItem.isPending}
          className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="h-4 w-4 text-[#F0D28C]" /> Publish Sponsorship Item
        </button>
      </form>

      {/* Existing Items Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cms.madinahItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-xs"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#141413]">{item.name}</p>
                <p className="text-xs font-semibold text-[#0B3529]">
                  ₹{item.price_inr} · {item.category}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await deleteItem.mutateAsync(item.id);
                toast.success("Item deleted from catalog & Cloudinary.");
              }}
              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
              aria-label="Delete item"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
