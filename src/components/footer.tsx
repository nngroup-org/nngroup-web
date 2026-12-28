"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/cms";

interface FooterProps {
  settings: SiteSettings;
}

type MobileSection = "quick" | "sectors" | "contact" | null;

export function Footer({ settings }: FooterProps) {
  const [openSection, setOpenSection] = useState<MobileSection>("contact");

  const toggle = (key: MobileSection) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="border-t border-[#E6DFD3] bg-[#141413] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-12">
          {/* Brand Column (Official circular logo.png preserved) */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" size="lg" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              A diversified global business group operating across travel &amp; hospitality,
              real estate, commerce, and business solutions from Malaysia to the GCC &amp;
              India.
            </p>
          </div>

          {/* Quick Links (Accordion on Mobile, Open on Desktop) */}
          <div className="border-t border-white/10 pt-4 md:border-t-0 md:pt-0 lg:col-span-2">
            <button
              type="button"
              onClick={() => toggle("quick")}
              className="flex w-full items-center justify-between text-left md:pointer-events-none"
              aria-expanded={openSection === "quick"}
            >
              <h4 className="text-sm font-bold tracking-wide text-white">Quick Links</h4>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-[#E5C170] transition-transform duration-200 md:hidden",
                  openSection === "quick" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-3.5 space-y-2.5 text-sm text-white/65 md:block",
                openSection === "quick" ? "block" : "hidden"
              )}
            >
              <li>
                <Link href="/" className="transition hover:text-[#F0D28C]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#F0D28C]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F0D28C]">
                  Our Businesses
                </Link>
              </li>
              <li>
                <Link href="/countries" className="transition hover:text-[#F0D28C]">
                  Global Presence
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition hover:text-[#F0D28C]">
                  Impact &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F0D28C]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our 4 Divisions */}
          <div className="border-t border-white/10 pt-4 md:border-t-0 md:pt-0 lg:col-span-3">
            <button
              type="button"
              onClick={() => toggle("sectors")}
              className="flex w-full items-center justify-between text-left md:pointer-events-none"
              aria-expanded={openSection === "sectors"}
            >
              <h4 className="text-sm font-bold tracking-wide text-white">
                Business Divisions
              </h4>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-[#E5C170] transition-transform duration-200 md:hidden",
                  openSection === "sectors" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-3.5 space-y-2.5 text-sm text-white/65 md:block",
                openSection === "sectors" ? "block" : "hidden"
              )}
            >
              <li>
                <Link href="/sectors/travel-visa" className="transition hover:text-[#F0D28C]">
                  Travel &amp; Hospitality
                </Link>
              </li>
              <li>
                <Link href="/sectors/real-estate" className="transition hover:text-[#F0D28C]">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/sectors/ecommerce" className="transition hover:text-[#F0D28C]">
                  Commerce
                </Link>
              </li>
              <li>
                <Link href="/sectors/business-setup" className="transition hover:text-[#F0D28C]">
                  Business Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="border-t border-white/10 pt-4 md:border-t-0 md:pt-0 lg:col-span-3">
            <button
              type="button"
              onClick={() => toggle("contact")}
              className="flex w-full items-center justify-between text-left md:pointer-events-none"
              aria-expanded={openSection === "contact"}
            >
              <h4 className="text-sm font-bold tracking-wide text-white">Contact Us</h4>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-[#E5C170] transition-transform duration-200 md:hidden",
                  openSection === "contact" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-3.5 space-y-3 text-sm text-white/75 md:block",
                openSection === "contact" ? "block" : "hidden"
              )}
            >
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 transition hover:text-[#F0D28C]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E5C170]" />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 transition hover:text-[#F0D28C]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E5C170]" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C170]" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {settings.brand_name} — {settings.brand_subtitle}{" "}
            {settings.brand_tagline}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-[#F0D28C]">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/contact" className="hover:text-[#F0D28C]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
