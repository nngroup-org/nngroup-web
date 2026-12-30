import type { Metadata } from "next";
import { getCMSData } from "@/lib/cms-store";
import { FoodShell } from "@/modules/food/components/food-shell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Food for Makkah & Madinah | NN Group Charity Sponsorship",
  description:
    "Sponsor freshly prepared biryani meals, traditional tea, and Madinah Ajwa dates for pilgrims and people in need across Makkah & Madinah with verified WhatsApp proof.",
};

export default async function FoodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cms = await getCMSData();
  return <FoodShell settings={cms.settings}>{children}</FoodShell>;
}
