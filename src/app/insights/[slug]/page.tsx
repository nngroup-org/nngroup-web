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
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={cms.settings.phone} />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#062C22] hover:text-[#0F523F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to All Insights
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-[#062C22] px-3.5 py-1 text-xs font-bold text-[#E5C170]">
            {article.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#0F231D] sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#556B63]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#0F523F]" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#0F523F]" /> {article.published_at}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0F523F]" /> {article.read_time}
            </span>
          </div>
        </div>

        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-[24px] sm:h-96">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="mt-8 rounded-[24px] border border-[#E6E0D3] bg-white p-7 sm:p-10">
          <p className="text-lg font-semibold leading-relaxed text-[#0F231D]">
            {article.excerpt}
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#2C413A]">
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
