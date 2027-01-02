import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const cms = await getCMSData();
  const { settings, sectors } = cms;

  const milestones = [
    {
      year: "2016",
      title: "Foundation in Kerala & GCC Trade",
      desc: "Established Noor Ala Noor with a focus on cross-border trading and outbound travel support between India and the UAE.",
    },
    {
      year: "2019",
      title: "Corporate Formation & PRO Desk",
      desc: "Launched our dedicated Dubai & GCC business setup advisory, guiding founders through Mainland and Freezone licensing.",
    },
    {
      year: "2022",
      title: "Six-Country Regional Footprint",
      desc: "Expanded partner operations across Saudi Arabia, Qatar, Bahrain, and Malaysia to support multi-market clients.",
    },
    {
      year: "2026",
      title: "Diversified Conglomerate & Food Initiative",
      desc: "Surpassed 10K+ clients served across 6 core operating divisions — uniting commerce, travel, real estate, corporate services, and Food for Makkah & Madinah.",
    },
  ];

  const principles = [
    {
      num: "01",
      title: "Regulatory Integrity",
      desc: "Transparent governance, compliant filings, and clear accountability in every jurisdiction we serve.",
    },
    {
      num: "02",
      title: "Single Point of Partnership",
      desc: "One trusted group coordinating business setup, travel, real estate, commerce, and hospitality seamlessly.",
    },
    {
      num: "03",
      title: "Deep Regional Mastery",
      desc: "On-ground operational teams across Kuala Lumpur, Dubai, Madinah, Doha, Manama, and Kerala.",
    },
  ];

  const heroPhoto =
    settings.hero_slides?.[3]?.src ||
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85";

  const skylinePhoto =
    settings.hero_slides?.[1]?.src ||
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85";

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      {/* ================================================================
          1. EDITORIAL SPLIT HERO + CRISP ARCHITECTURAL PHOTO FRAME
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 pt-28 pb-10 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              <span>ABOUT NN GROUP</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>

            <h1 className="mt-4 text-[2.45rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#141413] sm:text-5xl lg:text-[54px]">
              Built on Trust.
              <br />
              Engineered for Global Growth.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-[1.75] text-[#524E47] sm:text-[15.5px]">
              {settings.about_description}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#1D1C1A] shadow-[0_24px_55px_-28px_rgba(20,20,19,0.35)] sm:rounded-[28px]">
              <Image
                src={heroPhoto}
                alt="NN Group regional headquarters skyline"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pb-4 pt-12">
                <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#F0D28C] uppercase">
                  Head Office · Kuala Lumpur &amp; GCC
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3-Metric Hairline Strip (No Boxes) */}
        <div className="mt-10 grid grid-cols-3 gap-4 border-y border-[#DFD8CA] py-6 sm:mt-14 sm:gap-8 sm:py-8">
          <div>
            <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
              {settings.hero_badge_value || "10+"}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#6B655D] sm:text-xs">
              Years Operating
            </p>
          </div>
          <div className="border-x border-[#DFD8CA] px-3 sm:px-8">
            <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
              {settings.stat_countries || "6+"}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#6B655D] sm:text-xs">
              Active Countries
            </p>
          </div>
          <div className="pl-1 sm:pl-4">
            <p className="text-2xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
              {settings.stat_clients || "10K+"}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#6B655D] sm:text-xs">
              Clients Served
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. PURPOSE, MISSION & VISION — MAGAZINE EDITORIAL SPREAD (NO CARDS)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Pull-Statement */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#8C7240] uppercase">
              PURPOSE &amp; DIRECTION
            </p>
            <h2 className="mt-3 text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#141413] sm:text-3xl lg:text-[34px]">
              Connecting commerce, hospitality, and human purpose across borders.
            </h2>
          </div>

          {/* Right Hairline-Divided Mission, Vision & 3 Principles */}
          <div className="space-y-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 border-b border-[#DFD8CA] pb-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#787268] uppercase">
                  Our Mission
                </p>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#45423C]">
                  To remove regulatory, logistical, and operational friction for
                  entrepreneurs, travelers, and investors — delivering transparent,
                  purposeful execution across every division we operate in.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#787268] uppercase">
                  Our Vision
                </p>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#45423C]">
                  To be the most trusted diversified business group bridging Malaysia,
                  the GCC, and India — recognized for executive integrity, heartfelt
                  hospitality, and lasting social impact.
                </p>
              </div>
            </div>

            {/* 3 Numbered Governance Principles (Clean Hairlines) */}
            <div className="divide-y divide-[#DFD8CA]">
              {principles.map((p) => (
                <div
                  key={p.num}
                  className="grid grid-cols-12 gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <span className="col-span-2 text-xs font-extrabold tracking-widest text-[#8C7240] sm:col-span-1">
                    {p.num}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-sm font-extrabold text-[#141413]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5F5A52] sm:text-sm">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. DARK OBSIDIAN STEWARDSHIP BAND (High-Contrast Editorial Break)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-[#131312] text-white shadow-2xl sm:rounded-[32px]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[400px]">
              <Image
                src={skylinePhoto}
                alt="NN Group regional operations across GCC and Asia"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131312] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#131312]/90" />
            </div>

            <div className="p-6 sm:p-10 lg:col-span-7 lg:p-14">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#E5C170] uppercase">
                LONG-TERM STEWARDSHIP
              </p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                One Group. Six Markets. Built for Generations.
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-white/75 sm:text-[15px]">
                Headquartered in Kuala Lumpur with active operational desks across the
                UAE, Saudi Arabia, Qatar, Bahrain, and India, Noor Ala Noor combines
                disciplined commercial execution with community-first initiatives like{" "}
                <Link
                  href="/food"
                  className="font-semibold text-[#F0D28C] underline decoration-[#F0D28C]/40 underline-offset-4 hover:text-white"
                >
                  Food for Makkah &amp; Madinah
                </Link>
                .
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "Malaysia (HQ)",
                  "United Arab Emirates",
                  "Saudi Arabia",
                  "Qatar",
                  "Bahrain",
                  "India",
                ].map((market) => (
                  <span
                    key={market}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/85"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. ARCHITECTURAL TIMELINE (Oversized Years + Hairlines, No Cards)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              OUR JOURNEY
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413]">
              A Decade of Cross-Border Growth
            </h2>
          </div>
          <p className="text-xs font-semibold text-[#787268]">2016 — 2026</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#DFD8CA] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <div key={m.year} className="flex flex-col">
              <span className="text-3xl font-light tracking-tight text-[#8C7240] sm:text-4xl">
                {m.year}
              </span>
              <span className="mt-3 h-[1px] w-10 bg-[#141413]/20" />
              <h3 className="mt-4 text-base font-extrabold text-[#141413]">
                {m.title}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-[#5F5A52] sm:text-sm">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          5. NUMBERED DIVISION DIRECTORY (01 — 06, Zero Checkmark Boxes)
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD8CA] pb-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              OPERATING DIVISIONS
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
              The NN Group Ecosystem
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141413] transition hover:text-[#8C7240]"
          >
            All Divisions <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#DFD8CA]">
          {sectors.map((s, idx) => {
            const href =
              s.slug === "madinah-tea-service" ? "/food" : `/sectors/${s.slug}`;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={s.id}
                href={href}
                className="group grid grid-cols-12 items-center gap-3 py-5 transition hover:bg-[#EFEAE1]/55 sm:px-3 sm:py-6"
              >
                <span className="col-span-2 text-xs font-extrabold tracking-widest text-[#8C7240] sm:col-span-1">
                  {num}
                </span>
                <div className="col-span-8 sm:col-span-5">
                  <h3 className="text-base font-extrabold text-[#141413] transition group-hover:text-[#8C7240] sm:text-lg">
                    {s.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6B655D] sm:hidden">
                    {s.tagline}
                  </p>
                </div>
                <p className="hidden text-sm text-[#5F5A52] sm:col-span-5 sm:block">
                  {s.tagline}
                </p>
                <div className="col-span-2 flex justify-end sm:col-span-1">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD4C6] bg-white text-[#141413] transition group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
