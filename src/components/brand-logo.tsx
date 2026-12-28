"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  size?: "md" | "lg";
  showTaglineDivider?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  size = "md",
  showTaglineDivider = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";
  const isLarge = size === "lg";

  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3 select-none", className)}
    >
      {/* Keep current official circular logo.png untouched */}
      <div
        className={cn(
          "relative shrink-0 rounded-full transition-transform duration-200 group-hover:scale-105",
          isLarge
            ? "h-16 w-16 sm:h-20 sm:w-20"
            : "h-12 w-12 sm:h-14 sm:w-14"
        )}
      >
        <Image
          src="/images/logo.png"
          alt="NN Group — Noor Ala Noor Global Trading & Tourism"
          fill
          priority
          sizes={isLarge ? "80px" : "56px"}
          className={cn(
            "object-contain",
            isLight
              ? "brightness-115 contrast-110 drop-shadow-[0_0_12px_rgba(229,193,112,0.35)]"
              : "drop-shadow-[0_2px_6px_rgba(184,143,60,0.22)]"
          )}
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-extrabold tracking-[0.09em]",
              isLarge ? "text-base sm:text-lg" : "text-sm sm:text-[15px]",
              isLight ? "text-white" : "text-[#141413]"
            )}
          >
            NN GROUP
          </span>
          <span
            className={cn(
              "mt-1 font-semibold tracking-[0.14em]",
              isLarge ? "text-[11px]" : "text-[10px]",
              isLight ? "text-[#F0D28C]" : "text-[#6B655D]"
            )}
          >
            NOOR ALA NOOR
          </span>
          {!compact && !showTaglineDivider && (
            <span
              className={cn(
                "mt-0.5 text-[7.5px] font-medium tracking-[0.16em] uppercase",
                isLight ? "text-white/70" : "text-[#8A8378]"
              )}
            >
              GLOBAL TRADING &amp; TOURISM
            </span>
          )}
        </div>

        {showTaglineDivider && (
          <div
            className={cn(
              "hidden items-center gap-3 border-l pl-3 xl:flex",
              isLight ? "border-white/15" : "border-[#D8D1C5]"
            )}
          >
            <span
              className={cn(
                "text-[11px] font-medium leading-tight",
                isLight ? "text-white/70" : "text-[#5F5A52]"
              )}
            >
              Global Businesses
              <br />
              with Purpose
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
