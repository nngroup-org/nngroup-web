import { notFound, redirect } from "next/navigation";
import { getCMSData } from "@/lib/cms-store";
import { SectorLandingClient } from "@/components/sector-landing-client";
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
  if (slug === "makkah-hospitality" || slug === "madinah-tea-service") {
    redirect("/food");
  }
  if (!VALID_SLUGS.includes(slug as SectorSlug)) {
    notFound();
  }
  const initialData = await getCMSData();
  return <SectorLandingClient slug={slug as SectorSlug} initialData={initialData} />;
}
