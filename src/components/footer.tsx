"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useEnquiryModal } from "@/components/providers";
import type { SiteSettings } from "@/types/cms";

interface FooterProps {
  settings: SiteSettings;
}

const FOOTER_SKYLINE_IMAGE =
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://youtube.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9c-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1ZM12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4A6 6 0 0 0 .6 4.1C.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.2.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.2 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.2-.6-2.9a5.9 5.9 0 0 0-1.4-2.2A5.9 5.9 0 0 0 19.9.6c-.8-.3-1.6-.5-2.9-.6C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4.1 0 4.8 2.7 4.8 6.2V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" />
      </svg>
    ),
  },
];

export function Footer({ settings }: FooterProps) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#111110] text-white">
      {/* Upper 4-Column Dark Editorial Footer */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: Official Logo + Concise Editorial Tagline */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" compact />
            <p className="mt-5 max-w-[270px] text-sm leading-relaxed text-white/65">
              A global business group connecting people, businesses and opportunities across
              borders.
            </p>
          </div>

          {/* Col 2: Clean Navigation Stack */}
          <div className="lg:col-span-2">
            <ul className="space-y-3 text-sm font-medium text-white/85">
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
                <Link href="/insights" className="transition hover:text-[#F0D28C]">
                  Impact
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F0D28C]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Head Office & Regional Presence */}
          <div className="space-y-6 lg:col-span-3">
            <div>
              <p className="text-xs font-medium text-white/45">Head Office</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                <MapPin className="h-4 w-4 shrink-0 text-[#F0D28C]" />
                <span>Kuala Lumpur, Malaysia</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-white/45">Regional Presence</p>
              <Link
                href="/countries"
                className="mt-2 block text-sm font-medium leading-relaxed text-white/85 transition hover:text-[#F0D28C]"
              >
                India · Saudi Arabia · UAE · Qatar · Bahrain
              </Link>
            </div>
          </div>

          {/* Col 4: Get in Touch Circle CTA + Social Icons */}
          <div className="flex flex-col justify-between gap-7 border-t border-white/10 pt-7 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="group inline-flex items-center gap-4 self-start text-left"
            >
              <span className="text-base font-semibold text-white transition group-hover:text-[#F0D28C]">
                Get in Touch
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C170]/60 text-[#F0D28C] transition duration-200 group-hover:border-[#E5C170] group-hover:bg-[#E5C170] group-hover:text-[#111110]">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/8 text-white/85 transition hover:border-[#E5C170] hover:bg-[#E5C170] hover:text-[#111110]"
                >
                  {soc.svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Real Estate Skyline Photo-Masked "NN GROUP" Wordmark */}
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
        <div
          aria-hidden="true"
          className="select-none overflow-hidden text-center font-extrabold uppercase leading-[0.82] tracking-[-0.03em]"
        >
          <span
            className="block bg-cover bg-center bg-clip-text text-transparent text-[18.5vw] sm:text-[17vw] xl:text-[238px]"
            style={{
              backgroundImage: `url(${FOOTER_SKYLINE_IMAGE})`,
              backgroundPosition: "center 52%",
            }}
          >
            NN GROUP
          </span>
        </div>
      </div>

      {/* Minimal Bottom Legal Line */}
      <div className="border-t border-white/10 bg-[#0B0B0A]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {settings.brand_name} — {settings.brand_subtitle}.
            All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-[#F0D28C]">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-[#F0D28C]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
