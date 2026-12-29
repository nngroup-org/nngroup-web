import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { CountryFlag } from "@/components/country-flag";
import { GlobalNetworkMap } from "@/components/global-network-map";

export const dynamic = "force-dynamic";

export default async function CountriesPage() {
  const cms = await getCMSData();
  const { settings, countries } = cms;

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      {/* Warm Editorial Header + Live Map Showcase */}
      <section className="border-b border-[#E6DFD3] bg-[#EFEAE1] pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              <span>OUR PRESENCE</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              A Growing International Network Across 6+ Markets.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              Whether you are incorporating a company in Dubai, securing a Saudi MISA license,
              contributing to Madinah hospitality, or expanding from Malaysia and India, our
              regional desks deliver on-ground execution.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Interactive Map Card */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#08141D] via-[#0E202D] to-[#0A1721] p-6 sm:p-10">
          <GlobalNetworkMap />
        </div>
      </section>

      {/* 6 Regional Desk Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <div
              key={country.id}
              id={country.code.toLowerCase()}
              className="flex flex-col justify-between rounded-[26px] border border-[#E6DFD3] bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <CountryFlag code={country.code} className="h-8 w-12 rounded-md" />
                  <span className="rounded-full bg-[#EFEAE1] px-3 py-1 text-[11px] font-bold text-[#5F5A52]">
                    {country.region}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold text-[#141413]">
                  {country.name}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C7240]">
                  <MapPin className="h-3.5 w-3.5" /> {country.hub_city}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5F5A52]">
                  {country.description}
                </p>

                <div className="mt-5 border-t border-[#F2ECE3] pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#787268] uppercase">
                    Regional Capabilities
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {country.services.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-center gap-2 text-xs font-medium text-[#3D3A35]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8C7240]" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#F2ECE3] pt-4">
                <p className="text-[11px] text-[#787268]">{country.office_address}</p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#141413] hover:text-[#8C7240]"
                >
                  Connect with {country.name} Desk <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
