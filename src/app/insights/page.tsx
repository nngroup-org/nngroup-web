import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const cms = await getCMSData();
  const { settings, insights } = cms;

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={settings.phone} />

      <section className="bg-[#05261D] py-10 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-7" />
              <span>INSIGHTS &amp; BRIEFINGS</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:mt-4 sm:text-5xl">
              Executive Guides on Business, Hospitality, Real Estate &amp; Design.
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/80 sm:mt-4 sm:text-base">
              Actionable market intelligence published directly by NN Group&apos;s regional
              advisors and managed via our CMS.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2">
          {insights.map((article) => (
            <Link
              key={article.id}
              href={`/insights/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E6E0D3] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-[24px]"
            >
              <div className="relative h-48 w-full overflow-hidden sm:h-60">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#062C22] px-3.5 py-1 text-xs font-bold text-[#E5C170]">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-xs font-medium text-[#556B63]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {article.published_at}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {article.read_time}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#0F231D] group-hover:text-[#0F523F]">
                  {article.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#556B63]">
                  {article.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#062C22]">
                  Read Briefing <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
