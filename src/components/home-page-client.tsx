"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  X,
} from "lucide-react";
import { useCMSData } from "@/hooks/use-cms";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SectorIcon } from "@/components/sector-icon";
import { PreIntro } from "@/components/pre-intro";
import { CountryFlag } from "@/components/country-flag";
import { GlobalNetworkMap } from "@/components/global-network-map";
import type { CMSStorePayload, Sector } from "@/types/cms";

// Display order & concise editorial card labels matching the new design
const DIVISION_ORDER: Partial<
  Record<
    Sector["slug"],
    { order: number; displayTitle: string; shortDesc: string; cardImage: string }
  >
> = {
  "travel-visa": {
    order: 1,
    displayTitle: "Travel & Hospitality",
    shortDesc: "Hotels, flights, Umrah and transportation services.",
    cardImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85",
  },
  "real-estate": {
    order: 2,
    displayTitle: "Real Estate",
    shortDesc: "Property marketplace, sales and investment opportunities.",
    cardImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
  },
  ecommerce: {
    order: 3,
    displayTitle: "Commerce",
    shortDesc: "A multi-vendor marketplace for businesses and individuals.",
    cardImage:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=85",
  },
  "business-setup": {
    order: 4,
    displayTitle: "Business Solutions",
    shortDesc: "Company formation, registrations and business support in GCC.",
    cardImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
  },
  "construction-interior": {
    order: 5,
    displayTitle: "Construction & Interior",
    shortDesc: "Turnkey architectural design, fit-outs and commercial builds.",
    cardImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
};

export function HomePageClient({ initialData }: { initialData: CMSStorePayload }) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;
  const { settings, sectors, countries, testimonials } = cms;

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [activeMarket, setActiveMarket] = useState<string | null>(null);

  // Auto-advancing + swipeable Hero Image Carousel (Live from Admin CMS!)
  const heroSlides = useMemo(() => {
    if (settings.hero_slides && settings.hero_slides.length > 0) {
      return settings.hero_slides;
    }
    return [
      {
        src: settings.hero_image,
        label: "Madinah · Saudi Arabia",
        alt: "Madinah Al-Munawwarah architectural skyline",
      },
      {
        src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85",
        label: "Dubai · United Arab Emirates",
        alt: "Dubai global business hub skyline",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
        label: "Luxury Real Estate · GCC",
        alt: "Modern luxury villa and real estate architecture",
      },
      {
        src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1800&q=85",
        label: "Kuala Lumpur · Malaysia",
        alt: "Kuala Lumpur skyline — NN Group Head Office",
      },
    ];
  }, [settings.hero_image, settings.hero_slides]);

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroDirection, setHeroDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroDirection(1);
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, [heroSlides.length]);

  const goToHeroSlide = (nextIdx: number) => {
    const normalized = (nextIdx + heroSlides.length) % heroSlides.length;
    setHeroDirection(nextIdx >= heroIndex ? 1 : -1);
    setHeroIndex(normalized);
  };

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      goToHeroSlide(diff > 0 ? heroIndex + 1 : heroIndex - 1);
    }
    touchStartX.current = null;
  };

  const smoothEase = [0.16, 1, 0.3, 1] as const;

  const heroContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.11, delayChildren: 0.15 },
    },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: smoothEase },
    },
  };

  // Show the 4 primary Business Divisions in the 4-column editorial grid (Tea for Madinah has its own dedicated hero initiative card above)
  const orderedDivisions = [...sectors]
    .filter((s) => s.slug !== "madinah-tea-service")
    .sort(
      (a, b) =>
        (DIVISION_ORDER[a.slug]?.order || 99) - (DIVISION_ORDER[b.slug]?.order || 99)
    )
    .slice(0, 4);

  const testimonialCount = testimonials.length;
  const [testimonialDir, setTestimonialDir] = useState<1 | -1>(1);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const activeTestimonialIdx =
    testimonialCount > 0
      ? ((testimonialPage % testimonialCount) + testimonialCount) % testimonialCount
      : 0;

  const goNextTestimonial = () => {
    setTestimonialDir(1);
    setTestimonialPage((p) => p + 1);
  };

  const goPrevTestimonial = () => {
    setTestimonialDir(-1);
    setTestimonialPage((p) => (p === 0 ? Math.max(testimonialCount - 1, 0) : p - 1));
  };

  // Gentle auto-swipe every 4.5 seconds (pauses on hover/touch)
  useEffect(() => {
    if (testimonialCount < 2 || testimonialPaused) return;
    const timer = window.setInterval(() => {
      setTestimonialDir(1);
      setTestimonialPage((p) => p + 1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [testimonialCount, testimonialPaused]);

  const prevTestimonial =
    testimonialCount > 1
      ? testimonials[(activeTestimonialIdx - 1 + testimonialCount) % testimonialCount]
      : null;
  const activeTestimonial =
    testimonialCount > 0 ? testimonials[activeTestimonialIdx] : null;
  const nextTestimonial =
    testimonialCount > 1
      ? testimonials[(activeTestimonialIdx + 1) % testimonialCount]
      : null;

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <PreIntro />
      <Navbar phone={settings.phone} overlay />

      {/* ================================================================
          1. RADIANT WARM ALABASTER HERO (Auto-Movable & Swipeable Multi-Image Slider)
      ================================================================ */}
      <section
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
        className="relative overflow-hidden bg-[#F7F4EE] pt-24 sm:pt-28 lg:pt-32"
      >
        {/* Auto-advancing & swipeable architectural hero imagery */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-full w-full overflow-hidden lg:w-[66%]">
            <AnimatePresence initial={false} mode="popLayout" custom={heroDirection}>
              <motion.div
                key={heroSlides[heroIndex].src}
                custom={heroDirection}
                initial={{ opacity: 0, x: heroDirection > 0 ? 48 : -48, scale: 1.04 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: heroDirection > 0 ? -36 : 36, scale: 1.01 }}
                transition={{ duration: 0.9, ease: smoothEase }}
                className="absolute inset-0"
              >
                <Image
                  src={heroSlides[heroIndex].src}
                  alt={heroSlides[heroIndex].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-center opacity-55 sm:opacity-75 lg:opacity-100"
                />
              </motion.div>
            </AnimatePresence>
            {/* Warm alabaster dissolve so left typography always stays crisp */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#F7F4EE]/55 via-[#F7F4EE]/35 to-[#F7F4EE]/95 lg:bg-gradient-to-r lg:from-[#F7F4EE] lg:via-[#F7F4EE]/35 lg:via-38% lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#F7F4EE] to-transparent" />
          </div>
        </div>

        <div className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="show"
              className="max-w-xl"
            >
              <motion.div
                variants={heroItem}
                className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#6B655D] uppercase"
              >
                <span>{settings.hero_eyebrow}</span>
                <span className="h-[1px] w-10 bg-[#C7BEB0]" />
              </motion.div>

              <motion.h1
                variants={heroItem}
                className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl lg:text-[58px]"
              >
                {settings.hero_title}
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-5 max-w-md text-sm leading-relaxed text-[#5F5A52] sm:text-base"
              >
                {settings.hero_subtitle}
              </motion.p>

              <motion.div
                variants={heroItem}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  href="/services"
                  className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-md"
                >
                  {settings.hero_primary_cta} <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#DDD5C7] bg-white/80 px-5 py-3 text-sm font-semibold text-[#141413] backdrop-blur-sm transition hover:border-[#141413]/30 hover:bg-white"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4CCC0] bg-white text-[#141413]">
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  {settings.hero_secondary_cta}
                </button>
              </motion.div>
            </motion.div>

            {/* Discreet Luxury Hero Slide Controls (Location + Dots + Prev/Next) */}
            <div className="inline-flex items-center gap-3 self-start rounded-full border border-white/25 bg-[#141413]/75 px-3.5 py-2 text-white shadow-lg backdrop-blur-md lg:self-end">
              <button
                type="button"
                aria-label="Previous hero image"
                onClick={() => goToHeroSlide(heroIndex - 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/85 transition hover:bg-[#E5C170] hover:text-[#141413]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>

              <span className="min-w-[140px] text-center text-[11px] font-semibold tracking-wide text-white/90">
                {heroSlides[heroIndex].label}
              </span>

              <div className="flex items-center gap-1.5">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    aria-label={`View ${slide.label}`}
                    onClick={() => goToHeroSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === heroIndex
                        ? "w-5 bg-[#F0D28C]"
                        : "w-1.5 bg-white/35 hover:bg-white/65"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next hero image"
                onClick={() => goToHeroSlide(heroIndex + 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/85 transition hover:bg-[#E5C170] hover:text-[#141413]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. GLOBAL INITIATIVE FEATURE CARD — "Tea for Madinah." (Dark Roasted Coffee & Gold)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: smoothEase }}
          className="relative overflow-hidden rounded-[28px] border border-[#E5C170]/25 bg-gradient-to-r from-[#211610] via-[#2C1D15] to-[#231711] text-white shadow-[0_22px_50px_-24px_rgba(33,22,16,0.65)]"
        >
          {/* Right-side pouring tea jug-to-glass photography (Editable from Admin CMS) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[64%]">
            <Image
              src={
                settings.tea_image ||
                "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1400&q=85"
              }
              alt="Pouring warm amber tea into a glass — Tea for Madinah"
              fill
              sizes="(max-width: 768px) 100vw, 64vw"
              className="object-cover object-center opacity-45 md:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#211610] via-[#211610]/70 via-35% to-transparent" />
          </div>

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#F0D28C] uppercase">
                <span>{settings.tea_eyebrow || "GLOBAL INITIATIVE"}</span>
                <span className="h-[1px] w-8 bg-[#E5C170]/55" />
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.02em] text-[#FAF6EF] sm:text-4xl">
                {settings.tea_title || "Tea for Madinah."}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E5DBD0] sm:text-[15px]">
                {settings.tea_subtitle ||
                  "Contribute towards serving tea in Madinah and be part of a continuous act of kindness."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/food"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold sm:text-sm"
                >
                  {settings.tea_cta || "Donate Tea Now"} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          3. FOUR BUSINESS DIVISIONS — Clean Reveal on Heading + ONE Card Only
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              OUR BUSINESS DIVISIONS
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-[#141413] sm:text-4xl">
              Four Business Divisions.
              <br />A Unified Vision.
            </h2>
          </div>

          <div className="hidden items-center gap-2.5 sm:flex">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD8CA] bg-white px-4 py-2 text-xs font-bold text-[#141413] transition hover:border-[#141413]"
            >
              Explore All Divisions <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* 4 Tall Vertical Cards — Only ONE spotlight card (index 1) glides in smoothly */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderedDivisions.map((sector, idx) => {
            const meta = DIVISION_ORDER[sector.slug];
            const isSpotlightCard = idx === 1;
            const cardInner = (
              <Link
                href={`/sectors/${sector.slug}`}
                className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[26px] border border-[#E6DFD3] bg-[#F2ECE3] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="absolute inset-0">
                  <Image
                    src={meta?.cardImage || sector.image}
                    alt={meta?.displayTitle || sector.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-[#F3EDE4] via-[#F3EDE4]/82 to-transparent" />
                </div>

                <div className="relative z-10 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#141413] shadow-sm backdrop-blur-sm transition group-hover:bg-[#141413] group-hover:text-white">
                    <SectorIcon icon={sector.icon} className="h-4 w-4" />
                  </div>

                  <h3 className="mt-3.5 text-xl font-extrabold leading-tight tracking-tight text-[#141413]">
                    {meta?.displayTitle || sector.short_title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5F5A52] sm:text-[13px]">
                    {meta?.shortDesc || sector.description}
                  </p>

                  <div className="mt-4 flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] shadow-xs transition group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );

            if (isSpotlightCard) {
              return (
                <motion.div
                  key={sector.id}
                  initial={{ opacity: 0, y: 44, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: smoothEase }}
                >
                  {cardInner}
                </motion.div>
              );
            }

            return <div key={sector.id}>{cardInner}</div>;
          })}
        </div>
      </section>

      {/* ================================================================
          4. OUR PRESENCE — DARK INTERNATIONAL NETWORK BANNER
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: smoothEase }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#08141D] via-[#0E202D] to-[#0A1721] p-7 text-white shadow-2xl sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#E5C170] uppercase">
                {settings.network_eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {settings.network_title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                {settings.network_description}
              </p>
              <div className="mt-6">
                <Link
                  href="/countries"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141413] transition hover:bg-[#F0D28C]"
                >
                  Explore Our Presence <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Hybrid Gold-Arc World Map */}
            <div className="relative lg:col-span-7">
              <GlobalNetworkMap activeCode={activeMarket} />
            </div>
          </div>

          {/* Interactive 6-Country Flag Strip */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {countries.map((country) => (
                <Link
                  key={country.id}
                  href={`/countries#${country.code.toLowerCase()}`}
                  onMouseEnter={() => setActiveMarket(country.code)}
                  onMouseLeave={() => setActiveMarket(null)}
                  onFocus={() => setActiveMarket(country.code)}
                  onBlur={() => setActiveMarket(null)}
                  className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center transition hover:border-[#E5C170]/70 hover:bg-white/12"
                >
                  <CountryFlag code={country.code} className="h-5 w-8 rounded-[4px]" />
                  <span className="mt-2 text-xs font-semibold text-white/95">
                    {country.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          5. EDITORIAL BOTTOM KPI STRIP (Matches Exact Bottom Bar of Design)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#E6DFD3] bg-[#EFEAE1] px-6 py-7 sm:px-10 md:flex-row md:items-center">
          <div className="grid grid-cols-3 gap-6 sm:gap-12">
            <div>
              <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                {settings.stat_experience}
              </p>
              <p className="mt-1 text-xs font-medium text-[#5F5A52]">
                {settings.stat_experience_label}
              </p>
            </div>
            <div className="border-l border-[#DDD5C7] pl-6 sm:pl-10">
              <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                {settings.stat_countries}
              </p>
              <p className="mt-1 text-xs font-medium text-[#5F5A52]">
                {settings.stat_countries_label}
              </p>
            </div>
            <div className="border-l border-[#DDD5C7] pl-6 sm:pl-10">
              <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                {settings.stat_clients}
              </p>
              <p className="mt-1 text-xs font-medium text-[#5F5A52]">
                {settings.stat_clients_label}
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#141413] transition hover:text-[#8C7240] md:self-center"
          >
            About NN Group <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ================================================================
          6. CLIENT STORIES — Centered Editorial Peek Carousel
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
                CLIENT STORIES
              </p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#141413]">
                Trusted Across Borders.
              </h2>
              <p className="mt-2.5 hidden text-xs leading-relaxed text-[#6B655D] lg:block">
                Verified experiences from founders, families, and investors across our global divisions.
              </p>
            </div>

            {/* Desktop Prev/Next Arrows */}
            <div className="mt-6 hidden items-center gap-2.5 lg:flex">
              <button
                type="button"
                aria-label="Previous stories"
                onClick={goPrevTestimonial}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] transition hover:border-[#141413] hover:bg-[#141413] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next stories"
                onClick={goNextTestimonial}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] transition hover:border-[#141413] hover:bg-[#141413] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Single-Row Centered Carousel with Clearly Visible Left (Prev) & Right (Next) Peek */}
          <div
            onMouseEnter={() => setTestimonialPaused(true)}
            onMouseLeave={() => setTestimonialPaused(false)}
            onTouchStart={() => setTestimonialPaused(true)}
            onTouchEnd={() => setTestimonialPaused(false)}
            className="relative -mx-4 overflow-hidden select-none sm:mx-0 lg:col-span-9"
          >
            {/* Subtle edge fade only on larger screens so mobile side cards stay clearly visible */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-12 bg-gradient-to-r from-[#F7F4EE] to-transparent sm:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-12 bg-gradient-to-l from-[#F7F4EE] to-transparent sm:block" />

            <div className="relative flex items-stretch justify-center py-2">
              {/* Desktop Left Peek Card (Previous) */}
              {prevTestimonial && (
                <button
                  type="button"
                  aria-label="Show previous client story"
                  onClick={() =>
                    setTestimonialPage((p) =>
                      p === 0 ? Math.max(testimonialCount - 1, 0) : p - 1
                    )
                  }
                  className="hidden shrink-0 -mr-6 w-[44%] scale-[0.9] cursor-pointer flex-col justify-between rounded-[24px] border border-[#E2DACB] bg-[#FCFBF8] p-5 text-left opacity-70 transition duration-300 hover:opacity-90 sm:flex lg:w-[40%]"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#C89B3C]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#4A4640]">
                      {prevTestimonial.quote}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#EFEAE1] pt-3">
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#EFEAE1]">
                      <Image
                        src={prevTestimonial.avatar}
                        alt={prevTestimonial.name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#141413]">
                        {prevTestimonial.name}
                      </p>
                      <p className="truncate text-[11px] text-[#6B655D]">
                        {prevTestimonial.location}
                      </p>
                    </div>
                  </div>
                </button>
              )}

              {/* Mobile Left Peek Card (Clearly visible ~9% sliver) */}
              {prevTestimonial && (
                <button
                  type="button"
                  aria-label="Show previous client story"
                  onClick={() =>
                    setTestimonialPage((p) =>
                      p === 0 ? Math.max(testimonialCount - 1, 0) : p - 1
                    )
                  }
                  className="flex shrink-0 -ml-[58%] mr-2.5 w-[66%] scale-[0.92] flex-col justify-between rounded-[22px] border border-[#E2DACB] bg-[#FCFBF8] p-5 text-left opacity-70 shadow-xs transition sm:hidden"
                >
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#4A4640]">
                    {prevTestimonial.quote}
                  </p>
                  <p className="mt-4 text-xs font-bold text-[#141413]">
                    {prevTestimonial.name}
                  </p>
                </button>
              )}

              {/* Center Active Main Card (Interactive Touch & Pointer Drag Swipe) */}
              {activeTestimonial && (
                <motion.div
                  key={activeTestimonial.id}
                  drag={testimonialCount > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.28}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -45 || info.velocity.x < -300) {
                      goNextTestimonial();
                    } else if (info.offset.x > 45 || info.velocity.x > 300) {
                      goPrevTestimonial();
                    }
                  }}
                  initial={{
                    opacity: 0.65,
                    x: testimonialDir > 0 ? 36 : -36,
                    scale: 0.96,
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.38, ease: smoothEase }}
                  className="relative z-10 flex w-[82%] shrink-0 cursor-grab touch-pan-y flex-col justify-between rounded-[24px] border border-[#E2DACB] bg-white p-5 shadow-[0_18px_45px_-22px_rgba(20,20,19,0.22)] active:cursor-grabbing sm:w-[60%] sm:p-7 lg:w-[58%]"
                >
                  <div>
                    {/* Clean Top Row: 5 Gold Stars + Division Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#C89B3C]">
                        {Array.from({ length: activeTestimonial.rating || 5 }).map(
                          (_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          )
                        )}
                      </div>
                      {activeTestimonial.sector && (
                        <span className="rounded-full border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#78684B]">
                          {activeTestimonial.sector}
                        </span>
                      )}
                    </div>

                    {/* Clean Editorial Quote (No duplicate quotes) */}
                    <p className="mt-4 text-[15px] font-medium leading-[1.65] text-[#1C1B19] sm:text-base">
                      {activeTestimonial.quote}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#F2ECE3] pt-4">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#EFEAE1] ring-2 ring-[#E5C170]/35">
                      <Image
                        src={activeTestimonial.avatar}
                        alt={activeTestimonial.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-[#141413]">
                        {activeTestimonial.name}
                      </p>
                      <p className="truncate text-xs text-[#6B655D]">
                        {activeTestimonial.role} · {activeTestimonial.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Mobile Right Peek Card (Clearly visible ~9% sliver) */}
              {nextTestimonial && (
                <button
                  type="button"
                  aria-label="Show next client story"
                  onClick={() => setTestimonialPage((p) => p + 1)}
                  className="flex shrink-0 ml-2.5 -mr-[58%] w-[66%] scale-[0.92] flex-col justify-between rounded-[22px] border border-[#E2DACB] bg-[#FCFBF8] p-5 text-left opacity-70 shadow-xs transition sm:hidden"
                >
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#4A4640]">
                    {nextTestimonial.quote}
                  </p>
                  <p className="mt-4 text-xs font-bold text-[#141413]">
                    {nextTestimonial.name}
                  </p>
                </button>
              )}

              {/* Desktop Right Peek Card (Next) */}
              {nextTestimonial && (
                <button
                  type="button"
                  aria-label="Show next client story"
                  onClick={() => setTestimonialPage((p) => p + 1)}
                  className="hidden shrink-0 -ml-6 w-[44%] scale-[0.9] cursor-pointer flex-col justify-between rounded-[24px] border border-[#E2DACB] bg-[#FCFBF8] p-5 text-left opacity-70 transition duration-300 hover:opacity-90 sm:flex lg:w-[40%]"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#C89B3C]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#4A4640]">
                      {nextTestimonial.quote}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#EFEAE1] pt-3">
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#EFEAE1]">
                      <Image
                        src={nextTestimonial.avatar}
                        alt={nextTestimonial.name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#141413]">
                        {nextTestimonial.name}
                      </p>
                      <p className="truncate text-[11px] text-[#6B655D]">
                        {nextTestimonial.location}
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* Unified Centered Bottom Controls (Mobile: Arrows + Dots, Desktop: Dots) */}
            {testimonialCount > 1 && (
              <div className="mt-5 flex items-center justify-center gap-4 px-4">
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={goPrevTestimonial}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] shadow-2xs transition active:scale-95 lg:hidden"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`View story ${idx + 1}`}
                      onClick={() => setTestimonialPage(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeTestimonialIdx
                          ? "w-6 bg-[#141413]"
                          : "w-1.5 bg-[#D4CCC0] hover:bg-[#A89E8E]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next story"
                  onClick={goNextTestimonial}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] shadow-2xs transition active:scale-95 lg:hidden"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer settings={settings} />

      {/* Watch Our Story Modal */}
      {storyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E6DFD3] bg-[#FAF8F4] text-[#141413] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6DFD3] px-6 py-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#8C7240] uppercase">
                  NN Group Story
                </p>
                <h3 className="text-base font-bold">
                  Building Connections Beyond Borders
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                className="rounded-full bg-[#EFEAE1] p-2 text-[#141413] hover:bg-[#E4DDD1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="rounded-2xl bg-[#EFEAE1] p-8 text-center">
                <p className="text-xs font-bold tracking-[0.2em] text-[#8C7240] uppercase">
                  NOOR ALA NOOR GLOBAL TRADING &amp; TOURISM
                </p>
                <h4 className="mt-3 text-2xl font-extrabold text-[#141413]">
                  Four Business Divisions. One Unified Vision.
                </h4>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5F5A52]">
                  Operating across Malaysia, India, Saudi Arabia, UAE, Qatar, and Bahrain, NN
                  Group delivers purposeful excellence across travel &amp; hospitality, real
                  estate, commerce, and business solutions.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/about"
                    onClick={() => setStoryModalOpen(false)}
                    className="btn-obsidian rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    About NN Group
                  </Link>
                  <Link
                    href="/services"
                    onClick={() => setStoryModalOpen(false)}
                    className="rounded-full border border-[#D4CCC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#F7F4EE]"
                  >
                    Explore Divisions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
