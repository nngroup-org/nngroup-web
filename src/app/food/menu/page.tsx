"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Heart, Search, SlidersHorizontal } from "lucide-react";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import {
  CATEGORY_TILES,
  matchesFoodCategory,
  type FoodFilterKey,
} from "@/modules/food/components/food-icons";
import { FoodCard } from "@/modules/food/components/food-card";
import { cn } from "@/lib/utils";

type SortOption = "popular" | "price-asc" | "price-desc";

function FoodMenuInner() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("cat") as FoodFilterKey) || "All";
  const initialQuery = searchParams.get("q") || "";

  const { catalog, cityObj, currency, favorites } = useFoodStore();

  const [activeCategory, setActiveCategory] = useState<FoodFilterKey>(
    CATEGORY_TILES.some((c) => c.id === initialCat) ? initialCat : "All"
  );
  const [search, setSearch] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredItems = useMemo(() => {
    let list = catalog.filter((item) =>
      matchesFoodCategory(item, activeCategory)
    );
    if (savedOnly) {
      list = list.filter((item) => Boolean(favorites[item.id]));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceInInr - b.priceInInr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceInInr - a.priceInInr);
    }
    return list;
  }, [catalog, activeCategory, savedOnly, favorites, search, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#D9540F] uppercase">
            FULL SPONSORSHIP MENU
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0E1726] sm:text-3xl">
            Meals, Tea &amp; Dates Catalog
          </h1>
          <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
            Serving in <span className="font-bold text-[#0E1726]">{cityObj.name}</span>{" "}
            · Saudi Arabia (SAR)
          </p>
        </div>
        <p className="text-xs font-semibold text-[#6B7280]">
          Showing {filteredItems.length} sponsorship{" "}
          {filteredItems.length === 1 ? "option" : "options"}
        </p>
      </div>

      {/* Circular Real Photo Category Strip */}
      <div className="no-scrollbar mt-4 flex gap-3.5 overflow-x-auto px-1 py-1.5 sm:gap-5 lg:grid lg:grid-cols-7 lg:overflow-visible">
        {CATEGORY_TILES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className="group flex shrink-0 flex-col items-center gap-1.5 focus:outline-none"
            >
              <div
                className={cn(
                  "relative h-14 w-14 overflow-hidden rounded-full bg-white p-0.5 shadow-xs transition sm:h-16 sm:w-16",
                  active
                    ? "ring-2 ring-[#D9540F] ring-offset-2 ring-offset-[#F7F6F3]"
                    : "ring-1 ring-black/10 group-hover:ring-[#D9540F]/50"
                )}
              >
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
              </div>
              <span
                className={cn(
                  "text-[11px] font-bold",
                  active ? "text-[#D9540F]" : "text-[#374151]"
                )}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="mt-5 flex flex-col gap-2.5 rounded-2xl border border-black/[0.06] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by meal, tea, dates..."
            className="w-full rounded-xl bg-[#F5F3F0] py-2 pl-10 pr-4 text-base text-[#0E1726] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#D9540F]/50 sm:text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition",
              savedOnly
                ? "border-[#D9540F]/30 bg-[#FCEADE] text-[#D9540F]"
                : "border-black/10 bg-[#FAF8F5] text-[#374151]"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", savedOnly && "fill-[#D9540F]")} />
            Saved
          </button>

          <div className="inline-flex flex-1 items-center gap-1.5 rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-1.5 sm:flex-none">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B7280]" />
            <select
              aria-label="Sort menu"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full bg-transparent text-base font-bold text-[#0E1726] outline-none sm:text-xs"
            >
              <option value="popular">Sort: Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2-Column Mobile / 4-Column Desktop Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-black/[0.06] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#0E1726]">
            No sponsorship items match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
              setSavedOnly(false);
            }}
            className="mt-4 rounded-full bg-[#D9540F] px-6 py-2.5 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FoodMenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#6B7280]">
          Loading menu...
        </div>
      }
    >
      <FoodMenuInner />
    </Suspense>
  );
}
