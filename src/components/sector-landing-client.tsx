"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  HeartHandshake,
  Layers,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { useCMSData } from "@/hooks/use-cms";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { SectorIcon } from "@/components/sector-icon";
import { CountryFlag } from "@/components/country-flag";
import { useEnquiryModal } from "@/components/providers";
import { SECTOR_THEMES } from "@/lib/sector-themes";
import { cn } from "@/lib/utils";
import type { CMSStorePayload, EcommerceProduct, SectorSlug } from "@/types/cms";

interface SectorLandingClientProps {
  slug: SectorSlug;
  initialData: CMSStorePayload;
}

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export function SectorLandingClient({ slug, initialData }: SectorLandingClientProps) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;
  const { openEnquiry } = useEnquiryModal();

  const sector = cms.sectors.find((s) => s.slug === slug) || cms.sectors[0];
  const otherSectors = cms.sectors.filter((s) => s.slug !== sector.slug).slice(0, 3);
  const theme = SECTOR_THEMES[slug] || SECTOR_THEMES["business-setup"];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Travel & Visa Filter
  const [travelFilter, setTravelFilter] = useState<string>("All");
  const filteredTravel = useMemo(() => {
    if (travelFilter === "All") return cms.travelPackages;
    return cms.travelPackages.filter((t) => t.category === travelFilter);
  }, [cms.travelPackages, travelFilter]);

  // Real Estate Filter (Live from /admin/real-estate CMS!)
  const [propertyFilter, setPropertyFilter] = useState<string>("All");
  const featuredProperties = useMemo(
    () =>
      (cms.properties || []).map((p) => ({
        id: p.id,
        title: p.title,
        location: p.location,
        category: p.category,
        yield: p.yield_label,
        badge: p.badge,
        beds: p.beds,
        baths: p.baths,
        area: p.area,
        image: p.image,
      })),
    [cms.properties]
  );

  const filteredProperties = useMemo(() => {
    if (propertyFilter === "All") return featuredProperties;
    return featuredProperties.filter((p) => p.category === propertyFilter);
  }, [featuredProperties, propertyFilter]);

  // E-Commerce Filter & Shortlist Drawer
  const [productCategory, setProductCategory] = useState<string>("All");
  const [cart, setCart] = useState<{ product: EcommerceProduct; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const productCategories = useMemo(() => {
    const cats = Array.from(new Set(cms.products.map((p) => p.category)));
    return ["All", ...cats];
  }, [cms.products]);

  const filteredProducts = useMemo(() => {
    if (productCategory === "All") return cms.products;
    return cms.products.filter((p) => p.category === productCategory);
  }, [cms.products, productCategory]);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const addToCart = (product: EcommerceProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const primaryCtaLabel =
    slug === "ecommerce"
      ? "Launch Your Store / Enquire"
      : slug === "travel-visa"
        ? "Plan Journey / Apply Visa"
        : slug === "real-estate"
          ? "Book Private Consultation"
          : slug === "madinah-tea-service"
            ? "Contribute to Tea for Madinah"
            : slug === "construction-interior"
              ? "Book Design-Build Review"
              : "Start Company Setup";

  return (
    <div className={cn("min-h-screen text-[#141413]", theme.pageBg)}>
      <Navbar phone={cms.settings.phone} overlay />

      {/* ================================================================
          DISTINCT HERO ARCHITECTURES PER SECTOR THEME
      ================================================================ */}

      {/* ARCHITECTURE 1: ALABASTER EDITORIAL FADE (Business Setup — Mirrors Approved Homepage) */}
      {theme.heroMode === "alabaster-fade" && (
        <section className="relative overflow-hidden bg-[#F7F4EE] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-22">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute right-0 top-0 h-full w-full lg:w-[62%]">
              <Image
                src={sector.hero_image}
                alt={sector.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover object-center opacity-45 lg:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#F7F4EE]/65 via-[#F7F4EE]/40 to-[#F7F4EE] lg:bg-gradient-to-r lg:from-[#F7F4EE] lg:via-[#F7F4EE]/45 lg:via-38% lg:to-transparent" />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: SMOOTH_EASE }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#0F523F] uppercase">
                <span>{sector.eyebrow}</span>
                <span className="h-[1px] w-9 bg-[#0F523F]/40" />
              </div>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl lg:text-[54px]">
                {sector.title}
              </h1>
              <p className="mt-3 text-lg font-semibold text-[#0F523F]">{sector.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#5F5A52] sm:text-base">
                {sector.hero_description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openEnquiry({ sector: sector.title })}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold",
                    theme.primaryBtnClass
                  )}
                >
                  {primaryCtaLabel} <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="#division-showcase"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCD4C6] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#141413] transition hover:border-[#141413]"
                >
                  Explore Programs
                </a>
              </div>
            </motion.div>

            {/* Sovereign Jurisdiction Strip + KPIs */}
            <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {sector.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-[#E5DDD0] bg-white/90 p-5 shadow-xs backdrop-blur-sm"
                >
                  <p className="text-2xl font-extrabold text-[#082B22] sm:text-3xl">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#5F5A52]">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ARCHITECTURE 2: SPLIT ARCHITECTURAL GALLERY HERO (Real Estate & Construction/Interior) */}
      {theme.heroMode === "split-gallery" && (
        <section className={cn("pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20", theme.pageBg)}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                className="lg:col-span-6"
              >
                <div
                  className={cn(
                    "inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] uppercase",
                    theme.accentTextClass
                  )}
                >
                  <span>{sector.eyebrow}</span>
                  <span className="h-[1px] w-9 bg-current opacity-40" />
                </div>
                <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl">
                  {sector.title}
                </h1>
                <p className={cn("mt-3 text-lg font-semibold", theme.accentTextClass)}>
                  {sector.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#5F5A52] sm:text-base">
                  {sector.hero_description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openEnquiry({ sector: sector.title })}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold",
                      theme.primaryBtnClass
                    )}
                  >
                    {primaryCtaLabel} <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#division-showcase"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8D0C2] bg-white px-6 py-3.5 text-sm font-semibold text-[#141413] transition hover:border-[#141413]"
                  >
                    {slug === "real-estate" ? "View Portfolio" : "Explore Capabilities"}
                  </a>
                </div>

                {/* Compact Horizontal Architectural Metrics */}
                <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[#E2DACD] pt-6 sm:grid-cols-4">
                  {sector.stats.map((st) => (
                    <div key={st.label}>
                      <p className="text-2xl font-extrabold text-[#141413]">{st.value}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#6B655D]">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Tall Framed Architectural Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: SMOOTH_EASE }}
                className="relative h-[360px] overflow-hidden rounded-[30px] border border-[#E2DACD] shadow-2xl sm:h-[460px] lg:col-span-6"
              >
                <Image
                  src={sector.hero_image}
                  alt={sector.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                    {slug === "real-estate"
                      ? "UAE · Saudi Arabia · Qatar · India"
                      : "Turnkey Architecture & Luxury Fit-Outs"}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-bold",
                      theme.badgeClass
                    )}
                  >
                    NN Group Division
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ARCHITECTURE 3: FULL-BLEED CINEMATIC HERO (Travel Midnight Sapphire & Tea for Madinah Espresso) */}
      {theme.heroMode === "full-dark-cinema" && (
        <section
          className={cn(
            "relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 lg:pt-36 lg:pb-24",
            theme.darkBgClass
          )}
        >
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={
                slug === "madinah-tea-service"
                  ? "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1800&q=85"
                  : sector.hero_image
              }
              alt={sector.title}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div
              className={cn(
                "absolute inset-0",
                slug === "madinah-tea-service"
                  ? "bg-gradient-to-r from-[#1D120D] via-[#221610]/85 to-[#221610]/45"
                  : "bg-gradient-to-r from-[#0A1B2B] via-[#0E2439]/85 to-[#0E2439]/45"
              )}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: SMOOTH_EASE }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C170]/35 bg-[#E5C170]/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
                  <SectorIcon icon={sector.icon} className="h-3.5 w-3.5" />
                  <span>{sector.eyebrow}</span>
                </div>
                <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[54px]">
                  {sector.title}
                </h1>
                <p className="mt-3 text-lg font-semibold text-[#F0D28C] sm:text-xl">
                  {sector.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {sector.hero_description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openEnquiry({ sector: sector.title })}
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
                  >
                    {primaryCtaLabel} <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#division-showcase"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    {slug === "madinah-tea-service"
                      ? "How You Can Participate"
                      : "Explore Curated Journeys"}
                  </a>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                {sector.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur-md"
                  >
                    <p className="text-2xl font-extrabold text-[#F0D28C] sm:text-3xl">
                      {st.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/75">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ARCHITECTURE 4: BOUTIQUE LINEN & BOTANICAL OLIVE HERO (E-Commerce Storefront) */}
      {theme.heroMode === "boutique-linen" && (
        <section className="border-b border-[#E3DEC9] bg-[#F8F6F1] pt-28 pb-14 sm:pt-32 lg:pt-36">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#9A632D] uppercase">
                  <span>{sector.eyebrow}</span>
                  <span className="h-[1px] w-9 bg-[#C28345]/50" />
                </div>
                <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#1D2D24] sm:text-5xl">
                  {sector.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#55615A] sm:text-base">
                  {sector.hero_description}
                </p>
              </motion.div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1D2D24]/20 bg-white px-5 py-3 text-sm font-bold text-[#1D2D24] shadow-xs transition hover:border-[#1D2D24]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#9A632D]" />
                  Shortlist ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiry({ sector: sector.title })}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold",
                    theme.primaryBtnClass
                  )}
                >
                  {primaryCtaLabel} <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {sector.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-[#E3DEC9] bg-white p-5"
                >
                  <p className="text-2xl font-extrabold text-[#1D2D24]">{st.value}</p>
                  <p className="mt-1 text-xs font-medium text-[#5F6A63]">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          SECTOR-SPECIFIC FLAGSHIP CONTENT ARCHITECTURES
      ================================================================ */}
      <section
        id="division-showcase"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        {/* 1. TRAVEL & VISA: ASYMMETRIC BENTO JOURNEYS GRID (Sapphire Theme) */}
        {slug === "travel-visa" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#9A7230] uppercase">
                  CURATED JOURNEYS &amp; EXPRESS VISAS
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E2439]">
                  Handpicked Destinations &amp; Priority Visas
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Holiday Package", "Visa Service", "Umrah & Pilgrimage"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTravelFilter(cat)}
                      className={cn(
                        "rounded-full px-4 py-2 text-xs font-bold transition",
                        travelFilter === cat
                          ? "bg-[#0E2439] text-[#F0D28C]"
                          : "border border-[#DCD6CA] bg-white text-[#3D4B59] hover:border-[#0E2439]"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Asymmetric Bento: First card wide feature on lg, remaining 2-col */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredTravel.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  className={cn(
                    "group overflow-hidden rounded-[26px] border border-[#E0DBD0] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl",
                    idx === 0 && filteredTravel.length > 2 && "md:col-span-2 md:grid md:grid-cols-12"
                  )}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      idx === 0 && filteredTravel.length > 2
                        ? "min-h-[260px] md:col-span-6 md:min-h-[340px]"
                        : "h-60 w-full"
                    )}
                  >
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B2B]/75 via-transparent to-transparent" />
                    {pkg.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#0E2439] px-3 py-1 text-xs font-bold text-[#F0D28C]">
                        {pkg.badge}
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0D28C]">
                        <MapPin className="h-3.5 w-3.5" /> {pkg.destination}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold">{pkg.title}</h3>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "flex flex-col justify-between p-6",
                      idx === 0 && filteredTravel.length > 2 && "md:col-span-6 md:p-8"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs font-semibold text-[#5A6775]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#0E2439]" /> {pkg.duration}
                        </span>
                        <span className="rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-[#0E2439]">
                          {pkg.category}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {pkg.inclusions.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2 text-sm text-[#2C3A47]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7230]" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          sector: "Travel, Visa & Tourism",
                          subject: `${pkg.title} (${pkg.destination})`,
                        })
                      }
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0E2439] py-3 text-sm font-bold text-white transition hover:bg-[#173857]"
                    >
                      Enquire &amp; Customize <ArrowUpRight className="h-4 w-4 text-[#F0D28C]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. REAL ESTATE: ARCHITECTURAL GALLERY PORTFOLIO (Travertine & Bronze) */}
        {slug === "real-estate" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#8C6438] uppercase">
                  <Building2 className="h-3.5 w-3.5" /> CURATED PORTFOLIO
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C1A18]">
                  Signature Residences &amp; Commercial Spaces
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Luxury Villas", "Apartments", "Off-Plan", "Commercial"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPropertyFilter(cat)}
                      className={cn(
                        "rounded-full px-4 py-2 text-xs font-bold transition",
                        propertyFilter === cat
                          ? "bg-[#1C1A18] text-[#DFBA8C]"
                          : "border border-[#DCD4C6] bg-white text-[#4A453F] hover:border-[#1C1A18]"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="group overflow-hidden rounded-[26px] border border-[#DFD7CA] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-68 w-full overflow-hidden">
                    <Image
                      src={prop.image}
                      alt={prop.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#AD8253] px-3 py-1 text-xs font-bold text-white">
                      {prop.badge}
                    </span>
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#1C1A18]/85 px-3 py-1 text-xs font-bold text-[#DFBA8C] backdrop-blur-sm">
                      <TrendingUp className="h-3.5 w-3.5" /> {prop.yield}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#DFBA8C]">
                        <MapPin className="h-3.5 w-3.5" /> {prop.location}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold">{prop.title}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F5F1EA] p-3 text-center text-xs font-semibold text-[#3A3631]">
                      <div className="flex items-center justify-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-[#8C6438]" />
                        <span>{prop.beds}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 border-x border-[#DFD7CA]">
                        <Bath className="h-4 w-4 text-[#8C6438]" />
                        <span>{prop.baths}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5">
                        <Maximize2 className="h-4 w-4 text-[#8C6438]" />
                        <span>{prop.area}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          sector: "Real Estate & Properties",
                          subject: `${prop.title} (${prop.location})`,
                        })
                      }
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1A18] py-3 text-sm font-bold text-white transition hover:bg-[#2F2B27]"
                    >
                      Book Private Viewing / Floor Plan{" "}
                      <ArrowUpRight className="h-4 w-4 text-[#DFBA8C]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. E-COMMERCE: BOUTIQUE FLAGSHIP PRODUCT GALLERY (Olive & Linen) */}
        {slug === "ecommerce" && (
          <div className="mb-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {productCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProductCategory(cat)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-bold transition",
                      productCategory === cat
                        ? "bg-[#1D2D24] text-[#EBC896]"
                        : "border border-[#DDD8C8] bg-white text-[#3F4A43] hover:border-[#1D2D24]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#1D2D24] px-5 py-2.5 text-xs font-bold text-[#EBC896]"
              >
                <ShoppingBag className="h-4 w-4" /> View Shortlist ({cartCount})
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E3DEC9] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-[#EFECE3]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1D2D24] px-3 py-1 text-[11px] font-bold text-[#EBC896]">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#1D2D24]">
                      <Star className="h-3.5 w-3.5 fill-[#C28345] text-[#C28345]" />
                      {product.rating}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold tracking-wider text-[#9A632D] uppercase">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#1D2D24]">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#55615A]">
                      {product.short_description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#EFECE3] pt-4">
                      <span className="text-xs font-semibold text-[#1D2D24]/70">
                        Retail &amp; Wholesale
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1D2D24] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#2B4235]"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#EBC896]" /> Shortlist
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BUSINESS SETUP: SOVEREIGN JURISDICTIONS BAR (Emerald & Alabaster) */}
        {slug === "business-setup" && (
          <div className="mb-14 rounded-[26px] border border-[#E5DDD0] bg-[#EFEAE1] p-6 sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#0F523F] uppercase">
              SUPPORTED JURISDICTIONS
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#141413]">
              Company Formation &amp; Licensing Across 6 High-Growth Markets
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {cms.countries.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      sector: "Business Setup & Registrations",
                      subject: `Company Formation in ${c.name} (${c.hub_city})`,
                    })
                  }
                  className="flex items-center gap-2.5 rounded-2xl border border-[#E2DACD] bg-white px-3.5 py-3 text-left transition hover:border-[#082B22] hover:shadow-sm"
                >
                  <CountryFlag code={c.code} className="h-4 w-6" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">{c.name}</p>
                    <p className="text-[10px] text-[#6B655D]">Enquire →</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 5. TEA FOR MADINAH: HEARTFELT IMPACT PILLARS (Espresso & Gold) */}
        {slug === "madinah-tea-service" && (
          <div className="mb-16 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: "Continuous Act of Kindness",
                desc: "Every contribution directly funds fresh, steaming Arabian tea served with warmth to visitors and pilgrims in Madinah Al-Munawwarah.",
              },
              {
                icon: Sparkles,
                title: "Authentic Madinah Hospitality",
                desc: "Prepared daily by our dedicated on-ground hospitality team using quality tea blends, clean cups, and respectful service.",
              },
              {
                icon: CheckCircle2,
                title: "Transparent & Direct Coordination",
                desc: "Sponsor on behalf of family, loved ones, or corporate teams with direct WhatsApp confirmation from our Madinah desk.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-[#E4D8C6] bg-white p-7 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#221610] text-[#F0D28C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#221610]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F5249]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* 6. CONSTRUCTION & INTERIOR: STUDIO CRAFT PILLARS (Walnut & Brass) */}
        {slug === "construction-interior" && (
          <div className="mb-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "Architectural Design",
                desc: "Concept architecture, 3D visualization, structural drawings, and authority approvals.",
              },
              {
                icon: Layers,
                title: "Luxury Interior Fit-Outs",
                desc: "Bespoke joinery, Italian marble finishes, lighting design, and executive workspaces.",
              },
              {
                icon: Ruler,
                title: "Turnkey Villa Builds",
                desc: "End-to-end civil construction, MEP engineering, and landscape execution.",
              },
              {
                icon: Building2,
                title: "Commercial & Retail",
                desc: "Showrooms, hospitality lounges, and corporate offices delivered on schedule.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[24px] border border-[#DCD5C8] bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#251F1B] text-[#E6C58D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#251F1B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5F5852]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* ================================================================
            TAILORED PROGRAMS / OFFERINGS (Themed Per Sector, Zero Prices)
        ================================================================ */}
        <div>
          <div className="max-w-2xl">
            <p
              className={cn(
                "text-[11px] font-bold tracking-[0.22em] uppercase",
                theme.accentTextClass
              )}
            >
              SOLUTIONS &amp; PROGRAMS
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413]">
              Tailored {sector.short_title} Programs
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {sector.offerings.map((offering, idx) => (
              <div
                key={offering.id}
                className={cn(
                  "flex flex-col justify-between rounded-[26px] border p-7 transition",
                  idx === 1
                    ? cn("border-transparent text-white shadow-2xl", theme.darkBgClass)
                    : cn("bg-white text-[#141413] shadow-xs", theme.surfaceBorder)
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">{offering.title}</h3>
                    {offering.badge && (
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-3 py-1 text-[11px] font-bold",
                          idx === 1 ? "bg-[#E5C170] text-[#141413]" : theme.surfaceBg
                        )}
                      >
                        {offering.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      idx === 1 ? "text-white/75" : "text-[#5F5A52]"
                    )}
                  >
                    {offering.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                    {offering.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            idx === 1 ? "text-[#F0D28C]" : theme.accentTextClass
                          )}
                        />
                        <span className={idx === 1 ? "text-white/90" : "text-[#3D3A35]"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      sector: sector.title,
                      subject: offering.title,
                    })
                  }
                  className={cn(
                    "mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition",
                    idx === 1 ? "btn-gold" : theme.primaryBtnClass
                  )}
                >
                  Request Consultation <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================
            4-STEP EXECUTION ROADMAP (Themed Step Badges)
        ================================================================ */}
        <div className="mt-20">
          <p
            className={cn(
              "text-[11px] font-bold tracking-[0.22em] uppercase",
              theme.accentTextClass
            )}
          >
            EXECUTION ROADMAP
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413]">
            How We Deliver Results
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sector.process.map((step) => (
              <div
                key={step.step}
                className={cn("rounded-[22px] border bg-white p-6", theme.surfaceBorder)}
              >
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold",
                    theme.badgeClass
                  )}
                >
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#141413]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F5A52]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================
            CAPABILITIES + FAQS
        ================================================================ */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div
            className={cn(
              "rounded-[26px] border bg-white p-7 lg:col-span-5",
              theme.surfaceBorder
            )}
          >
            <div
              className={cn(
                "inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase",
                theme.accentTextClass
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>KEY CAPABILITIES</span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#141413]">
              Why Choose NN Group
            </h3>
            <ul className="mt-5 space-y-3">
              {sector.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#3D3A35]">
                  <CheckCircle2
                    className={cn("mt-0.5 h-4 w-4 shrink-0", theme.accentTextClass)}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p
              className={cn(
                "text-[11px] font-bold tracking-[0.22em] uppercase",
                theme.accentTextClass
              )}
            >
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#141413]">
              Common Questions About {sector.short_title}
            </h3>
            <div className="mt-5 space-y-3">
              {sector.faqs.map((faq, idx) => (
                <div
                  key={faq.question}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white",
                    theme.surfaceBorder
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#141413]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform",
                        theme.accentTextClass,
                        openFaq === idx && "rotate-180"
                      )}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="border-t border-[#F0ECE2] px-5 py-4 text-sm leading-relaxed text-[#5F5A52]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================
            EXPLORE OTHER NN GROUP DIVISIONS
        ================================================================ */}
        <div className="mt-20 border-t border-[#E4DDD1] pt-14">
          <h3 className="text-xl font-extrabold text-[#141413]">
            Explore Other NN Group Divisions
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherSectors.map((other) => (
              <Link
                key={other.id}
                href={`/sectors/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#E6DFD3] bg-white p-5 transition hover:border-[#141413]/40 hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE7] text-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                    <SectorIcon icon={other.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#141413]">{other.short_title}</p>
                    <p className="text-xs text-[#6B655D]">Enter division →</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#141413] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner settings={cms.settings} defaultSector={sector.title} />
      <Footer settings={cms.settings} />

      {/* ================================================================
          E-COMMERCE SLIDE-OVER PRODUCT SHORTLIST DRAWER (Olive & Linen Theme)
      ================================================================ */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F6F1] shadow-2xl">
            <div className="flex items-center justify-between bg-[#1D2D24] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#EBC896]" />
                <h3 className="text-base font-bold">Product Shortlist ({cartCount})</h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#C2BCB0]" />
                  <p className="mt-3 text-sm font-semibold text-[#1D2D24]">
                    Your shortlist is currently empty.
                  </p>
                  <p className="mt-1 text-xs text-[#55615A]">
                    Add products to request regional availability and wholesale/retail quotes.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#E3DEC9] bg-white p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFECE3]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#1D2D24]">{product.name}</p>
                        <p className="text-xs font-medium text-[#55615A]">{product.category}</p>
                        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#DDD8C8] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, -1)}
                            className="p-0.5 text-[#1D2D24]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, 1)}
                            className="p-0.5 text-[#1D2D24]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#E3DEC9] bg-white p-5">
                <p className="text-xs text-[#55615A]">
                  Submit your shortlist to receive tailored regional options for your market.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const summary = cart
                      .map((c) => `${c.qty}x ${c.product.name}`)
                      .join(", ");
                    setCartOpen(false);
                    openEnquiry({
                      sector: "E-Commerce Solutions",
                      subject: `Product Enquiry: ${summary}`,
                    });
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1D2D24] py-3 text-sm font-bold text-[#EBC896] transition hover:bg-[#283E32]"
                >
                  Request Regional Quote <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
