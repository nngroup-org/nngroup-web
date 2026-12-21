"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  size?: "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  compact = false,
  size = "md",
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";
  const isLarge = size === "lg";

  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3.5 select-none", className)}
    >
      <div
        className={cn(
          "relative shrink-0 rounded-full transition-transform duration-200 group-hover:scale-105",
          isLarge
            ? "h-20 w-20 sm:h-24 sm:w-24"
            : "h-14 w-14 sm:h-16 sm:w-16"
        )}
      >
        <Image
          src="/images/logo.png"
          alt="NN Group — Noor Ala Noor Global Trading & Tourism"
          fill
          priority
          sizes={isLarge ? "96px" : "68px"}
          className="object-contain brightness-115 contrast-110 drop-shadow-[0_0_12px_rgba(229,193,112,0.35)]"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-[0.12em]",
            isLarge ? "text-base sm:text-lg" : "text-sm sm:text-[15px]",
            isLight ? "text-white" : "text-[#062C22]"
          )}
        >
          NN GROUP
        </span>
        <span
          className={cn(
            "mt-1 font-bold tracking-[0.14em]",
            isLarge ? "text-xs" : "text-[11px]",
            isLight ? "text-[#F0D28C]" : "text-[#0F523F]"
          )}
        >
          NOOR ALA NOOR
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[8.5px] font-medium tracking-[0.18em] uppercase",
              isLight ? "text-white/75" : "text-[#556B63]"
            )}
          >
            GLOBAL TRADING &amp; TOURISM
          </span>
        )}
      </div>
    </Link>
  );
}
