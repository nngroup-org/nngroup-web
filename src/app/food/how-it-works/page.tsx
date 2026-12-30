"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    step: "01",
    title: "Select Holy City & Meals",
    desc: "Choose Makkah Al-Mukarramah or Madinah Al-Munawwarah and select biryani meals, tea, fresh drinks, or Ajwa dates.",
  },
  {
    step: "02",
    title: "Set Your Intention (Niyyah)",
    desc: "Dedicate your sponsorship for your parents, deceased loved ones, family wellbeing, or general charity during checkout.",
  },
  {
    step: "03",
    title: "Fresh Hygienic Preparation",
    desc: "Our local culinary & hospitality teams cook fresh meals and brew hot tea daily under strict hygiene and food-safety checks.",
  },
  {
    step: "04",
    title: "Direct Distribution & WhatsApp Proof",
    desc: "Our volunteers distribute your sponsored meals directly to pilgrims and needy families, sending photo & video proof straight to your WhatsApp.",
  },
];

const FAQS = [
  {
    q: "How will I know my sponsored meals were actually distributed?",
    a: "Every donor receives real-time photo and video confirmation directly on WhatsApp showing the preparation and distribution of their sponsored meals in Makkah or Madinah.",
  },
  {
    q: "Can I dedicate a sponsorship in the name of my parents or a deceased loved one?",
    a: "Yes. You can select your intention (Niyyah) and add an optional dedication note on any meal page or at checkout.",
  },
  {
    q: "Are the meals distributed completely free to recipients?",
    a: "100% free. Every meal box, cup of tea, water bottle, and box of dates is handed directly to pilgrims, visitors, and families in need at zero cost to them.",
  },
  {
    q: "Can I sponsor from outside Saudi Arabia?",
    a: "Yes! All sponsorship prices are listed in Saudi Riyal (SAR), and our team coordinates smooth payment links via WhatsApp from anywhere in the world.",
  },
];

export default function FoodHowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-[11px] font-bold tracking-[0.22em] text-[#D9540F] uppercase">
          TRANSPARENT CHARITY WORKFLOW
        </p>
        <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0E1726] sm:text-5xl">
          How Food Sponsorship Works
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          From selecting your meals online to witnessing distribution in Makkah &amp;
          Madinah on WhatsApp — every step is verified, hygienic, and 100% transparent.
        </p>
      </div>

      {/* 4-Step Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div
            key={s.step}
            className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-2xs"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCEADE] text-sm font-extrabold text-[#D9540F]">
              {s.step}
            </span>
            <h2 className="mt-5 text-base font-extrabold text-[#0E1726]">
              {s.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Kitchen & Distribution Standards */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-black/[0.06] bg-white p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCEADE] text-[#D9540F]">
            <Utensils className="h-6 w-6" />
          </div>
          <h3 className="mt-5 text-2xl font-extrabold text-[#0E1726]">
            Kitchen &amp; Hygiene Standards
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#4B5563]">
            {[
              "100% Halal certified fresh poultry, beef, and tender mutton sourced daily",
              "Food-grade sealed meal boxes packed hot with chilled bottled drinking water",
              "Aromatic Madinah tea brewed fresh with mint, cardamom, and pure milk",
              "Dedicated hospitality supervisors overseeing every batch before dispatch",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9540F]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[28px] bg-[#0E1726] p-7 text-white sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#F5A879]">
            <MapPin className="h-6 w-6" />
          </div>
          <h3 className="mt-5 text-2xl font-extrabold">
            Active Distribution Zones
          </h3>
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-bold text-[#F5A879]">
                Makkah Al-Mukarramah
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                Pilgrim corridors around Masjid Al-Haram, Azizia, pilgrim
                accommodations, and low-income neighborhood families.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-bold text-[#F5A879]">
                Madinah Al-Munawwarah
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                Designated hospitality zones near Masjid an-Nabawi gates, Quba
                avenue, visitor resting areas, and local families in need.
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3 text-xs text-white/75">
            <Camera className="h-4 w-4 text-[#F5A879]" />
            <span>Every distribution includes direct WhatsApp visual confirmation.</span>
          </div>
        </div>
      </div>

      {/* Interactive FAQs */}
      <div className="mt-14">
        <h2 className="text-2xl font-extrabold text-[#0E1726]">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-[#0E1726]">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#6B7280] transition",
                      open && "rotate-180 text-[#D9540F]"
                    )}
                  />
                </button>
                {open && (
                  <div className="border-t border-black/[0.05] px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[28px] border border-[#D9540F]/20 bg-[#FCEADE] p-8 text-center sm:flex-row sm:text-left">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D9540F] uppercase">
            <ShieldCheck className="h-4 w-4" /> Ready to Sponsor?
          </p>
          <h3 className="mt-1 text-2xl font-extrabold text-[#0E1726]">
            Choose a Meal or Tea Package Today
          </h3>
        </div>
        <Link
          href="/food/menu"
          className="inline-flex items-center gap-2 rounded-full bg-[#D9540F] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#BF470B]"
        >
          Explore Sponsorship Menu <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
