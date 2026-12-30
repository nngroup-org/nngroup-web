"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import {
  CHARITY_INTENTIONS,
  formatSponsorshipPrice,
} from "@/lib/madinah-catalog";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import { getUnitLabel } from "@/modules/food/components/food-icons";
import { FoodCard } from "@/modules/food/components/food-card";
import { cn } from "@/lib/utils";

export default function FoodItemDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    catalog,
    currency,
    selectedCity,
    setSelectedCity,
    selectedIntention,
    setSelectedIntention,
    favorites,
    toggleFavorite,
    addToCart,
  } = useFoodStore();

  const item = useMemo(
    () => catalog.find((i) => i.id === params.id) || catalog[0],
    [catalog, params.id]
  );

  const [qty, setQty] = useState<number>(1);

  if (!item) return null;

  const isFav = Boolean(favorites[item.id]);
  const unitPrice = formatSponsorshipPrice(item.priceInInr, currency);
  const totalFormatted = formatSponsorshipPrice(item.priceInInr * qty, currency);
  const unitLabel = getUnitLabel(item);
  const related = catalog.filter((i) => i.id !== item.id).slice(0, 3);

  const handleSponsorNow = () => {
    addToCart(item, qty, false);
    router.push("/food/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/food/menu"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition hover:text-[#0E1726]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Full Menu
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Image Showcase */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#1D1A17] shadow-lg">
            <Image
              src={item.image}
              alt={item.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {item.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                {item.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleFavorite(item.id)}
              aria-label="Save item"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md hover:bg-black/55"
            >
              <Heart
                className={cn(
                  "h-5 w-5",
                  isFav ? "fill-[#D9540F] text-[#D9540F]" : "text-white"
                )}
              />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-4">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#D9540F]" />
              <p className="text-xs font-semibold text-[#374151]">
                100% Free Pilgrim Distribution
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-4">
              <Camera className="h-5 w-5 shrink-0 text-[#D9540F]" />
              <p className="text-xs font-semibold text-[#374151]">
                WhatsApp Photo &amp; Video Proof
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Order Panel */}
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full bg-[#FCEADE] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#D9540F] uppercase">
            {item.category}
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0E1726] sm:text-4xl">
            {item.name}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            {item.subtitle}
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#D9540F]">
              {unitPrice}
            </span>
            <span className="text-sm font-medium text-[#6B7280]">
              {unitLabel} ({currency})
            </span>
          </div>

          {/* City Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
              Distribution City
            </p>
            <div className="mt-2.5 flex gap-2.5">
              {(
                [
                  { id: "makkah", label: "Makkah Al-Mukarramah" },
                  { id: "madinah", label: "Madinah Al-Munawwarah" },
                ] as const
              ).map((city) => {
                const active = selectedCity === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCity(city.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition",
                      active
                        ? "bg-[#0E1726] text-white"
                        : "border border-black/10 bg-white text-[#0E1726] hover:border-[#0E1726]/35"
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5" /> {city.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Quantity Presets + Stepper */}
          <div className="mt-6 rounded-2xl border border-black/[0.06] bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
                Select Quantity
              </p>
              <span className="text-sm font-extrabold text-[#0E1726]">
                Total: {totalFormatted}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {item.presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setQty(p)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-bold transition",
                    qty === p
                      ? "bg-[#D9540F] text-white"
                      : "border border-black/10 bg-[#FAF8F5] text-[#0E1726] hover:border-[#D9540F]/40"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3.5">
              <span className="text-xs font-semibold text-[#6B7280]">
                Custom Quantity
              </span>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F4F3F1] px-2.5 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0E1726]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-14 bg-transparent text-center text-base font-extrabold text-[#0E1726] outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(5000, q + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0E1726]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Intention Quick Pick */}
          <div className="mt-5">
            <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
              Intention (Niyyah)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {CHARITY_INTENTIONS.slice(0, 4).map((intent) => (
                <button
                  key={intent}
                  type="button"
                  onClick={() => setSelectedIntention(intent)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                    selectedIntention === intent
                      ? "bg-[#0E1726] text-white"
                      : "border border-black/10 bg-white text-[#374151]"
                  )}
                >
                  {intent}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => addToCart(item, qty, true)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#0E1726] bg-white px-6 py-3.5 text-sm font-bold text-[#0E1726] transition hover:bg-[#0E1726] hover:text-white"
            >
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
            <button
              type="button"
              onClick={handleSponsorNow}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D9540F] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#BF470B]"
            >
              Sponsor Now ({totalFormatted}) <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Related Sponsorship Options */}
      {related.length > 0 && (
        <div className="mt-16 border-t border-black/[0.06] pt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#0E1726]">
              More Sponsorship Options
            </h2>
            <Link
              href="/food/menu"
              className="text-sm font-bold text-[#D9540F] hover:text-[#BF470B]"
            >
              View All →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {related.map((r) => (
              <FoodCard key={r.id} item={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
