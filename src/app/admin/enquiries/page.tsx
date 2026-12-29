"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useCMSData, useUpdateEnquiryStatus } from "@/hooks/use-cms";
import { cn } from "@/lib/utils";
import type { Enquiry } from "@/types/cms";

export default function AdminEnquiriesPage() {
  const { data: cms, isLoading } = useCMSData();
  const updateStatus = useUpdateEnquiryStatus();

  const [filter, setFilter] = useState<string>("all");
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!cms) return [];
    if (filter === "all") return cms.enquiries;
    if (filter === "madinah") {
      return cms.enquiries.filter(
        (e) =>
          e.source === "madinah-ecommerce-module" ||
          e.sector.toLowerCase().includes("madinah") ||
          e.sector.toLowerCase().includes("tea")
      );
    }
    return cms.enquiries.filter((e) => e.status === filter);
  }, [cms, filter]);

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Enquiries &amp; Orders...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: `All (${cms.enquiries.length})` },
          { id: "madinah", label: "Tea for Madinah Orders" },
          { id: "new", label: "New" },
          { id: "contacted", label: "Contacted" },
          { id: "qualified", label: "Qualified" },
          { id: "closed", label: "Closed" },
        ].map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setFilter(pill.id)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-bold transition",
              filter === pill.id
                ? "bg-[#141413] text-[#F0D28C]"
                : "border border-[#DFD8CA] bg-white text-[#3D3A35] hover:border-[#141413]"
            )}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {notice}
        </div>
      )}

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center text-sm text-[#6B655D]">
            No records match this filter.
          </div>
        ) : (
          filtered.map((enq) => (
            <div
              key={enq.id}
              className="rounded-[22px] border border-[#E6DFD3] bg-white p-5 shadow-xs"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-[#141413]">
                      {enq.full_name}
                    </h3>
                    <span className="rounded-full bg-[#EFEAE1] px-2.5 py-0.5 text-[11px] font-bold text-[#141413]">
                      {enq.sector}
                    </span>
                    <span className="text-xs text-[#6B655D]">· {enq.country}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B655D]">
                    {enq.phone} · {enq.email}
                  </p>
                </div>

                <select
                  value={enq.status}
                  onChange={async (e) => {
                    await updateStatus.mutateAsync({
                      id: enq.id,
                      status: e.target.value as Enquiry["status"],
                    });
                    setNotice(`Updated status for ${enq.full_name} to ${e.target.value}`);
                    setTimeout(() => setNotice(null), 2500);
                  }}
                  className="rounded-full border border-[#DFD8CA] bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-bold text-[#141413]"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <p className="mt-3 rounded-xl bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-[#3D3A35]">
                {enq.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
