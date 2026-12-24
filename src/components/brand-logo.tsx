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
      className={cn(
        "group inline-flex min-w-0 items-center gap-2.5 select-none sm:gap-3.5",
        className
      )}
    >
      <div
        className={cn(
          "relative shrink-0 rounded-full transition-transform duration-200 group-hover:scale-105",
          isLarge
            ? "h-14 w-14 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
            : "h-11 w-11 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
        )}
      >
        <Image
          src="/images/logo.png"
          alt="NN Group — Noor Ala Noor Global Trading & Tourism"
          fill
          priority
          sizes={isLarge ? "(max-width: 640px) 56px, 96px" : "(max-width: 640px) 44px, 68px"}
          className="object-contain brightness-115 contrast-110 drop-shadow-[0_0_12px_rgba(229,193,112,0.35)]"
        />
      </div>

      <div className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "truncate font-extrabold tracking-[0.1em] sm:tracking-[0.12em]",
            isLarge ? "text-[15px] sm:text-lg" : "text-[13px] sm:text-[15px]",
            isLight ? "text-white" : "text-[#062C22]"
          )}
        >
          NN GROUP
        </span>
        <span
          className={cn(
            "mt-0.5 truncate font-bold tracking-[0.11em] sm:mt-1 sm:tracking-[0.14em]",
            isLarge ? "text-[11px] sm:text-xs" : "text-[10px] sm:text-[11px]",
            isLight ? "text-[#F0D28C]" : "text-[#0F523F]"
          )}
        >
          NOOR ALA NOOR
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 truncate text-[7.5px] font-medium tracking-[0.11em] uppercase sm:mt-1 sm:text-[8.5px] sm:tracking-[0.18em]",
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
