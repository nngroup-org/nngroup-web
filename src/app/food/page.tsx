"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import {
  CATEGORY_TILES,
  matchesFoodCategory,
  type FoodFilterKey,
} from "@/modules/food/components/food-icons";
import { FoodCard } from "@/modules/food/components/food-card";
import { cn } from "@/lib/utils";

const HERO_BANNERS = [
  {
    id: "biryani",
    eyebrow: "MAKKAH & MADINAH · DAILY DISTRIBUTION",
    title: "Fresh Dum Biryani for Pilgrims in Need",
    subtitle:
      "Hygienically cooked Chicken, Beef & Mutton biryani meal boxes distributed free with real-time WhatsApp proof.",
    ctaLabel: "Sponsor Biryani Meals",
    ctaHref: "/food/menu?cat=Biryani",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1800&q=85",
    stat: "48,290+ Meals Served",
  },
  {
    id: "tea",
    eyebrow: "TEA FOR MADINAH · SIGNATURE INITIATIVE",
    title: "Serve Warm Madinah Tea & Ajwa Dates",
    subtitle:
      "Sponsor cups of freshly brewed mint black tea, traditional chai, and blessed Madinah Ajwa dates in Saudi Arabia.",
    ctaLabel: "Sponsor Tea & Dates",
    ctaHref: "/food/menu?cat=Tea",
    image: "/images/food-banner-tea.jpg",
    stat: "125,400+ Cups Served",
  },
];

export default function FoodHomePage() {
  const { catalog, cityObj, currency } = useFoodStore();
  const [activeCategory, setActiveCategory] = useState<FoodFilterKey>("All");
  const [slide, setSlide] = useState(0);

  // Subtle auto-rotate campaign banner every 6 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % HERO_BANNERS.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => matchesFoodCategory(item, activeCategory));
  }, [catalog, activeCategory]);

  const currentBanner = HERO_BANNERS[slide];

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-6 lg:px-8">
      {/* ================================================================
          1. COMPACT STUDIO CAMPAIGN BANNER CAROUSEL (Myntra / Swiggy Standard)
      ================================================================ */}
      <section className="relative overflow-hidden rounded-[22px] bg-[#141210] shadow-md sm:rounded-[28px]">
        <div className="relative h-[220px] w-full sm:h-[300px] lg:h-[360px]">
          <Image
            key={currentBanner.id}
            src={currentBanner.image}
            alt={currentBanner.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1117]/95 via-[#0E1117]/72 to-[#0E1117]/20" />

          <div className="relative z-10 flex h-full max-w-xl flex-col justify-center px-5 sm:px-10 lg:px-12">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#F5A879] uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A879]" /> {currentBanner.stat}
            </span>

            <h1 className="mt-2.5 text-xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-3xl lg:text-4xl">
              {currentBanner.title}
            </h1>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              {currentBanner.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5">
              <Link
                href={currentBanner.ctaHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D9540F] px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#BF470B] sm:px-6 sm:py-3 sm:text-sm"
              >
                {currentBanner.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/food/how-it-works"
                className="hidden rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:inline-flex"
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Slide Dots + Arrows */}
          <div className="absolute bottom-3.5 right-4 z-10 flex items-center gap-2 sm:bottom-5 sm:right-6">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() =>
                setSlide((s) => (s - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
              }
              className="hidden h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/70 sm:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1.5 backdrop-blur-sm">
              {HERO_BANNERS.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`Banner ${idx + 1}`}
                  onClick={() => setSlide(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    idx === slide ? "w-5 bg-[#F5A879]" : "w-1.5 bg-white/45"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() => setSlide((s) => (s + 1) % HERO_BANNERS.length)}
              className="hidden h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/70 sm:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. REAL PHOTO CATEGORY STRIP (Swiggy / Zomato Standard)
      ================================================================ */}
      <section className="mt-6 sm:mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold tracking-tight text-[#0E1726] sm:text-base">
            What would you like to sponsor?
          </h2>
          <Link
            href="/food/menu"
            className="text-xs font-bold text-[#D9540F] hover:text-[#BF470B]"
          >
            All Categories →
          </Link>
        </div>

        <div className="no-scrollbar mt-2.5 flex gap-3.5 overflow-x-auto px-1 py-1.5 sm:gap-5 lg:grid lg:grid-cols-7 lg:overflow-visible">
          {CATEGORY_TILES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="group flex shrink-0 flex-col items-center gap-2 focus:outline-none"
              >
                <div
                  className={cn(
                    "relative h-16 w-16 overflow-hidden rounded-full bg-white p-0.5 shadow-xs transition sm:h-20 sm:w-20",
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
                      sizes="80px"
                      className="object-cover transition duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span
                  className={cn(
                    "text-[11px] font-bold sm:text-xs",
                    active ? "text-[#D9540F]" : "text-[#374151]"
                  )}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          3. 2-COLUMN MOBILE / 4-COLUMN DESKTOP PRODUCT GRID
      ================================================================ */}
      <section className="mt-7 sm:mt-10">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-[#0E1726] sm:text-2xl">
              {activeCategory === "All"
                ? "Popular for Sponsorship"
                : `${activeCategory} Sponsorship`}
            </h2>
            <p className="mt-0.5 text-[11px] font-medium text-[#6B7280] sm:text-xs">
              Serving in <span className="font-bold text-[#0E1726]">{cityObj.name}</span>{" "}
              · Saudi Arabia (SAR)
            </p>
          </div>

          <Link
            href="/food/menu"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#D9540F] hover:text-[#BF470B] sm:text-sm"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* ================================================================
          4. COMPACT VERIFIED TRUST STRIP
      ================================================================ */}
      <section className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
        {[
          {
            icon: ShieldCheck,
            title: "100% Free Distribution",
            desc: "Handed directly to pilgrims & needy families with zero fee.",
          },
          {
            icon: Utensils,
            title: "Fresh Hygienic Kitchens",
            desc: "Cooked fresh daily in Makkah & Madinah under strict quality checks.",
          },
          {
            icon: Camera,
            title: "WhatsApp Photo Proof",
            desc: "Receive real-time photo & video proof directly on WhatsApp.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-2xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEADE] text-[#D9540F]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#0E1726] sm:text-sm">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#6B7280] sm:text-xs">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
