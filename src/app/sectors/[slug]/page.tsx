import { notFound, redirect } from "next/navigation";
import { getCMSData } from "@/lib/cms-store";
import { SectorLandingClient } from "@/components/sector-landing-client";
import { MadinahSponsorshipModule } from "@/components/madinah-sponsorship-module";
import type { SectorSlug } from "@/types/cms";

export const dynamic = "force-dynamic";

const VALID_SLUGS: SectorSlug[] = [
  "business-setup",
  "travel-visa",
  "ecommerce",
  "real-estate",
  "madinah-tea-service",
  "construction-interior",
];

export default async function SectorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "makkah-hospitality") {
    redirect("/sectors/madinah-tea-service");
  }
  if (!VALID_SLUGS.includes(slug as SectorSlug)) {
    notFound();
  }
  const initialData = await getCMSData();
  if (slug === "madinah-tea-service") {
    return <MadinahSponsorshipModule settings={initialData.settings} />;
  }
  return <SectorLandingClient slug={slug as SectorSlug} initialData={initialData} />;
}
