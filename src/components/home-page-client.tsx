"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Globe2,
  Play,
  Users,
  X,
} from "lucide-react";
import { useCMSData } from "@/hooks/use-cms";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { SectorIcon } from "@/components/sector-icon";
import { PreIntro } from "@/components/pre-intro";
import { CountryFlag } from "@/components/country-flag";
import { GlobalNetworkMap } from "@/components/global-network-map";
import {
  EDITORIAL_EASE,
  MotionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import type { CMSStorePayload } from "@/types/cms";

export function HomePageClient({ initialData }: { initialData: CMSStorePayload }) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;
  const { settings, sectors, countries, testimonials } = cms;

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [activeMarket, setActiveMarket] = useState<string | null>(null);

  const safeIndex =
    testimonials.length > 0
      ? ((testimonialPage % testimonials.length) + testimonials.length) % testimonials.length
      : 0;

  const activeMobileTestimonial = testimonials[safeIndex];

  const visibleTestimonials = (() => {
    if (testimonials.length <= 3) return testimonials;
    return [
      testimonials[safeIndex],
      testimonials[(safeIndex + 1) % testimonials.length],
      testimonials[(safeIndex + 2) % testimonials.length],
    ];
  })();

  const renderAboutTitle = () => {
    const word = settings.about_highlight_word || "succeed";
    const parts = settings.about_title.split(new RegExp(`(${word})`, "i"));
    return parts.map((part, idx) =>
      part.toLowerCase() === word.toLowerCase() ? (
        <span key={idx} className="text-[#0F523F]">
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <PreIntro />
      <Navbar phone={settings.phone} />

      {/* ================================================================
          HERO SECTION (Deep Emerald + Curved Dubai Skyline Aesthetic)
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#05261D] pb-18 pt-8 text-white sm:pb-28 sm:pt-14 lg:pb-36 lg:pt-16">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            initial={{ scale: 1.05, opacity: 0.88 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.3, ease: EDITORIAL_EASE }}
            className="absolute right-0 top-0 h-full w-full lg:w-[62%]"
          >
            <Image
              src={settings.hero_image}
              alt="Dubai skyline global business hub"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover object-center opacity-40 lg:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05261D] via-[#05261D]/55 to-[#05261D]/35 lg:bg-gradient-to-r lg:from-[#05261D] lg:via-[#05261D]/55 lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05261D] to-transparent sm:h-28" />
          </motion.div>

          <svg
            viewBox="0 0 1440 420"
            className="absolute -left-24 top-0 hidden h-full w-[58%] opacity-70 lg:block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,0 L860,0 C740,140 780,290 610,420 L0,420 Z"
              fill="url(#heroEmeraldWave)"
            />
            <defs>
              <linearGradient id="heroEmeraldWave" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#041F17" />
                <stop offset="65%" stopColor="#073427" />
                <stop offset="100%" stopColor="#0B4736" stopOpacity="0.65" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
                className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:gap-2.5 sm:text-[11px] sm:tracking-[0.22em]"
              >
                <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-7" />
                <span>{settings.hero_eyebrow}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
                className="mt-3 text-[31px] font-extrabold leading-[1.1] tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-[56px]"
              >
                {settings.hero_title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
                className="mt-3.5 max-w-xl text-[13.5px] leading-relaxed text-white/80 sm:mt-5 sm:text-base lg:text-[17px]"
              >
                {settings.hero_subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
                className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5"
              >
                <Link
                  href="/services"
                  className="btn-gold inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-3 text-[13px] font-bold shadow-lg sm:flex-none sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  {settings.hero_primary_cta} <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/8 px-4 py-3 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:border-[#E5C170]/50 hover:bg-white/15 sm:flex-none sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E5C170]/70 text-[#E5C170] sm:h-6 sm:w-6">
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" />
                  </span>
                  {settings.hero_secondary_cta}
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
              className="flex justify-start lg:col-span-5 lg:justify-end"
            >
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#E5C170]/35 bg-[#05261D]/85 px-4 py-2.5 backdrop-blur-md shadow-xl sm:gap-3.5 sm:px-5 sm:py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5C170]/15 text-[#E5C170] sm:h-11 sm:w-11">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <p className="text-xl font-extrabold leading-none text-[#F0D28C] sm:text-2xl">
                    {settings.hero_badge_value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/85 sm:mt-1 sm:text-xs">
                    {settings.hero_badge_label}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          FLOATING 6-SECTOR QUICK PORTAL CARDS
          (Neat 2x3 Bento Grid on Mobile, Sleek 3x2 Horizontal Cards on Desktop)
      ================================================================ */}
      <section className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <StaggerContainer
          staggerDelay={0.05}
          className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-4"
        >
          {sectors.map((sector) => (
            <StaggerItem key={sector.id} y={14}>
              <Link
                href={`/sectors/${sector.slug}`}
                className="group flex h-full flex-col justify-between gap-2.5 rounded-2xl border border-[#E6E0D3] bg-[#FAF9F6] p-3.5 shadow-[0_14px_34px_-14px_rgba(6,44,34,0.2)] transition duration-200 active:scale-[0.98] hover:-translate-y-1 hover:border-[#0A3D2F]/40 hover:bg-white sm:flex-row sm:items-center sm:gap-3 sm:px-5 sm:py-4"
              >
                <div className="flex items-center justify-between gap-2 sm:min-w-0 sm:justify-start sm:gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#062C22]/5 text-[#062C22] transition group-hover:bg-[#062C22] group-hover:text-[#E5C170] sm:h-11 sm:w-11">
                    <SectorIcon icon={sector.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2E7CA] text-[#062C22] transition group-hover:bg-[#E5C170] sm:hidden">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="hidden text-sm font-bold leading-snug text-[#0F231D] group-hover:text-[#062C22] sm:block">
                    {sector.short_title}
                  </span>
                </div>
                <span className="text-[12.5px] font-bold leading-snug text-[#0F231D] group-hover:text-[#062C22] sm:hidden">
                  {sector.short_title}
                </span>
                <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2E7CA] text-[#062C22] transition group-hover:bg-[#E5C170] sm:flex">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ================================================================
          ABOUT NN GROUP + EMERALD STATS CARD
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          <MotionReveal className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#B89242] uppercase sm:text-[11px]">
              <span className="h-[1.5px] w-5 bg-[#D4AF61] sm:w-6" />
              <span>{settings.about_eyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-[26px] font-extrabold leading-[1.18] tracking-tight text-[#0F231D] sm:mt-3 sm:text-[34px]">
              {renderAboutTitle()}
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-4">
            <p className="text-[13.5px] leading-relaxed text-[#4C615A] sm:text-[15px]">
              {settings.about_description}
            </p>
            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-3 text-sm font-bold text-[#0F231D] transition hover:text-[#0F523F] sm:mt-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F231D]/25 bg-white transition group-hover:border-[#062C22] group-hover:bg-[#062C22] group-hover:text-[#E5C170]">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span>More About Us</span>
            </Link>
          </MotionReveal>

          <MotionReveal delay={0.18} className="lg:col-span-4">
            <div className="grid grid-cols-3 divide-x divide-white/10 rounded-[20px] bg-gradient-to-br from-[#0A3E30] to-[#05241C] px-2 py-4 text-white shadow-xl sm:rounded-[24px] sm:p-5 lg:grid-cols-1 lg:gap-5 lg:divide-x-0 lg:p-7">
              <div className="flex flex-col items-center px-1.5 text-center lg:flex-row lg:items-center lg:gap-4 lg:px-0 lg:text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170] sm:h-10 sm:w-10">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-lg font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_clients}
                  </p>
                  <p className="mt-1 text-[10.5px] font-medium leading-tight text-white/75 sm:text-xs">
                    {settings.stat_clients_label}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center px-1.5 text-center lg:flex-row lg:items-center lg:gap-4 lg:border-t lg:border-white/10 lg:px-0 lg:pt-4 lg:text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170] sm:h-10 sm:w-10">
                  <Globe2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-lg font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_countries}
                  </p>
                  <p className="mt-1 text-[10.5px] font-medium leading-tight text-white/75 sm:text-xs">
                    {settings.stat_countries_label}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center px-1.5 text-center lg:flex-row lg:items-center lg:gap-4 lg:border-t lg:border-white/10 lg:px-0 lg:pt-4 lg:text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170] sm:h-10 sm:w-10">
                  <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-lg font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_experience}
                  </p>
                  <p className="mt-1 text-[10.5px] font-medium leading-tight text-white/75 sm:text-xs">
                    {settings.stat_experience_label}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ================================================================
          OUR CORE SERVICES (6 Clean Editorial Sector Cards — 3x2 Desktop)
      ================================================================ */}
      <section className="border-t border-[#E6E0D3]/80 bg-[#FAF9F6] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#B89242] uppercase sm:text-[11px]">
                <span className="h-[1.5px] w-5 bg-[#D4AF61] sm:w-6" />
                <span>OUR CORE SERVICES</span>
              </div>
              <h2 className="mt-2 max-w-lg text-[26px] font-extrabold leading-tight tracking-tight text-[#0F231D] sm:mt-2.5 sm:text-4xl">
                Comprehensive Solutions for a Global Business World.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 self-start rounded-full border border-[#DDD7CA] bg-white px-4 py-2 text-xs font-bold text-[#062C22] transition hover:border-[#062C22] hover:text-[#0F523F] sm:self-auto sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0 sm:text-sm"
            >
              View All {sectors.length} Sectors{" "}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
            </Link>
          </MotionReveal>

          <StaggerContainer
            staggerDelay={0.06}
            className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            {sectors.map((sector) => {
              const isMadinah = sector.slug === "madinah-tea-service";
              return (
                <StaggerItem key={sector.id}>
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="nn-card-hover group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E6E0D3] bg-white shadow-sm active:scale-[0.99] sm:rounded-[22px]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-auto sm:h-56">
                      <Image
                        src={sector.image}
                        alt={sector.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#062C22] text-[#E5C170] shadow-lg transition-transform duration-300 group-hover:scale-105 sm:bottom-3.5 sm:left-3.5 sm:h-11 sm:w-11">
                        <SectorIcon icon={sector.icon} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                      </div>
                      {isMadinah && (
                        <span className="absolute right-3 top-3 rounded-full bg-[#05261D]/85 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#F0D28C] backdrop-blur-md sm:right-3.5 sm:top-3.5 sm:px-3 sm:text-[11px]">
                          Madinah Al-Munawwarah
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <h3 className="text-[16.5px] font-bold leading-snug text-[#0F231D] group-hover:text-[#0F523F] sm:text-lg">
                        {sector.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-[#556B63] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                        {sector.description}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-2 border-t border-[#F0ECE2] pt-3.5 text-[13.5px] font-bold text-[#062C22] sm:mt-5 sm:border-t-0 sm:pt-0 sm:text-sm">
                        <span>Explore Sector</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ================================================================
          OUR GLOBAL NETWORK + ACROSS KEY MARKETS
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#05241C] via-[#08382B] to-[#0B4636] p-5 text-white shadow-2xl sm:rounded-[28px] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="relative lg:col-span-7">
                <GlobalNetworkMap activeCode={activeMarket} />
              </div>

              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px]">
                  <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-6" />
                  <span>{settings.network_eyebrow}</span>
                </div>
                <h2 className="mt-2.5 text-[26px] font-extrabold leading-tight sm:mt-3 sm:text-4xl">
                  {settings.network_title}
                </h2>
                <p className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-white/80 sm:mt-3 sm:text-base">
                  {settings.network_description}
                </p>

                <div className="mt-5 sm:mt-6">
                  <Link
                    href="/countries"
                    className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold sm:w-auto"
                  >
                    View Our Countries <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-7">
              <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px]">
                Across Key Markets
              </p>
              <div className="mt-3.5 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-2.5 md:grid-cols-6">
                {countries.map((country) => (
                  <Link
                    key={country.id}
                    href={`/countries#${country.code.toLowerCase()}`}
                    onMouseEnter={() => setActiveMarket(country.code)}
                    onMouseLeave={() => setActiveMarket(null)}
                    onFocus={() => setActiveMarket(country.code)}
                    onBlur={() => setActiveMarket(null)}
                    className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2 py-2.5 text-center transition duration-200 active:scale-95 hover:-translate-y-0.5 hover:border-[#E5C170]/70 hover:bg-white/12 sm:rounded-2xl sm:px-3 sm:py-3"
                  >
                    <CountryFlag code={country.code} className="h-5 w-8 rounded-[4px] sm:h-6 sm:w-9 sm:rounded-[5px]" />
                    <span className="mt-2 text-[11px] font-semibold text-white sm:mt-2.5 sm:text-xs">
                      {country.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>

      {/* ================================================================
          CLIENT STORIES / TESTIMONIALS
          (Single-Card Carousel with Dots on Mobile, 3-Card Row on Desktop)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <MotionReveal className="flex flex-row items-end justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#B89242] uppercase sm:text-[11px]">
                <span className="h-[1.5px] w-5 bg-[#D4AF61] sm:w-6" />
                <span>CLIENT STORIES</span>
              </div>
              <h2 className="mt-2 text-[24px] font-extrabold leading-tight tracking-tight text-[#0F231D] sm:mt-3 sm:text-3xl">
                Trusted by Businesses &amp; Families Worldwide.
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:mt-6">
              <button
                type="button"
                aria-label="Previous stories"
                onClick={() =>
                  setTestimonialPage((p) =>
                    p === 0 ? Math.max(testimonials.length - 1, 0) : p - 1
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7CA] bg-white text-[#0F231D] transition active:scale-95 hover:border-[#062C22] hover:bg-[#062C22] hover:text-[#E5C170] sm:h-11 sm:w-11"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next stories"
                onClick={() => setTestimonialPage((p) => p + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7CA] bg-white text-[#0F231D] transition active:scale-95 hover:border-[#062C22] hover:bg-[#062C22] hover:text-[#E5C170] sm:h-11 sm:w-11"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </MotionReveal>

          <div className="lg:col-span-9">
            {/* Mobile Single-Card Carousel */}
            {activeMobileTestimonial && (
              <div className="md:hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMobileTestimonial.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="flex flex-col justify-between rounded-2xl border border-[#E6E0D3] bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-4xl leading-none text-[#E5C170]">“</span>
                        <span className="rounded-full bg-[#F4F2EC] px-2.5 py-1 text-[10px] font-bold text-[#062C22]">
                          {activeMobileTestimonial.sector}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#2C413A]">
                        &ldquo;{activeMobileTestimonial.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[#F0ECE2] pt-4">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#062C22]/10">
                        <Image
                          src={activeMobileTestimonial.avatar}
                          alt={activeMobileTestimonial.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0F231D]">
                          {activeMobileTestimonial.name}
                        </p>
                        <p className="text-xs text-[#556B63]">
                          {activeMobileTestimonial.role} — {activeMobileTestimonial.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile Carousel Dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`View testimonial ${idx + 1}`}
                      onClick={() => setTestimonialPage(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === safeIndex ? "w-6 bg-[#062C22]" : "w-1.5 bg-[#D4CEC2]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tablet & Desktop 3-Column Grid */}
            <div className="hidden md:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-3 gap-5"
                >
                  {visibleTestimonials.map((item) => (
                    <div
                      key={item.id}
                      className="nn-card-hover flex flex-col justify-between rounded-2xl border border-[#E6E0D3] bg-white p-6 shadow-sm"
                    >
                      <div>
                        <span className="font-serif text-4xl leading-none text-[#E5C170]">“</span>
                        <p className="mt-1 text-sm leading-relaxed text-[#2C413A]">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-3 border-t border-[#F0ECE2] pt-4">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#062C22]/10">
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#0F231D]">{item.name}</p>
                          <p className="text-xs text-[#556B63]">
                            {item.role} — {item.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />

      {/* Watch Our Story Modal */}
      <AnimatePresence>
        {storyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setStoryModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5C170]/30 bg-[#062C22] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                    NN Group Film
                  </p>
                  <h3 className="text-sm font-bold sm:text-base">
                    10+ Years Building Cross-Border Success Across GCC &amp; Asia
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  aria-label="Close modal"
                  className="shrink-0 rounded-full bg-white/10 p-2 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5 sm:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-[#041E17] p-6 text-center sm:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E5C170] uppercase sm:text-xs">
                    NOOR ALA NOOR GLOBAL TRADING &amp; TOURISM
                  </p>
                  <h4 className="mt-3 text-xl font-extrabold sm:text-2xl">
                    {sectors.length} Integrated Sectors. 6+ Strategic Markets. One Trusted Partner.
                  </h4>
                  <p className="mx-auto mt-3 max-w-lg text-[13.5px] leading-relaxed text-white/75 sm:text-sm">
                    Founded with a vision to simplify global entrepreneurship, travel mobility,
                    digital commerce, luxury real estate, Madinah Al-Munawwarah tea service, and
                    construction &amp; interior excellence, NN Group has empowered over 5,000
                    founders and families across GCC &amp; India.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row sm:gap-3">
                    <Link
                      href="/about"
                      onClick={() => setStoryModalOpen(false)}
                      className="btn-gold rounded-full px-5 py-3 text-xs font-bold sm:py-2.5"
                    >
                      Read Full Company Story
                    </Link>
                    <Link
                      href="/services"
                      onClick={() => setStoryModalOpen(false)}
                      className="rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 sm:py-2.5"
                    >
                      Explore All {sectors.length} Sectors
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
