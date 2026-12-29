import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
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
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      {/* Warm Editorial Hero */}
      <section className="border-b border-[#E6DFD3] bg-[#EFEAE1] pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              <span>OUR {sectors.length} BUSINESS DIVISIONS</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              Diversified Divisions.
              <br />
              One Unified Vision.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              Each NN Group division operates with its own dedicated specialists, regional
              partnerships, and tailored digital experience. Select any division below to
              enter its dedicated portal.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Alternating Division Showcase */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {sectors.map((sector, idx) => {
          const isTea = sector.slug === "madinah-tea-service";
          return (
            <div
              key={sector.id}
              className={`overflow-hidden rounded-[28px] border shadow-xs transition duration-300 hover:shadow-xl ${
                isTea
                  ? "border-[#E5C170]/30 bg-[#221711] text-white"
                  : "border-[#E6DFD3] bg-white text-[#141413]"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`relative min-h-[250px] sm:min-h-[300px] lg:col-span-5 ${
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
                  <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#141413] shadow-md backdrop-blur-sm">
                    <SectorIcon icon={sector.icon} className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <p
                      className={`text-[11px] font-bold tracking-[0.2em] uppercase ${
                        isTea ? "text-[#F0D28C]" : "text-[#8C7240]"
                      }`}
                    >
                      Division 0{idx + 1} · {sector.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {sector.title}
                    </h2>
                    <p
                      className={`mt-3 text-sm leading-relaxed sm:text-base ${
                        isTea ? "text-white/75" : "text-[#5F5A52]"
                      }`}
                    >
                      {sector.hero_description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {sector.highlights.slice(0, 4).map((h) => (
                        <div
                          key={h}
                          className={`flex items-start gap-2 text-xs font-medium ${
                            isTea ? "text-white/85" : "text-[#3D3A35]"
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isTea ? "text-[#F0D28C]" : "text-[#8C7240]"
                            }`}
                          />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${
                      isTea ? "border-white/10" : "border-[#EFEAE1]"
                    }`}
                  >
                    <Link
                      href={`/sectors/${sector.slug}`}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold ${
                        isTea ? "btn-gold" : "btn-obsidian"
                      }`}
                    >
                      Enter {sector.short_title} <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        isTea ? "text-white/60" : "text-[#787268]"
                      }`}
                    >
                      Dedicated Division Experience <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
