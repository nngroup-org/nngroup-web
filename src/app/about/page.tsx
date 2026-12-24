import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CheckCircle2, Globe2, ShieldCheck, Target, Users } from "lucide-react";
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
      title: "6-Sector Ecosystem: Makkah Hospitality & Design-Build",
      desc: "Surpassed 5,000+ clients served across 6 core operating sectors — adding Makkah tea & pilgrim charity hospitality (NN Food Booking) and turnkey construction & interior design.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={settings.phone} />

      {/* Emerald Page Hero */}
      <section className="relative overflow-hidden bg-[#05261D] py-10 text-white sm:py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            src={settings.hero_image}
            alt="NN Group global headquarters"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#E5C170] uppercase">
              <span className="h-[1.5px] w-7 bg-[#E5C170]" />
              <span>ABOUT NN GROUP</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:mt-4 sm:text-5xl">
              Built on Trust. Engineered for Global Growth.
            </h1>
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              {settings.about_description}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#E6E0D3] bg-white p-5 shadow-sm sm:rounded-[24px] sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#062C22] text-[#E5C170]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-[#0F231D]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#556B63]">
              To remove regulatory, logistical, and operational friction for entrepreneurs,
              travelers, and trading enterprises — delivering transparent, fast-track execution
              across every sector we operate in.
            </p>
          </div>
          <div className="rounded-[20px] bg-gradient-to-br from-[#062C22] to-[#0B4535] p-5 text-white shadow-xl sm:rounded-[24px] sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5C170]/15 text-[#E5C170]">
              <Globe2 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              To be the most trusted multi-sector commercial partner bridging the GCC, India,
              and Southeast Asia — known for executive integrity, modern technology, and
              measurable client outcomes.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "100% Regulatory Integrity",
              desc: "Clear government fee structures, compliant filings, and zero hidden surprises.",
            },
            {
              icon: Users,
              title: "Single Point of Accountability",
              desc: "One relationship manager coordinating company setup, visas, e-commerce, and trade.",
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
                className="rounded-2xl border border-[#E6E0D3] bg-white p-6"
              >
                <Icon className="h-6 w-6 text-[#0F523F]" />
                <h3 className="mt-3 text-base font-bold text-[#0F231D]">{val.title}</h3>
                <p className="mt-1.5 text-sm text-[#556B63]">{val.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
            <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
            <span>OUR JOURNEY</span>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F231D]">
            A Decade of Cross-Border Expansion
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-[#E6E0D3] bg-white p-6"
              >
                <span className="inline-block rounded-full bg-[#062C22] px-3 py-1 text-xs font-extrabold text-[#E5C170]">
                  {m.year}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0F231D]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#556B63]">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sectors Quick Links */}
        <div className="mt-10 rounded-[22px] border border-[#E6E0D3] bg-[#FAF9F6] p-5 sm:mt-16 sm:rounded-[26px] sm:p-8">
          <h3 className="text-xl font-extrabold text-[#0F231D] sm:text-2xl">
            Our {sectors.length} Dedicated Operating Divisions
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {sectors.map((s) => (
              <Link
                key={s.id}
                href={`/sectors/${s.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6E0D3] bg-white p-4 transition active:scale-[0.99] hover:border-[#062C22] sm:p-5"
              >
                <div>
                  <CheckCircle2 className="h-5 w-5 text-[#0F523F]" />
                  <h4 className="mt-3 text-base font-bold text-[#0F231D]">{s.title}</h4>
                  <p className="mt-1.5 text-xs text-[#556B63]">{s.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#062C22]">
                  Visit Sector Page <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
