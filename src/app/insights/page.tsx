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
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      <section className="border-b border-[#E6DFD3] bg-[#EFEAE1] pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              <span>IMPACT &amp; INSIGHTS</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              Executive Briefings &amp; Global Impact Stories.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              Market intelligence, regional guides, and community updates published directly
              by NN Group&apos;s advisory desks.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {insights.map((article) => (
            <Link
              key={article.id}
              href={`/insights/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E6DFD3] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#161514]/90 px-3.5 py-1 text-xs font-bold text-[#F0D28C] backdrop-blur-sm">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-xs font-medium text-[#787268]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {article.published_at}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {article.read_time}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#141413] group-hover:text-[#8C7240]">
                  {article.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5F5A52]">
                  {article.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#141413]">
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
