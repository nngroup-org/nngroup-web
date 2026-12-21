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

      <section className="bg-[#05261D] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#E5C170] uppercase">
              <span className="h-[1.5px] w-7 bg-[#E5C170]" />
              <span>OUR 4 OPERATING SECTORS</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Comprehensive Solutions for a Global Business World.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Select any of our four specialized divisions below to explore dedicated packages,
              interactive tools, live product catalogs, and advisory desks.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {sectors.map((sector, idx) => (
          <div
            key={sector.id}
            className="overflow-hidden rounded-[28px] border border-[#E6E0D3] bg-white shadow-sm transition hover:shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`relative min-h-[260px] lg:col-span-5 ${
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
                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#062C22] text-[#E5C170] shadow-lg">
                  <SectorIcon icon={sector.icon} className="h-6 w-6" />
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                    Sector 0{idx + 1} · {sector.eyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#0F231D] sm:text-3xl">
                    {sector.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#556B63] sm:text-base">
                    {sector.hero_description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {sector.highlights.slice(0, 4).map((h) => (
                      <div key={h} className="flex items-start gap-2 text-xs font-medium text-[#2C413A]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F523F]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F0ECE2] pt-6">
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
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
