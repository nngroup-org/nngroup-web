import React from "react";
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({ code, className }: CountryFlagProps) {
  const c = code.toUpperCase();
  const baseClass = cn(
    "inline-block shrink-0 overflow-hidden rounded-[4px] shadow-sm ring-1 ring-black/15",
    className || "h-4 w-6"
  );

  switch (c) {
    case "AE":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="UAE Flag">
          <rect width="36" height="8" y="0" fill="#00732F" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#000000" />
          <rect width="9.5" height="24" x="0" y="0" fill="#FF0000" />
        </svg>
      );

    case "SA":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="Saudi Arabia Flag">
          <rect width="36" height="24" fill="#006C35" />
          {/* Stylized Shahada calligraphy motif */}
          <path
            d="M8 9.2h20M10 11.4h16M12.5 7.2h11"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeDasharray="3.2 1.4 2.4 1.2"
          />
          {/* Ceremonial white sword */}
          <path
            d="M10.5 16.2h14.5M23.5 15v2.4"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );

    case "QA":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="Qatar Flag">
          <rect width="36" height="24" fill="#8D1B3D" />
          <polygon
            fill="#FFFFFF"
            points="0,0 10.5,0 13.2,1.5 10.5,3 13.2,4.5 10.5,6 13.2,7.5 10.5,9 13.2,10.5 10.5,12 13.2,13.5 10.5,15 13.2,16.5 10.5,18 13.2,19.5 10.5,21 13.2,22.5 10.5,24 0,24"
          />
        </svg>
      );

    case "BH":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="Bahrain Flag">
          <rect width="36" height="24" fill="#CE1126" />
          <polygon
            fill="#FFFFFF"
            points="0,0 10,0 14,2.4 10,4.8 14,7.2 10,9.6 14,12 10,14.4 14,16.8 10,19.2 14,21.6 10,24 0,24"
          />
        </svg>
      );

    case "IN":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="India Flag">
          <rect width="36" height="8" y="0" fill="#FF9933" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#138808" />
          <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.65" fill="#000080" />
        </svg>
      );

    case "TH":
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="Thailand Flag">
          <rect width="36" height="4" y="0" fill="#A51931" />
          <rect width="36" height="4" y="4" fill="#F4F5F8" />
          <rect width="36" height="8" y="8" fill="#2D2A4A" />
          <rect width="36" height="4" y="16" fill="#F4F5F8" />
          <rect width="36" height="4" y="20" fill="#A51931" />
        </svg>
      );

    case "MY":
    default:
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-label="Malaysia Flag">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 3.4, 6.8, 10.2, 13.6, 17, 20.4].map((y) => (
            <rect key={y} width="36" height="1.75" y={y} fill="#CC0001" />
          ))}
          <rect width="18" height="13.6" x="0" y="0" fill="#010066" />
          <circle cx="7.5" cy="6.8" r="3.4" fill="#FFCC00" />
          <circle cx="8.7" cy="6.8" r="2.8" fill="#010066" />
          <circle cx="12.2" cy="6.8" r="1.5" fill="#FFCC00" />
        </svg>
      );
  }
}
