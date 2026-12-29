"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react";
import {
  useCMSData,
  useDeleteTravelPackage,
  useUpsertTravelPackage,
} from "@/hooks/use-cms";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import { SectorDetailsCard } from "@/components/admin/sector-details-card";
import type { TravelPackage } from "@/types/cms";

export default function AdminTravelPage() {
  const { data: cms, isLoading } = useCMSData();
  const upsertTravel = useUpsertTravelPackage();
  const deleteTravel = useDeleteTravelPackage();

  const [notice, setNotice] = useState<string | null>(null);
  const [pkg, setPkg] = useState<Partial<TravelPackage>>({
    title: "",
    destination: "Dubai, UAE",
    country: "UAE",
    category: "Holiday Package",
    duration: "5 Days / 4 Nights",
    badge: "Featured",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=85",
  });
  const [inclusionsText, setInclusionsText] = useState(
    "5-Star Hotel with Breakfast, Private Airport Transfers, Guided Excursions, Visa Support"
  );

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Travel &amp; Hospitality...
      </div>
    );
  }

  const sector = cms.sectors.find((s) => s.slug === "travel-visa");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkg.title) return;
    await upsertTravel.mutateAsync({
      id: `trv-${Date.now()}`,
      title: pkg.title,
      destination: pkg.destination || "Dubai, UAE",
      country: pkg.country || "UAE",
      category: pkg.category || "Holiday Package",
      duration: pkg.duration || "5 Days / 4 Nights",
      price: "Enquire",
      image:
        pkg.image ||
        "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=85",
      badge: pkg.badge || "Featured",
      inclusions: inclusionsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: true,
    });
    setPkg({ ...pkg, title: "" });
    setNotice("Travel / Visa package added live!");
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {notice}
        </div>
      )}

      {/* Add Travel / Visa Package */}
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs"
      >
        <h2 className="text-base font-extrabold text-[#141413]">
          Add Holiday, Umrah, or Visa Package
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            required
            placeholder="Package Title *"
            value={pkg.title}
            onChange={(e) => setPkg({ ...pkg, title: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Destination (e.g. Makkah & Madinah)"
            value={pkg.destination}
            onChange={(e) => setPkg({ ...pkg, destination: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
          <select
            value={pkg.category}
            onChange={(e) =>
              setPkg({ ...pkg, category: e.target.value as TravelPackage["category"] })
            }
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          >
            <option value="Holiday Package">Holiday Package</option>
            <option value="Visa Service">Visa Service</option>
            <option value="Umrah & Pilgrimage">Umrah &amp; Pilgrimage</option>
            <option value="Corporate Travel">Corporate Travel</option>
          </select>
          <input
            placeholder="Duration (e.g. 5 Days / 4 Nights)"
            value={pkg.duration}
            onChange={(e) => setPkg({ ...pkg, duration: e.target.value })}
            className="rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
          />
        </div>

        <input
          placeholder="Comma-separated inclusions (e.g. 5-Star Hotel, Airport Transfers, Visa)"
          value={inclusionsText}
          onChange={(e) => setInclusionsText(e.target.value)}
          className="w-full rounded-xl border border-[#DFD8CA] px-3.5 py-2.5 text-sm"
        />

        <CloudinaryUpload
          label="Destination Cover Photo"
          value={pkg.image || ""}
          onChange={(url) => setPkg({ ...pkg, image: url })}
          folder="nn-group/travel"
        />

        <button
          type="submit"
          className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="h-4 w-4 text-[#F0D28C]" /> Publish Package
        </button>
      </form>

      {/* Active Packages */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cms.travelPackages.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                className="h-14 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#141413]">{item.title}</p>
                <p className="text-xs text-[#6B655D]">
                  {item.destination} · {item.duration} · {item.category}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await deleteTravel.mutateAsync(item.id);
                setNotice("Travel package deleted.");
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
