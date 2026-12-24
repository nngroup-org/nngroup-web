import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { CountryFlag } from "@/components/country-flag";

export const dynamic = "force-dynamic";

export default async function CountriesPage() {
  const cms = await getCMSData();
  const { settings, countries } = cms;

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={settings.phone} />

      <section className="bg-[#05261D] py-10 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-7" />
              <span>OUR GLOBAL NETWORK</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:mt-4 sm:text-5xl">
              Active Presence Across 6+ Strategic GCC &amp; Asian Markets.
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/80 sm:mt-4 sm:text-base">
              Whether you are incorporating a company in Dubai, securing a Saudi MISA license,
              sourcing from Kerala, or expanding into Malaysia, our regional desks deliver
              on-ground execution.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <div
              key={country.id}
              id={country.code.toLowerCase()}
              className="flex flex-col justify-between rounded-[20px] border border-[#E6E0D3] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-[24px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <CountryFlag code={country.code} className="h-8 w-12 rounded-md" />
                  <span className="rounded-full bg-[#062C22]/10 px-3 py-1 text-[11px] font-bold text-[#062C22]">
                    {country.region}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold text-[#0F231D]">
                  {country.name}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B89242]">
                  <MapPin className="h-3.5 w-3.5" /> {country.hub_city}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#556B63]">
                  {country.description}
                </p>

                <div className="mt-5 border-t border-[#F0ECE2] pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#2C413A] uppercase">
                    Available Services
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {country.services.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-center gap-2 text-xs font-medium text-[#2C413A]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F523F]" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#F0ECE2] pt-4">
                <p className="text-[11px] text-[#556B63]">{country.office_address}</p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#062C22] hover:text-[#0F523F]"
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
