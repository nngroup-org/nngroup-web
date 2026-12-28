"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { useEnquiryModal } from "@/components/providers";
import type { SiteSettings } from "@/types/cms";

interface CtaBannerProps {
  settings: SiteSettings;
  title?: string;
  subtitle?: string;
  defaultSector?: string;
}

export function CtaBanner({
  settings,
  title,
  subtitle,
  defaultSector,
}: CtaBannerProps) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-[#EFEAE1] px-6 py-10 text-[#141413] shadow-sm sm:px-10 md:py-12">
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              CONNECT WITH NN GROUP
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {title || settings.cta_title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              {subtitle || settings.cta_subtitle}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={() => openEnquiry({ sector: defaultSector })}
              className="btn-obsidian inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              Get in Touch <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4CCC0] bg-white px-6 py-3 text-sm font-semibold text-[#141413] transition hover:border-[#141413]"
            >
              <Phone className="h-4 w-4 text-[#8C7240]" /> Talk to Our Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
