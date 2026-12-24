import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { SectorIcon } from "@/components/sector-icon";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const cms = await getCMSData();
  const { settings, sectors } = cms;

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={settings.phone} />

      <section className="bg-[#05261D] py-10 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-7" />
              <span>OUR {sectors.length} OPERATING SECTORS</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:mt-4 sm:text-5xl">
              Comprehensive Solutions for a Global Business World.
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/80 sm:mt-4 sm:text-base">
              Select any of our six specialized divisions below to explore dedicated packages,
              Makkah tea &amp; pilgrim hospitality, construction &amp; interior portfolios, live
              product catalogs, and advisory desks.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:space-y-10 sm:px-6 sm:py-14 lg:px-8">
        {sectors.map((sector, idx) => (
          <div
            key={sector.id}
            className={`nn-card-hover overflow-hidden rounded-[22px] border bg-white shadow-sm sm:rounded-[28px] ${
              sector.slug === "makkah-hospitality"
                ? "border-[#E5C170]/75 ring-1 ring-[#E5C170]/30"
                : "border-[#E6E0D3]"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`relative min-h-[210px] sm:min-h-[260px] lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#062C22] text-[#E5C170] shadow-lg sm:left-5 sm:top-5 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <SectorIcon icon={sector.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#B89242] uppercase sm:text-[11px] sm:tracking-[0.2em]">
                    Sector 0{idx + 1} · {sector.eyebrow}
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold text-[#0F231D] sm:text-3xl">
                    {sector.title}
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#556B63] sm:mt-3 sm:text-base">
                    {sector.hero_description}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-5 sm:grid-cols-2">
                    {sector.highlights.slice(0, 4).map((h) => (
                      <div key={h} className="flex items-start gap-2 text-xs font-medium text-[#2C413A]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F523F]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-start gap-3 border-t border-[#F0ECE2] pt-5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6">
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold sm:w-auto"
                  >
                    Open {sector.short_title} Page <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="text-xs font-semibold text-[#556B63]">
                    {sector.offerings.length} Packages · Dedicated Landing Experience
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
