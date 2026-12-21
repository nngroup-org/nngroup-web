import { getCMSData } from "@/lib/cms-store";
import { HomePageClient } from "@/components/home-page-client";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialData = await getCMSData();
  return <HomePageClient initialData={initialData} />;
}
