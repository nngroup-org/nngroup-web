"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { WhatsAppFloat } from "@/components/whatsapp-float";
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
    <>
      <footer className="bg-[#05241C] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pb-8 sm:pt-12 lg:px-8 lg:pt-14">
          <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-8 sm:gap-8 sm:pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <BrandLogo variant="light" size="lg" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
                A multi-sector business group providing integrated solutions across business setup,
                global travel &amp; tourism, e-commerce, luxury real estate, Makkah pilgrim tea
                &amp; hospitality, and construction &amp; interior design.
              </p>
            </div>

            {/* Quick Links */}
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
                  "mt-3.5 space-y-2.5 text-sm text-white/70 md:block",
                  openSection === "quick" ? "block" : "hidden"
                )}
              >
                <li>
                  <Link href="/" className="transition hover:text-[#E5C170]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition hover:text-[#E5C170]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition hover:text-[#E5C170]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/countries" className="transition hover:text-[#E5C170]">
                    Countries
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="transition hover:text-[#E5C170]">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-[#E5C170]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our 6 Sectors */}
            <div className="border-t border-white/10 pt-4 md:border-t-0 md:pt-0 lg:col-span-3">
              <button
                type="button"
                onClick={() => toggle("sectors")}
                className="flex w-full items-center justify-between text-left md:pointer-events-none"
                aria-expanded={openSection === "sectors"}
              >
                <h4 className="text-sm font-bold tracking-wide text-white">Our 6 Sectors</h4>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-[#E5C170] transition-transform duration-200 md:hidden",
                    openSection === "sectors" && "rotate-180"
                  )}
                />
              </button>
              <ul
                className={cn(
                  "mt-3.5 space-y-2.5 text-sm text-white/70 md:block",
                  openSection === "sectors" ? "block" : "hidden"
                )}
              >
                <li>
                  <Link href="/sectors/business-setup" className="transition hover:text-[#E5C170]">
                    Business Setup &amp; Registrations
                  </Link>
                </li>
                <li>
                  <Link href="/sectors/travel-visa" className="transition hover:text-[#E5C170]">
                    Travel, Visa &amp; Tourism
                  </Link>
                </li>
                <li>
                  <Link href="/sectors/ecommerce" className="transition hover:text-[#E5C170]">
                    E-Commerce Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/sectors/real-estate" className="transition hover:text-[#E5C170]">
                    Real Estate &amp; Properties
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sectors/makkah-hospitality"
                    className="font-semibold text-[#F0D28C] transition hover:text-white"
                  >
                    Makkah Tea &amp; Pilgrim Hospitality
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sectors/construction-interior"
                    className="transition hover:text-[#E5C170]"
                  >
                    Construction &amp; Interior Design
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
                    className="flex items-center gap-2.5 transition hover:text-[#E5C170]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#E5C170]" />
                    <span>{settings.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 transition hover:text-[#E5C170]"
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

          <div className="mt-6 flex flex-col items-center justify-between gap-2.5 text-center text-[11.5px] text-white/55 sm:flex-row sm:gap-3 sm:text-left sm:text-xs">
            <p>
              © {new Date().getFullYear()} {settings.brand_name} — {settings.brand_subtitle}{" "}
              {settings.brand_tagline}. All Rights Reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/contact" className="hover:text-[#E5C170]">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link href="/contact" className="hover:text-[#E5C170]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppFloat phone={settings.whatsapp || settings.phone} />
    </>
  );
}
