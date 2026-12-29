import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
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
      title: "Foundation in Kerala & GCC Trade Beginnings",
      desc: "Established Noor Ala Noor with a focus on cross-border trading and outbound travel support between India and the UAE.",
    },
    {
      year: "2019",
      title: "Expansion into Corporate Formation & PRO Services",
      desc: "Launched our dedicated Dubai & GCC business setup desk, helping founders secure Mainland and Freezone trade licenses.",
    },
    {
      year: "2022",
      title: "6-Country Regional Footprint",
      desc: "Expanded partner desks across Saudi Arabia, Qatar, Bahrain, and Malaysia to support multi-market clients.",
    },
    {
      year: "2026",
      title: "6-Division Ecosystem & Tea for Madinah",
      desc: "Surpassed 10K+ customers served across 6 core operating divisions — uniting commerce, travel, real estate, business solutions, Madinah tea service, and design-build.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      {/* Full-Bleed Editorial Hero Behind Floating Pill Navbar */}
      <section className="relative overflow-hidden bg-[#F7F4EE] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-22">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-full w-full lg:w-[58%]">
            <Image
              src={settings.hero_image}
              alt="NN Group global headquarters"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center opacity-30 lg:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F7F4EE]/70 via-[#F7F4EE]/45 to-[#F7F4EE] lg:bg-gradient-to-r lg:from-[#F7F4EE] lg:via-[#F7F4EE]/55 lg:to-transparent" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#6B655D] uppercase">
              <span>ABOUT NN GROUP</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl lg:text-[54px]">
              Built on Trust.
              <br />
              Engineered for Global Growth.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              {settings.about_description}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[26px] border border-[#E6DFD3] bg-white p-8 shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4EFE7] text-[#141413]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-[#141413]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F5A52]">
              To remove regulatory, logistical, and operational friction for entrepreneurs,
              travelers, and investors — delivering transparent, purposeful execution across
              every division we operate in.
            </p>
          </div>
          <div className="rounded-[26px] bg-[#161514] p-8 text-white shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#F0D28C]">
              <Globe2 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              To be the most trusted diversified business group bridging Malaysia, the GCC,
              and India — known for executive integrity, heartfelt hospitality, and enduring
              impact.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "100% Regulatory Integrity",
              desc: "Transparent governance, compliant filings, and dedicated regional accountability.",
            },
            {
              icon: Users,
              title: "Single Point of Partnership",
              desc: "One trusted group coordinating travel, property, commerce, and corporate setup.",
            },
            {
              icon: Award,
              title: "10+ Years Regional Mastery",
              desc: "Deep operational roots across Dubai, Riyadh, Doha, Manama, Kerala, and Kuala Lumpur.",
            },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-[22px] border border-[#E6DFD3] bg-[#EFEAE1]/75 p-6"
              >
                <Icon className="h-5 w-5 text-[#8C7240]" />
                <h3 className="mt-3.5 text-base font-bold text-[#141413]">{val.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5F5A52]">{val.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
            <span>OUR JOURNEY</span>
            <span className="h-[1px] w-8 bg-[#C7BEB0]" />
          </div>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#141413]">
            A Decade of Cross-Border Growth
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-[22px] border border-[#E6DFD3] bg-white p-6"
              >
                <span className="inline-block rounded-full bg-[#161514] px-3.5 py-1 text-xs font-extrabold text-[#F0D28C]">
                  {m.year}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#141413]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F5A52]">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divisions Grid */}
        <div className="mt-16 rounded-[28px] border border-[#E6DFD3] bg-[#EFEAE1] p-7 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
                OUR ECOSYSTEM
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#141413]">
                Explore All {sectors.length} NN Group Divisions
              </h3>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141413] hover:text-[#8C7240]"
            >
              View All Divisions <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <Link
                key={s.id}
                href={`/sectors/${s.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#141413]/30 hover:shadow-md"
              >
                <div>
                  <CheckCircle2 className="h-5 w-5 text-[#8C7240]" />
                  <h4 className="mt-3 text-base font-bold text-[#141413]">{s.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F5A52]">{s.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                  Open Division <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
