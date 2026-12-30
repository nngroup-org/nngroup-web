"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronDown,
  Coffee,
  Globe,
  Menu,
  Phone,
  Plane,
  ShoppingBag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useEnquiryModal } from "@/components/providers";
import { cn } from "@/lib/utils";

const DIVISION_LINKS = [
  {
    slug: "madinah-tea-service",
    href: "/food",
    title: "Food for Makkah & Madinah",
    desc: "Sponsor fresh biryani meals, tea & Ajwa dates in Makkah & Madinah",
    icon: Coffee,
  },
  {
    slug: "travel-visa",
    title: "Travel & Hospitality",
    desc: "Hotels, flights, Umrah and transportation services",
    icon: Plane,
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    desc: "Property marketplace, sales and investment opportunities",
    icon: Building2,
  },
  {
    slug: "ecommerce",
    title: "Commerce",
    desc: "A multi-vendor marketplace for businesses and individuals",
    icon: ShoppingBag,
  },
  {
    slug: "business-setup",
    title: "Business Solutions",
    desc: "Company formation, registrations and business support in GCC",
    icon: Briefcase,
  },
];

interface NavbarProps {
  phone?: string;
  overlay?: boolean;
}

export function Navbar({ phone = "+91 98461 67851", overlay = false }: NavbarProps) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [businessesOpen, setBusinessesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background page scroll while mobile sidebar is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none",
          overlay ? "fixed inset-x-0 top-0" : "sticky top-0 pb-2"
        )}
      >
        {/* Unified Dark Rounded Pill Navbar (Wrapping Logo, Name, Links & CTA) */}
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/15 bg-[#131312]/88 px-3 py-2 pl-3.5 text-white shadow-[0_16px_42px_-14px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5 sm:py-2">
          {/* Left: Official Logo + Name + Purpose Divider (Light Text on Dark Pill) */}
          <BrandLogo variant="light" showTaglineDivider />

          {/* Center: Desktop Light-Theme Nav Links */}
          <nav className="hidden items-center gap-6 lg:flex">
            <Link
              href="/"
              className={cn(
                "text-[13px] font-semibold transition hover:text-[#F0D28C]",
                pathname === "/" ? "text-[#F0D28C]" : "text-white/85"
              )}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={cn(
                "text-[13px] font-semibold transition hover:text-[#F0D28C]",
                pathname === "/about" ? "text-[#F0D28C]" : "text-white/85"
              )}
            >
              About
            </Link>

            {/* Our Businesses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setBusinessesOpen(true)}
              onMouseLeave={() => setBusinessesOpen(false)}
            >
              <Link
                href="/services"
                className={cn(
                  "inline-flex items-center gap-1 py-1.5 text-[13px] font-semibold transition hover:text-[#F0D28C]",
                  pathname.startsWith("/services") || pathname.startsWith("/sectors")
                    ? "text-[#F0D28C]"
                    : "text-white/85"
                )}
              >
                Our Businesses <ChevronDown className="h-3.5 w-3.5 opacity-75" />
              </Link>

              {businessesOpen && (
                <div className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-4">
                  <div className="rounded-3xl border border-white/15 bg-[#161514]/96 p-3 text-white shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="mb-2 flex items-center justify-between px-3 pt-1">
                      <span className="text-[10px] font-bold tracking-[0.18em] text-[#F0D28C] uppercase">
                        NN Group Businesses &amp; Initiatives
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-semibold text-white/70 hover:text-[#F0D28C]"
                      >
                        View All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {DIVISION_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.slug}
                            href={"href" in item && item.href ? item.href : `/sectors/${item.slug}`}
                            onClick={() => setBusinessesOpen(false)}
                            className="group flex items-start gap-3 rounded-2xl p-2.5 transition hover:bg-white/10"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F0D28C] transition group-hover:bg-[#E5C170] group-hover:text-[#141413]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white group-hover:text-[#F0D28C]">
                                {item.title}
                              </p>
                              <p className="text-xs text-white/65">{item.desc}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/countries"
              className={cn(
                "text-[13px] font-semibold transition hover:text-[#F0D28C]",
                pathname.startsWith("/countries") ? "text-[#F0D28C]" : "text-white/85"
              )}
            >
              Presence
            </Link>

            <Link
              href="/insights"
              className={cn(
                "text-[13px] font-semibold transition hover:text-[#F0D28C]",
                pathname.startsWith("/insights") ? "text-[#F0D28C]" : "text-white/85"
              )}
            >
              Impact
            </Link>

            <Link
              href="/contact"
              className={cn(
                "text-[13px] font-semibold transition hover:text-[#F0D28C]",
                pathname.startsWith("/contact") ? "text-[#F0D28C]" : "text-white/85"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Language + Light/Gold CTA */}
          <div className="hidden items-center gap-3 border-l border-white/15 pl-4 lg:flex">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/80">
              <Globe className="h-3.5 w-3.5 text-[#F0D28C]" /> EN
            </span>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              Get in Touch <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Right Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          FULL-HEIGHT RIGHT-SIDE MOBILE SIDEBAR DRAWER (Dark Obsidian Theme)
      ================================================================ */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div
                className="fixed inset-0 lg:hidden"
                style={{ zIndex: 9999 }}
                role="dialog"
                aria-modal="true"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 bg-black/70 backdrop-blur-sm"
                  style={{ zIndex: 9999 }}
                  onClick={() => setMobileOpen(false)}
                />

                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 320 }}
                  className="fixed inset-y-0 right-0 flex h-[100dvh] w-[86%] max-w-sm flex-col border-l border-white/10 bg-[#141413] text-white shadow-2xl"
                  style={{ zIndex: 10000 }}
                >
                  {/* Drawer Header */}
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                    <BrandLogo variant="light" compact />
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Navigation Body */}
                  <div className="flex-1 overflow-y-auto px-5 py-5">
                    <div className="space-y-1">
                      {[
                        { label: "Home", href: "/" },
                        { label: "About NN Group", href: "/about" },
                        { label: "Our Businesses", href: "/services" },
                        { label: "Global Presence", href: "/countries" },
                        { label: "Impact & Insights", href: "/insights" },
                        { label: "Contact Us", href: "/contact" },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "block rounded-2xl px-4 py-2.5 text-[15px] font-semibold transition",
                            pathname === link.href
                              ? "bg-[#E5C170]/15 text-[#F0D28C]"
                              : "text-white/90 hover:bg-white/10"
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="px-2 text-[11px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
                        Four Business Divisions
                      </p>
                      <div className="mt-3 space-y-2">
                        {DIVISION_LINKS.map((s) => {
                          const Icon = s.icon;
                          return (
                            <Link
                              key={s.slug}
                              href={"href" in s && s.href ? s.href : `/sectors/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-semibold text-white transition hover:border-[#E5C170]/40 hover:bg-white/10"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E5C170]/15 text-[#F0D28C]">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span>{s.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Bottom CTA Footer */}
                  <div className="shrink-0 space-y-2.5 border-t border-white/10 bg-[#0E0E0D] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 py-2.5 text-xs font-semibold text-white/90"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F0D28C]" />
                      {phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openEnquiry();
                      }}
                      className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold shadow-lg"
                    >
                      Get in Touch <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
