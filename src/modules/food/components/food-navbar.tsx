"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  MapPin,
  Search,
  ShoppingCart,
} from "lucide-react";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/food/menu", label: "Menu" },
  { href: "/food/how-it-works", label: "How It Works" },
  { href: "/food/impact", label: "Impact" },
];

export function FoodNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    selectedCity,
    setSelectedCity,
    totalCartQty,
    setCartOpen,
  } = useFoodStore();

  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/food/menu?q=${encodeURIComponent(q)}` : "/food/menu");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl">
      {/* Main Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
        {/* Left: Official Logo + Compact Swiggy/Blinkit-style City Selector */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link href="/food" className="flex shrink-0 items-center gap-2.5">
            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-[#141413] p-0.5 shadow-sm ring-1 ring-[#E5C170]/50 sm:h-11 sm:w-11">
              <Image
                src="/images/logo.png"
                alt="NN Group Logo"
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="hidden leading-none md:block">
              <p className="text-sm font-extrabold tracking-tight text-[#0E1726]">
                NN Food
              </p>
              <p className="mt-0.5 text-[9.5px] font-bold tracking-[0.14em] text-[#6B7280] uppercase">
                NN GROUP
              </p>
            </div>
          </Link>

          <span className="h-6 w-px bg-black/10" />

          {/* City Selector Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCityMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full bg-[#FAF8F5] px-3 py-1.5 text-left ring-1 ring-black/[0.07] transition hover:ring-[#D9540F]/40"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D9540F]" />
              <div className="leading-none">
                <p className="hidden text-[9px] font-bold tracking-wider text-[#6B7280] uppercase sm:block">
                  Serving in
                </p>
                <p className="text-xs font-extrabold text-[#0E1726]">
                  {selectedCity === "makkah" ? "Makkah" : "Madinah"}
                </p>
              </div>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-[#6B7280] transition",
                  cityMenuOpen && "rotate-180"
                )}
              />
            </button>

            {cityMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setCityMenuOpen(false)}
                />
                <div className="absolute left-0 top-full z-20 mt-2 w-56 rounded-2xl border border-black/[0.08] bg-white p-1.5 shadow-xl">
                  {(
                    [
                      {
                        id: "makkah",
                        name: "Makkah",
                        sub: "Near Masjid Al-Haram",
                      },
                      {
                        id: "madinah",
                        name: "Madinah",
                        sub: "Near Masjid an-Nabawi",
                      },
                    ] as const
                  ).map((c) => {
                    const active = selectedCity === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedCity(c.id);
                          setCityMenuOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition",
                          active
                            ? "bg-[#FCEADE] text-[#D9540F]"
                            : "text-[#0E1726] hover:bg-[#FAF8F5]"
                        )}
                      >
                        <div>
                          <p className="text-xs font-extrabold">{c.name}</p>
                          <p className="text-[10.5px] opacity-75">{c.sub}</p>
                        </div>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#D9540F]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Center: Desktop Search Bar */}
        <form
          onSubmit={handleSearch}
          className="relative hidden max-w-md flex-1 lg:block"
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Biryani, Madinah Tea, Ajwa Dates..."
            className="w-full rounded-full bg-[#F5F3F0] py-2 pl-10 pr-4 text-sm text-[#0E1726] outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-[#D9540F]/50"
          />
        </form>

        {/* Right: Desktop Nav + Currency + Cart + NN Group Link */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="mr-2 hidden items-center gap-6 text-[13px] font-semibold text-[#4B5563] md:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "transition hover:text-[#0E1726]",
                    active && "font-bold text-[#D9540F]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open sponsorship cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0E1726] text-white transition hover:bg-[#1E293B] sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden text-xs font-bold sm:inline">Cart</span>
            {totalCartQty > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9540F] px-1 text-[10px] font-extrabold text-white ring-2 ring-white sm:static sm:ring-0">
                {totalCartQty}
              </span>
            )}
          </button>

          <Link
            href="/"
            title="Back to NN Group"
            className="hidden items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-[#4B5563] transition hover:border-black/25 hover:text-[#0E1726] xl:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> NN Group
          </Link>
        </div>
      </div>

      {/* Mobile Compact Search Strip (Flipkart / Swiggy / Blinkit Standard) */}
      <div className="border-t border-black/[0.04] px-4 py-2 lg:hidden">
        <form onSubmit={handleSearch} className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Chicken Biryani, Madinah Tea, Dates..."
            className="w-full rounded-xl bg-[#F4F2EE] py-2 pl-10 pr-4 text-base text-[#0E1726] outline-none ring-1 ring-black/[0.04] focus:bg-white focus:ring-[#D9540F]/50 sm:text-sm"
          />
        </form>
      </div>
    </header>
  );
}
