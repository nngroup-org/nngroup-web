"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
import type { CMSStorePayload } from "@/types/cms";

export function HomePageClient({ initialData }: { initialData: CMSStorePayload }) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;
  const { settings, sectors, countries, testimonials } = cms;

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [activeMarket, setActiveMarket] = useState<string | null>(null);

  const visibleTestimonials = (() => {
    if (testimonials.length <= 3) return testimonials;
    const start = testimonialPage % testimonials.length;
    return [
      testimonials[start],
      testimonials[(start + 1) % testimonials.length],
      testimonials[(start + 2) % testimonials.length],
    ];
  })();

  // Highlight keyword inside about_title matching design ("succeed" in emerald)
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
          HERO SECTION (Exact Deep Emerald + Curved Dubai Skyline Aesthetic)
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#05261D] pb-24 pt-10 text-white sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16">
        {/* Background Skyline Image on Right with Curved Organic Emerald Mask */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-full w-full lg:w-[62%]">
            <Image
              src={settings.hero_image}
              alt="Dubai skyline global business hub"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover object-center opacity-45 lg:opacity-95"
            />
            {/* Organic emerald gradient vignette matching screenshot */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#05261D] via-[#05261D]/45 to-[#05261D]/30 lg:bg-gradient-to-r lg:from-[#05261D] lg:via-[#05261D]/55 lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05261D] to-transparent" />
          </div>
          {/* Soft decorative emerald curve accent */}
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
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#E5C170] uppercase">
                <span className="h-[1.5px] w-7 bg-[#E5C170]" />
                <span>{settings.hero_eyebrow}</span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                {settings.hero_title}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-[17px]">
                {settings.hero_subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/services"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg"
                >
                  {settings.hero_primary_cta} <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E5C170]/70 text-[#E5C170]">
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  {settings.hero_secondary_cta}
                </button>
              </div>
            </div>

            {/* Right Laurel Badge (matching bottom-right of hero image) */}
            <div className="flex justify-start lg:col-span-5 lg:justify-end">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#E5C170]/35 bg-[#05261D]/80 px-5 py-3.5 backdrop-blur-md shadow-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5C170]/15 text-[#E5C170]">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold leading-none text-[#F0D28C]">
                    {settings.hero_badge_value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/85">
                    {settings.hero_badge_label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          FLOATING 4-SECTOR QUICK PORTAL CARDS (Overlapping Hero Bottom)
      ================================================================ */}
      <section className="relative z-20 mx-auto -mt-14 max-w-7xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => (
            <Link
              key={sector.id}
              href={`/sectors/${sector.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E6E0D3] bg-[#FAF9F6] px-5 py-4 shadow-[0_14px_34px_-14px_rgba(6,44,34,0.2)] transition duration-200 hover:-translate-y-1 hover:border-[#0A3D2F]/40 hover:bg-white"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#062C22]/5 text-[#062C22] transition group-hover:bg-[#062C22] group-hover:text-[#E5C170]">
                  <SectorIcon icon={sector.icon} className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold leading-snug text-[#0F231D] group-hover:text-[#062C22]">
                  {sector.short_title}
                </span>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2E7CA] text-[#062C22] transition group-hover:bg-[#E5C170]">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================
          ABOUT NN GROUP + EMERALD STATS CARD
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Headline */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
              <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
              <span>{settings.about_eyebrow}</span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.18] tracking-tight text-[#0F231D] sm:text-[34px]">
              {renderAboutTitle()}
            </h2>
          </div>

          {/* Middle Description + More About Us */}
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#4C615A] sm:text-[15px]">
              {settings.about_description}
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-3 text-sm font-bold text-[#0F231D] transition hover:text-[#0F523F]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F231D]/25 bg-white transition group-hover:border-[#062C22] group-hover:bg-[#062C22] group-hover:text-[#E5C170]">
                <ArrowRight className="h-4 w-4" />
              </span>
              <span>More About Us</span>
            </Link>
          </div>

          {/* Right Emerald Stats Card (Horizontal 3-col on mobile, stacked luxury box on desktop) */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-3 gap-3 rounded-[24px] bg-gradient-to-br from-[#0A3E30] to-[#05241C] p-5 text-white shadow-xl lg:grid-cols-1 lg:gap-5 lg:p-7">
              <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-4 lg:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170]">
                  <Users className="h-5 w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-xl font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_clients}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/75 sm:text-xs">
                    {settings.stat_clients_label}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-4 lg:border-t lg:border-white/10 lg:pt-4 lg:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170]">
                  <Globe2 className="h-5 w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-xl font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_countries}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/75 sm:text-xs">
                    {settings.stat_countries_label}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-4 lg:border-t lg:border-white/10 lg:pt-4 lg:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C170]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="mt-2 lg:mt-0">
                  <p className="text-xl font-extrabold leading-none sm:text-2xl lg:text-3xl">
                    {settings.stat_experience}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/75 sm:text-xs">
                    {settings.stat_experience_label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          OUR CORE SERVICES (4 Dedicated Sector Landing Cards)
      ================================================================ */}
      <section className="border-t border-[#E6E0D3]/80 bg-[#FAF9F6] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
                <span>OUR CORE SERVICES</span>
              </div>
              <h2 className="mt-2.5 max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-[#0F231D] sm:text-4xl">
                Comprehensive Solutions for a Global Business World.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#062C22] hover:text-[#0F523F]"
            >
              View All 4 Sectors <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <Link
                key={sector.id}
                href={`/sectors/${sector.slug}`}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6E0D3] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#062C22] text-[#E5C170] shadow-lg">
                    <SectorIcon icon={sector.icon} className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-[#0F231D] group-hover:text-[#0F523F]">
                    {sector.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#556B63]">
                    {sector.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#062C22]">
                    <span>Explore Sector</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          OUR GLOBAL NETWORK + ACROSS KEY MARKETS
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#05241C] via-[#08382B] to-[#0B4636] p-7 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Hybrid Interactive High-Res Dotted World Map & Gold Arcs */}
            <div className="relative lg:col-span-7">
              <GlobalNetworkMap activeCode={activeMarket} />
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                <span className="h-[1.5px] w-6 bg-[#E5C170]" />
                <span>{settings.network_eyebrow}</span>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                {settings.network_title}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                {settings.network_description}
              </p>

              <div className="mt-6">
                <Link
                  href="/countries"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  View Our Countries <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Across Key Markets Strip (Matching Mobile & Desktop Country Flags) */}
          <div className="mt-8 border-t border-white/10 pt-7">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
              Across Key Markets
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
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
                  <CountryFlag code={country.code} className="h-6 w-9 rounded-[5px]" />
                  <span className="mt-2.5 text-xs font-semibold text-white">
                    {country.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CLIENT STORIES / TESTIMONIALS
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Header + Arrows */}
          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
                <span>CLIENT STORIES</span>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0F231D]">
                Trusted by Businesses Worldwide.
              </h2>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous stories"
                onClick={() =>
                  setTestimonialPage((p) =>
                    p === 0 ? Math.max(testimonials.length - 1, 0) : p - 1
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7CA] bg-white text-[#0F231D] transition hover:border-[#062C22] hover:bg-[#062C22] hover:text-[#E5C170]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next stories"
                onClick={() => setTestimonialPage((p) => p + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7CA] bg-white text-[#0F231D] transition hover:border-[#062C22] hover:bg-[#062C22] hover:text-[#E5C170]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right 3 Testimonial Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-9">
            {visibleTestimonials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6E0D3] bg-white p-6 shadow-sm"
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
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaBanner settings={settings} />

      <Footer settings={settings} />

      {/* Watch Our Story Modal */}
      {storyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5C170]/30 bg-[#062C22] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                  NN Group Film
                </p>
                <h3 className="text-base font-bold">
                  10+ Years Building Cross-Border Success Across GCC &amp; Asia
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="relative overflow-hidden rounded-2xl bg-[#041E17] p-8 text-center">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E5C170] uppercase">
                  NOOR ALA NOOR GLOBAL TRADING &amp; TOURISM
                </p>
                <h4 className="mt-3 text-2xl font-extrabold">
                  4 Integrated Sectors. 6+ Strategic Markets. One Trusted Partner.
                </h4>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/75">
                  Founded with a vision to simplify global entrepreneurship, travel mobility,
                  digital commerce, and international trade, NN Group has empowered over 5,000
                  founders, families, and enterprises across the UAE, Saudi Arabia, Qatar,
                  Bahrain, India, and Malaysia.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/about"
                    onClick={() => setStoryModalOpen(false)}
                    className="btn-gold rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    Read Full Company Story
                  </Link>
                  <Link
                    href="/services"
                    onClick={() => setStoryModalOpen(false)}
                    className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Explore All 4 Sectors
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
