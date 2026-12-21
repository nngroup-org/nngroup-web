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
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#05261D] via-[#093C2E] to-[#0B4535] px-6 py-10 text-white shadow-xl sm:px-10 md:py-12">
        {/* Subtle right skyline background blend */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-25 md:w-1/2"
          style={{
            backgroundImage: `url(${settings.hero_image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 35%, transparent 100%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title || settings.cta_title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              {subtitle || settings.cta_subtitle}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={() => openEnquiry({ sector: defaultSector })}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              Enquiry Now <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <Phone className="h-4 w-4 text-[#E5C170]" /> Talk to Our Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
