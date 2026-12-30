"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Minus, Plus, Star } from "lucide-react";
import {
  formatSponsorshipPrice,
  type SponsorshipItem,
} from "@/lib/madinah-catalog";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import {
  getDefaultAddQty,
  getUnitLabel,
} from "@/modules/food/components/food-icons";
import { cn } from "@/lib/utils";

export function FoodCard({ item }: { item: SponsorshipItem }) {
  const {
    currency,
    favorites,
    toggleFavorite,
    cart,
    addToCart,
    updateCartLine,
  } = useFoodStore();

  const cartLine = cart.find((l) => l.item.id === item.id);
  const inCartQty = cartLine?.qty ?? 0;

  const unitPrice = formatSponsorshipPrice(item.priceInInr, currency);
  const unitLabel = getUnitLabel(item);
  const defaultQty = getDefaultAddQty();
  const isFav = Boolean(favorites[item.id]);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_10px_rgba(14,23,38,0.04)] transition duration-200 hover:shadow-[0_12px_28px_-12px_rgba(14,23,38,0.14)]">
      {/* Compact 4:3 Appetizing Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1A17]">
        <Link href={`/food/menu/${item.id}`} className="block h-full w-full">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/45 to-transparent" />

        {item.badge && (
          <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-[#0E1726]/85 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm sm:left-2.5 sm:top-2.5">
            {item.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(item.id)}
          aria-label="Save item"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#0E1726] shadow-xs backdrop-blur-sm transition hover:bg-white sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
        >
          <Heart
            className={cn(
              "h-3.5 w-3.5 transition sm:h-4 sm:w-4",
              isFav ? "fill-[#D9540F] text-[#D9540F]" : "text-[#4B5563]"
            )}
          />
        </button>

        {/* Bottom-left subtle rating pill (Swiggy / Nykaa cue) */}
        <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0E1726] shadow-2xs">
          <Star className="h-2.5 w-2.5 fill-emerald-600 text-emerald-600" />
          4.9
        </span>
      </div>

      {/* Tight Production E-Commerce Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <Link href={`/food/menu/${item.id}`} className="group/title">
          <h3 className="line-clamp-1 text-[13.5px] font-bold tracking-tight text-[#0E1726] transition group-hover/title:text-[#D9540F] sm:text-[15px]">
            {item.name}
          </h3>
        </Link>

        <p className="mt-0.5 line-clamp-1 text-[11px] text-[#6B7280] sm:text-xs">
          {item.subtitle}
        </p>

        {/* Price + Blinkit/Swiggy Smart ADD <-> Live Stepper */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="leading-none">
            <p className="text-[15px] font-extrabold text-[#0E1726] sm:text-base">
              {unitPrice}
            </p>
            <p className="mt-0.5 text-[10.5px] font-medium text-[#6B7280]">
              {unitLabel}
            </p>
          </div>

          {inCartQty === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(item, defaultQty, false)}
              className="rounded-xl border border-[#D9540F] bg-[#FFF5EE] px-3.5 py-1.5 text-xs font-extrabold text-[#D9540F] shadow-2xs transition hover:bg-[#D9540F] hover:text-white sm:px-4 sm:py-2"
            >
              ADD
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9540F] px-1.5 py-1 text-white shadow-sm sm:gap-2 sm:px-2 sm:py-1.5">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => updateCartLine(item.id, -1)}
                className="flex h-6 w-6 items-center justify-center rounded-lg hover:bg-white/15"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[20px] text-center text-xs font-extrabold">
                {inCartQty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => updateCartLine(item.id, 1)}
                className="flex h-6 w-6 items-center justify-center rounded-lg hover:bg-white/15"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
