"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CountryFlag } from "@/components/country-flag";

// In-memory per-page-load flag:
// - Plays on every fresh site visit or browser refresh (F5 / Ctrl+Shift+R)
// - Does NOT replay when navigating back to Home via internal links (/about -> /)
let hasPlayedThisLoad = false;

const ORBIT_COUNTRIES = [
  { name: "Saudi Arabia", code: "SA", pos: "md:-left-52 md:top-2" },
  { name: "Qatar", code: "QA", pos: "md:-left-60 md:top-1/2 md:-translate-y-1/2" },
  { name: "Bahrain", code: "BH", pos: "md:-left-48 md:bottom-2" },
  { name: "UAE", code: "AE", pos: "md:-right-44 md:top-2" },
  { name: "India", code: "IN", pos: "md:-right-52 md:top-1/2 md:-translate-y-1/2" },
  { name: "Malaysia", code: "MY", pos: "md:-right-48 md:bottom-2" },
];

export function PreIntro() {
  const [visible, setVisible] = useState<boolean>(() => !hasPlayedThisLoad);

  useEffect(() => {
    const handleReplay = () => {
      hasPlayedThisLoad = false;
      setVisible(true);
    };
    window.addEventListener("nn:replay-intro", handleReplay);
    return () => window.removeEventListener("nn:replay-intro", handleReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = "hidden";
    // Balanced 2.8s pre-intro before smooth curtain unveil
    const timer = window.setTimeout(() => {
      hasPlayedThisLoad = true;
      setVisible(false);
    }, 2800);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible]);

  const dismiss = () => {
    hasPlayedThisLoad = true;
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nn-preintro"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#041E17] px-5 text-white select-none"
          aria-label="NN Group brand introduction"
        >
          {/* Ambient Champagne-Gold Light Bloom ("Noor" = Light) */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1.18, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(229,193,112,0.24)_0%,rgba(10,61,47,0.12)_48%,transparent_72%)] blur-2xl"
          />

          {/* Subtle Rotating Outer Orbital Halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: -18 }}
            animate={{ opacity: 0.45, scale: 1, rotate: 28 }}
            transition={{ duration: 2.75, ease: "easeOut" }}
            className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-dashed border-[#E5C170]/35 sm:h-[380px] sm:w-[380px] md:h-[440px] md:w-[440px]"
          />

          {/* Skip Intro Pill (Top Right) */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/75 backdrop-blur-sm transition hover:border-[#E5C170]/60 hover:text-[#F0D28C] sm:right-8 sm:top-7"
          >
            Skip Intro <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>

          {/* Center Orbital Stage */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-40 w-40 items-center justify-center sm:h-56 sm:w-56">
              {/* Precision Gold SVG Ring Drawing Itself */}
              <svg
                viewBox="0 0 220 220"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="introRingGold"
                    x1="0"
                    y1="0"
                    x2="220"
                    y2="220"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#F8E7B9" />
                    <stop offset="0.5" stopColor="#E5C170" />
                    <stop offset="1" stopColor="#BA8F38" />
                  </linearGradient>
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r="104"
                  stroke="rgba(229,193,112,0.14)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="110"
                  cy="110"
                  r="104"
                  stroke="url(#introRingGold)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              {/* Circular Official Logo Reveal + Gold Shimmer Sweep */}
              <motion.div
                initial={{ scale: 0.82, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-32 w-32 overflow-hidden rounded-full sm:h-48 sm:w-48"
              >
                <Image
                  src="/images/logo.png"
                  alt="NN Group — Noor Ala Noor"
                  fill
                  priority
                  sizes="192px"
                  className="object-contain brightness-115 contrast-110 drop-shadow-[0_0_24px_rgba(229,193,112,0.45)]"
                />
                {/* Metallic light sheen sweep */}
                <motion.div
                  initial={{ x: "-130%" }}
                  animate={{ x: "160%" }}
                  transition={{ delay: 0.72, duration: 0.95, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-[#F8E7B9]/35 to-transparent"
                />
              </motion.div>

              {/* Desktop Orbital 6-Country SVG Flag Badges */}
              {ORBIT_COUNTRIES.map((country, idx) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0, scale: 0.86, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.68 + idx * 0.1,
                    duration: 0.42,
                    ease: "easeOut",
                  }}
                  className={`hidden md:inline-flex md:absolute ${country.pos} items-center gap-2.5 rounded-full border border-[#E5C170]/35 bg-[#062C22]/90 px-3.5 py-1.5 text-xs font-semibold text-white/95 shadow-lg backdrop-blur-md`}
                >
                  <CountryFlag code={country.code} className="h-4 w-6" />
                  <span className="whitespace-nowrap tracking-wide">{country.name}</span>
                </motion.div>
              ))}
            </div>

            {/* Brand Eyebrow & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.5 }}
              className="mt-5 max-w-xl text-center sm:mt-7"
            >
              <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#F0D28C] uppercase sm:text-xs sm:tracking-[0.26em]">
                Your Journey Begins With Light
              </p>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[10px] font-medium tracking-[0.11em] text-white/65 uppercase sm:gap-x-2 sm:text-xs sm:tracking-[0.14em]">
                <span className="whitespace-nowrap">Business Setup</span>
                <span className="text-[#E5C170]/60">·</span>
                <span className="whitespace-nowrap">Travel &amp; Visa</span>
                <span className="text-[#E5C170]/60">·</span>
                <span className="whitespace-nowrap">E-Commerce</span>
                <span className="text-[#E5C170]/60">·</span>
                <span className="whitespace-nowrap">Real Estate</span>
                <span className="text-[#E5C170]/60">·</span>
                <span className="whitespace-nowrap text-[#F0D28C]">Madinah Tea Service</span>
                <span className="text-[#E5C170]/60">·</span>
                <span className="whitespace-nowrap">Construction &amp; Interior</span>
              </p>
            </motion.div>

            {/* Mobile Centered Wrap SVG Flag Pills (Balanced on 360px–430px) */}
            <div className="mt-6 flex max-w-xs flex-wrap items-center justify-center gap-2 md:hidden">
              {ORBIT_COUNTRIES.map((country, idx) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + idx * 0.07, duration: 0.36 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5C170]/30 bg-[#062C22]/75 px-3 py-1.5 text-[11px] font-semibold text-white/95 backdrop-blur-sm"
                >
                  <CountryFlag code={country.code} className="h-3.5 w-5" />
                  <span className="whitespace-nowrap">{country.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Subtle Bottom Gold Progress Hairline */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.72, ease: "linear" }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-gradient-to-r from-[#BA8F38] via-[#F0D28C] to-[#E5C170]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
