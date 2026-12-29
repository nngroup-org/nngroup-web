import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";

export const dynamic = "force-dynamic";

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getCMSData();
  const article = cms.insights.find((i) => i.slug === slug);
  if (!article) notFound();

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={cms.settings.phone} overlay />

      <article className="mx-auto max-w-4xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#5F5A52] hover:text-[#141413]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Impact &amp; Insights
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-[#161514] px-3.5 py-1 text-xs font-bold text-[#F0D28C]">
            {article.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#141413] sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#6B655D]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#8C7240]" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#8C7240]" /> {article.published_at}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#8C7240]" /> {article.read_time}
            </span>
          </div>
        </div>

        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-[26px] sm:h-96">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="mt-8 rounded-[26px] border border-[#E6DFD3] bg-white p-7 sm:p-10">
          <p className="text-lg font-semibold leading-relaxed text-[#141413]">
            {article.excerpt}
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3D3A35]">
            {article.content.split("\n\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      <CtaBanner settings={cms.settings} />
      <Footer settings={cms.settings} />
    </div>
  );
}
