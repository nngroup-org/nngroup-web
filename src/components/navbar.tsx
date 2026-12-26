"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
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
  HardHat,
  Menu,
  Phone,
  Plane,
  ShoppingCart,
  Sparkles,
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
    highlight: false,
  },
  {
    slug: "travel-visa",
    title: "Travel, Visa & Tourism",
    desc: "Express visas, luxury holidays & corporate travel",
    icon: Plane,
    highlight: false,
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    desc: "Flagship storefront showcase & D2C launchpad",
    icon: ShoppingCart,
    highlight: false,
  },
  {
    slug: "real-estate",
    title: "Real Estate & Properties",
    desc: "Luxury villas, off-plan investments & commercial spaces",
    icon: Building2,
    highlight: false,
  },
  {
    slug: "madinah-tea-service",
    title: "Madinah Al-Munawwarah Tea Service",
    desc: "NN Food Booking · Free tea & meals around Masjid an-Nabawi",
    icon: Coffee,
    highlight: true,
  },
  {
    slug: "construction-interior",
    title: "Construction & Interior Design",
    desc: "Turnkey villa builds, luxury interiors & office fit-outs",
    icon: HardHat,
    highlight: false,
  },
];

interface NavbarProps {
  phone?: string;
}

const subscribeHydration = () => () => {};

export function Navbar({ phone = "+91 99461 83542" }: NavbarProps) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;
  const setMobileOpen = (open: boolean) => setMobileOpenPath(open ? pathname : null);
  const setServicesOpen = (open: boolean) => setServicesOpenPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background page scroll while mobile sidebar is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Countries", href: "/countries" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300",
          scrolled
            ? "border-[#E5C170]/20 bg-[#041E17]/95 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.55)]"
            : "border-white/10 bg-[#05261D]/95"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2 sm:px-6 lg:px-8">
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

            {/* Services / 6 Sectors Animated Mega-Dropdown */}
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
                Services{" "}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 opacity-80 transition-transform duration-200",
                    servicesOpen && "rotate-180"
                  )}
                />
              </Link>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-2"
                  >
                    <div className="rounded-2xl border border-[#E5C170]/25 bg-[#062C22]/98 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
                      <div className="mb-2.5 flex items-center justify-between px-2.5 pt-1">
                        <span className="text-[10px] font-bold tracking-[0.18em] text-[#E5C170] uppercase">
                          6 Core Operating Sectors
                        </span>
                        <Link
                          href="/services"
                          className="text-xs font-medium text-white/70 transition hover:text-[#E5C170]"
                        >
                          All Services →
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {SECTOR_LINKS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.slug}
                              href={`/sectors/${item.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className={cn(
                                "group flex items-start gap-3 rounded-xl p-2.5 transition",
                                item.highlight
                                  ? "border border-[#E5C170]/35 bg-[#E5C170]/10 hover:bg-[#E5C170]/18"
                                  : "hover:bg-white/10"
                              )}
                            >
                              <div
                                className={cn(
                                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition",
                                  item.highlight
                                    ? "bg-[#E5C170] text-[#05261D]"
                                    : "bg-[#E5C170]/15 text-[#E5C170] group-hover:bg-[#E5C170] group-hover:text-[#062C22]"
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#E5C170]">
                                  <span className="truncate">{item.title}</span>
                                </p>
                                {item.highlight && (
                                  <span className="mt-0.5 inline-flex items-center gap-1 text-[9.5px] font-bold tracking-wider text-[#F0D28C] uppercase">
                                    <Sparkles className="h-2.5 w-2.5" /> Madinah Al-Munawwarah
                                  </span>
                                )}
                                <p className="mt-0.5 line-clamp-2 text-xs text-white/65">
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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

          {/* Mobile Right Quick Call + Menu Button */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              aria-label={`Call ${phone}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5C170]/35 bg-[#E5C170]/12 text-[#E5C170] transition active:scale-95"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white transition active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          FULL-HEIGHT RIGHT-SIDE MOBILE SIDEBAR DRAWER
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
                  className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                  style={{ zIndex: 9999 }}
                  onClick={() => setMobileOpen(false)}
                />

                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 320 }}
                  className="fixed inset-y-0 right-0 flex h-[100dvh] w-[86%] max-w-sm flex-col border-l border-[#E5C170]/20 bg-[#05261D] text-white shadow-2xl"
                  style={{ zIndex: 10000 }}
                >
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
                        6 Core Sectors
                      </p>
                      <div className="mt-3 space-y-2">
                        {SECTOR_LINKS.map((s) => {
                          const Icon = s.icon;
                          return (
                            <Link
                              key={s.slug}
                              href={`/sectors/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium text-white transition",
                                s.highlight
                                  ? "border-[#E5C170]/45 bg-[#E5C170]/12 hover:bg-[#E5C170]/20"
                                  : "border-white/5 bg-white/5 hover:border-[#E5C170]/35 hover:bg-white/10"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                                  s.highlight
                                    ? "bg-[#E5C170] text-[#05261D]"
                                    : "bg-[#E5C170]/15 text-[#E5C170]"
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <span className="block truncate">{s.title}</span>
                                {s.highlight && (
                                  <span className="text-[10px] font-bold tracking-wider text-[#F0D28C] uppercase">
                                    Madinah Al-Munawwarah
                                  </span>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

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
