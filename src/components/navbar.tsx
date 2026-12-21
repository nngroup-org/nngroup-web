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
  Menu,
  Phone,
  Plane,
  ShoppingCart,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useEnquiryModal } from "@/components/providers";
import { cn } from "@/lib/utils";

const SECTOR_LINKS = [
  {
    slug: "business-setup",
    title: "Business Setup & Registrations",
    desc: "UAE, Saudi, Qatar, Bahrain & India company formation",
    icon: Briefcase,
  },
  {
    slug: "travel-visa",
    title: "Travel, Visa & Tourism",
    desc: "Express visas, luxury holidays & corporate travel",
    icon: Plane,
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    desc: "Flagship storefront showcase & D2C launchpad",
    icon: ShoppingCart,
  },
  {
    slug: "real-estate",
    title: "Real Estate & Properties",
    desc: "Luxury villas, off-plan investments & commercial spaces",
    icon: Building2,
  },
];

interface NavbarProps {
  phone?: string;
}

export function Navbar({ phone = "+91 98461 67851" }: NavbarProps) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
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

  // Close drawer automatically on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Countries", href: "/countries" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05261D]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <BrandLogo variant="light" />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition hover:text-[#E5C170]",
                pathname === "/" ? "text-[#E5C170]" : "text-white/85"
              )}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={cn(
                "text-sm font-medium transition hover:text-[#E5C170]",
                pathname === "/about" ? "text-[#E5C170]" : "text-white/85"
              )}
            >
              About
            </Link>

            {/* Services / 4 Sectors Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className={cn(
                  "inline-flex items-center gap-1 py-2 text-sm font-medium transition hover:text-[#E5C170]",
                  pathname.startsWith("/services") || pathname.startsWith("/sectors")
                    ? "text-[#E5C170]"
                    : "text-white/85"
                )}
              >
                Services <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#E5C170]/25 bg-[#062C22] p-3 shadow-2xl shadow-black/40">
                    <div className="mb-2 flex items-center justify-between px-3 pt-1">
                      <span className="text-[10px] font-bold tracking-[0.18em] text-[#E5C170] uppercase">
                        4 Core Operating Sectors
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-medium text-white/70 hover:text-[#E5C170]"
                      >
                        All Services →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {SECTOR_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.slug}
                            href={`/sectors/${item.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/10"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5C170]/15 text-[#E5C170] transition group-hover:bg-[#E5C170] group-hover:text-[#062C22]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white group-hover:text-[#E5C170]">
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

            {navItems.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition hover:text-[#E5C170]",
                  pathname.startsWith(item.href) ? "text-[#E5C170]" : "text-white/85"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-[#E5C170]"
            >
              <Phone className="h-4 w-4 text-[#E5C170]" />
              <span>{phone}</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="btn-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Enquiry Now <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Right Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          FULL-HEIGHT RIGHT-SIDE MOBILE SIDEBAR DRAWER
          (Portaled directly to document.body with zIndex: 9999)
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
                {/* Dark Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                  style={{ zIndex: 9999 }}
                  onClick={() => setMobileOpen(false)}
                />

                {/* Right Slide-Over Panel (Full Screen Height) */}
                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 320 }}
                  className="fixed inset-y-0 right-0 flex h-[100dvh] w-[86%] max-w-sm flex-col border-l border-[#E5C170]/20 bg-[#05261D] text-white shadow-2xl"
                  style={{ zIndex: 10000 }}
                >
                  {/* Drawer Header */}
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                    <BrandLogo variant="light" compact />
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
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
                        { label: "All Services", href: "/services" },
                        { label: "Countries & Presence", href: "/countries" },
                        { label: "Insights & News", href: "/insights" },
                        { label: "Contact Us", href: "/contact" },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "block rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition",
                            pathname === link.href
                              ? "bg-[#E5C170]/15 text-[#E5C170]"
                              : "text-white/90 hover:bg-white/10"
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="px-2 text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                        4 Core Sectors
                      </p>
                      <div className="mt-3 space-y-2">
                        {SECTOR_LINKS.map((s) => {
                          const Icon = s.icon;
                          return (
                            <Link
                              key={s.slug}
                              href={`/sectors/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-3.5 py-3 text-sm font-medium text-white transition hover:border-[#E5C170]/35 hover:bg-white/10"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E5C170]/15 text-[#E5C170]">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span>{s.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Bottom CTA Footer (Phone + Enquiry Button) */}
                  <div className="shrink-0 space-y-2.5 border-t border-white/10 bg-[#041E17] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 py-2.5 text-xs font-semibold text-white/90 transition hover:border-[#E5C170]/50"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E5C170]" />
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
                      Enquiry Now <ArrowUpRight className="h-4 w-4" />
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
