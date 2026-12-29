"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { useCMSData } from "@/hooks/use-cms";
import { SectorDetailsCard } from "@/components/admin/sector-details-card";

export default function AdminBusinessSetupPage() {
  const { data: cms, isLoading } = useCMSData();

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Business &amp; Build Modules...
      </div>
    );
  }

  const businessSector = cms.sectors.find((s) => s.slug === "business-setup");
  const constructionSector = cms.sectors.find((s) => s.slug === "construction-interior");

  return (
    <div className="space-y-8">
      {businessSector && <SectorDetailsCard sector={businessSector} />}
      {constructionSector && <SectorDetailsCard sector={constructionSector} />}
    </div>
  );
}
