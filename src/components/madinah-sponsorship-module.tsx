"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Coffee,
  Globe,
  Heart,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import {
  CHARITY_INTENTIONS,
  HOLY_CITIES,
  MADINAH_CATALOG,
  SPONSORSHIP_CURRENCIES,
  formatSponsorshipPrice,
  type SponsorshipCurrencyCode,
  type SponsorshipItem,
} from "@/lib/madinah-catalog";
import { useCMSData, useSubmitEnquiry } from "@/hooks/use-cms";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/cms";

interface CartLine {
  item: SponsorshipItem;
  qty: number;
}

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export function MadinahSponsorshipModule({ settings }: { settings: SiteSettings }) {
  const { data: cms } = useCMSData();
  const [currency, setCurrency] = useState<SponsorshipCurrencyCode>("INR");

  // Live catalog synced with /admin/madinah (falls back seamlessly to default catalog)
  const liveCatalog: SponsorshipItem[] = useMemo(() => {
    if (cms?.madinahItems && cms.madinahItems.length > 0) {
      return cms.madinahItems
        .filter((i) => i.active !== false)
        .map((i) => ({
          id: i.id,
          name: i.name,
          subtitle: i.subtitle,
          category: i.category,
          priceInInr: Number(i.price_inr),
          image: i.image,
          badge: i.badge,
          presets: i.presets && i.presets.length > 0 ? i.presets : [1, 10, 20, 50, 100],
        }));
    }
    return MADINAH_CATALOG;
  }, [cms?.madinahItems]);
  const [selectedCity, setSelectedCity] = useState<"madinah" | "makkah">("madinah");
  const [selectedIntention, setSelectedIntention] = useState<string>("For my parents");
  const [dedicationName, setDedicationName] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Per-card quantity selection state
  const [cardQtys, setCardQtys] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    MADINAH_CATALOG.forEach((i) => {
      initial[i.id] = i.id.startsWith("tea") || i.id === "fresh-lime" ? 10 : 1;
    });
    return initial;
  });

  // Shopping Cart & Checkout Drawer
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Checkout Donor Form
  const [donorName, setDonorName] = useState("");
  const [donorWhatsapp, setDonorWhatsapp] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [orderComplete, setOrderComplete] = useState<{
    summary: string;
    totalFormatted: string;
    cityLabel: string;
  } | null>(null);

  const enquiryMutation = useSubmitEnquiry();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return liveCatalog;
    return liveCatalog.filter((item) => item.category === activeCategory);
  }, [activeCategory, liveCatalog]);

  const totalCartItems = cart.reduce((sum, l) => sum + l.qty, 0);
  const totalInr = cart.reduce((sum, l) => sum + l.item.priceInInr * l.qty, 0);

  const cityObj = HOLY_CITIES.find((c) => c.id === selectedCity) || HOLY_CITIES[0];

  const setItemQty = (id: string, next: number) => {
    setCardQtys((prev) => ({ ...prev, [id]: Math.max(1, Math.min(5000, next)) }));
  };

  const addToCart = (item: SponsorshipItem, openDrawer = false) => {
    const qty = cardQtys[item.id] || 1;
    setCart((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + qty } : l
        );
      }
      return [...prev, { item, qty }];
    });
    setOrderComplete(null);
    if (openDrawer) setCartOpen(true);
  };

  const updateCartLine = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const removeCartLine = (id: string) => {
    setCart((prev) => prev.filter((l) => l.item.id !== id));
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemList = cart
      .map(
        (l) =>
          `${l.qty}x ${l.item.name} (${formatSponsorshipPrice(l.item.priceInInr * l.qty, currency)})`
      )
      .join(" | ");
    const grandTotal = formatSponsorshipPrice(totalInr, currency);

    const fullMessage = [
      `City: ${cityObj.name}`,
      `Intention: ${selectedIntention}`,
      dedicationName ? `Dedication: ${dedicationName}` : null,
      `Items: ${itemList}`,
      `Estimated Total: ${grandTotal}`,
    ]
      .filter(Boolean)
      .join(" • ");

    try {
      await enquiryMutation.mutateAsync({
        full_name: donorName,
        email: donorEmail || "donor@nngroup.com",
        phone: donorWhatsapp,
        sector: "Tea for Madinah (Food Sponsorship)",
        country: "Saudi Arabia",
        message: fullMessage,
        source: "madinah-ecommerce-module",
      });

      setOrderComplete({
        summary: itemList,
        totalFormatted: grandTotal,
        cityLabel: cityObj.name,
      });
      setCart([]);
    } catch {
      // Handled by enquiryMutation.error
    }
  };

  const whatsappConfirmUrl = orderComplete
    ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
        `Assalamu Alaikum NN Group,\n\nI just placed a Charity Sponsorship:\n• City: ${orderComplete.cityLabel}\n• Intention: ${selectedIntention}${
          dedicationName ? `\n• In Name Of: ${dedicationName}` : ""
        }\n• Order: ${orderComplete.summary}\n• Total: ${orderComplete.totalFormatted}\n\nPlease share payment link & WhatsApp distribution proof.`
      )}`
    : "#";

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#141A17]">
      {/* ================================================================
          STANDALONE MINIMAL E-COMMERCE HEADER
      ================================================================ */}
      <header className="sticky top-0 z-40 border-b border-[#E8E2D6] bg-[#FAF8F3]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] bg-white px-3 py-1.5 text-xs font-semibold text-[#3D4742] transition hover:border-[#0B3529] hover:text-[#0B3529]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">NN Group</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/images/logo.png"
                  alt="NN Group Tea for Madinah"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </div>
              <div className="leading-none">
                <p className="text-sm font-extrabold tracking-tight text-[#0B3529]">
                  Tea for Madinah
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#9B7530] uppercase">
                  Makkah &amp; Madinah Sponsorship
                </p>
              </div>
            </div>
          </div>

          {/* Center Minimal Links */}
          <nav className="hidden items-center gap-6 text-xs font-semibold text-[#4B5751] md:flex">
            <a href="#catalog" className="transition hover:text-[#0B3529]">
              Sponsor Catalog
            </a>
            <a href="#city-intention" className="transition hover:text-[#0B3529]">
              City &amp; Intention
            </a>
            <a href="#how-it-works" className="transition hover:text-[#0B3529]">
              How It Works
            </a>
            <a href="#blessing" className="transition hover:text-[#0B3529]">
              Our Mission
            </a>
          </nav>

          {/* Right: Currency Selector + Sponsorship Cart Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative inline-flex items-center rounded-full border border-[#DFD8CA] bg-white px-2.5 py-1.5">
              <Globe className="mr-1.5 h-3.5 w-3.5 text-[#9B7530]" />
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as SponsorshipCurrencyCode)}
                className="bg-transparent text-xs font-bold text-[#141A17] outline-none"
              >
                {Object.values(SPONSORSHIP_CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full bg-[#0B3529] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#114939]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E5C170]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E5C170] px-1 text-[11px] font-extrabold text-[#0B3529]">
                {totalCartItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          SERENE EDITORIAL HERO (Sacred Emerald & Silk Ivory)
      ================================================================ */}
      <section className="relative overflow-hidden border-b border-[#E8E2D6] bg-[#FAF8F3] py-14 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1800&q=85"
            alt="Masjid an-Nabawi Madinah Al-Munawwarah"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F3]/80 via-[#FAF8F3]/65 to-[#FAF8F3]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C99B47]/35 bg-white/85 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#0B3529] uppercase shadow-xs backdrop-blur-sm">
              <Coffee className="h-3.5 w-3.5 text-[#C99B47]" />
              Makkah &amp; Madinah Charity Sponsorship
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0B3529] sm:text-5xl lg:text-[56px]">
              Sponsor a Meal or Tea in the Name of{" "}
              <span className="text-[#B88632]">Your Loved Ones.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl rounded-2xl border border-[#E6DFD2] bg-white/80 px-6 py-4 text-sm leading-relaxed text-[#3D4742] shadow-xs backdrop-blur-md sm:text-base">
              &ldquo;Feeding the hungry and providing water to the thirsty is the most noble
              act of charity. We deliver every sponsored tea and freshly cooked meal directly
              to pilgrims and those in need.&rdquo;
            </p>

            {/* Quick Holy City Toggle */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#6A756F] uppercase">
                Select City:
              </span>
              <div className="inline-flex rounded-full border border-[#DFD8CA] bg-white p-1 shadow-xs">
                {HOLY_CITIES.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCity(city.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition",
                      selectedCity === city.id
                        ? "bg-[#0B3529] text-[#F0D28C] shadow-sm"
                        : "text-[#4B5751] hover:text-[#0B3529]"
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {city.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3529] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#114939]"
              >
                Sponsor Tea &amp; Meals <ArrowUpRight className="h-4 w-4 text-[#E5C170]" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCD4C6] bg-white px-6 py-3.5 text-sm font-semibold text-[#141A17] transition hover:border-[#0B3529]"
              >
                How It Works
              </a>
            </div>

            {/* Clean Impact Stats */}
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#E6DFD2] pt-7">
              <div>
                <p className="text-2xl font-extrabold text-[#0B3529] sm:text-3xl">48,290+</p>
                <p className="mt-1 text-xs font-medium text-[#5E6A64]">Meals Distributed</p>
              </div>
              <div className="border-x border-[#E6DFD2] px-2">
                <p className="text-2xl font-extrabold text-[#0B3529] sm:text-3xl">125,400+</p>
                <p className="mt-1 text-xs font-medium text-[#5E6A64]">Tea &amp; Drinks Served</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#B88632] sm:text-3xl">100%</p>
                <p className="mt-1 text-xs font-medium text-[#5E6A64]">Free Charity Guarantee</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          3 MINIMALIST TRUST PILLARS
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "100% Free Distribution",
              desc: "Every cup of tea, drink, and meal box is distributed completely free to pilgrims, visitors, and families around Makkah & Madinah.",
            },
            {
              icon: Utensils,
              title: "Freshly Prepared Daily",
              desc: "Aromatic Chicken, Beef, and Mutton Biryani, traditional milk & black tea, fresh lime, and Madinah Ajwa dates prepared fresh every day.",
            },
            {
              icon: Camera,
              title: "Real-Time WhatsApp Proof",
              desc: "Receive real-time photos and video confirmation of your sponsored distribution directly on your WhatsApp number.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[24px] border border-[#E8E2D6] bg-white p-6 shadow-xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3529]/8 text-[#0B3529]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-extrabold text-[#0B3529]">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6660]">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          E-COMMERCE SPONSORSHIP CATALOG (Interactive Qty + Multi-Currency)
      ================================================================ */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#9B7530] uppercase">
              SPONSORSHIP CATALOG
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B3529] sm:text-4xl">
              Choose Your Charity Sponsorship
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5A6660]">
              Select your preferred quantity below for{" "}
              <span className="font-bold text-[#0B3529]">{cityObj.name}</span>. Switch
              currency anytime from the top bar.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {["All", "Beverages & Tea", "Biryani Meals", "Dates & Full-Day"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-bold transition",
                  activeCategory === cat
                    ? "bg-[#0B3529] text-[#F0D28C]"
                    : "border border-[#DFD8CA] bg-white text-[#4B5751] hover:border-[#0B3529]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Clean Minimal E-Commerce Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const qty = cardQtys[item.id] || 1;
            const unitFormatted = formatSponsorshipPrice(item.priceInInr, currency);
            const totalFormatted = formatSponsorshipPrice(item.priceInInr * qty, currency);

            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E8E2D6] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Product Photography */}
                <div className="relative h-56 w-full overflow-hidden bg-[#F1ECE2]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B3529]/92 px-3 py-1 text-[11px] font-bold text-[#F0D28C] backdrop-blur-sm">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#0B3529] shadow-xs">
                    {unitFormatted} / unit
                  </span>
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#9B7530] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0B3529]">{item.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A6660]">
                    {item.subtitle}
                  </p>

                  {/* Quantity Selector Panel */}
                  <div className="mt-4 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F3] p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#5A6660]">
                      <span>Select Quantity ({qty})</span>
                      <span className="font-bold text-[#0B3529]">{unitFormatted} each</span>
                    </div>

                    {/* Preset Pills (1, 10, 20, 50, 100) */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.presets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setItemQty(item.id, preset)}
                          className={cn(
                            "rounded-lg px-2.5 py-1 text-xs font-bold transition",
                            qty === preset
                              ? "bg-[#0B3529] text-[#F0D28C]"
                              : "border border-[#E2DACD] bg-white text-[#3D4742] hover:border-[#0B3529]"
                          )}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    {/* Custom Stepper */}
                    <div className="mt-3 flex items-center justify-between border-t border-[#EBE4D8] pt-2.5">
                      <span className="text-[11px] font-semibold text-[#5A6660]">
                        Custom Qty
                      </span>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD8CA] bg-white px-2 py-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setItemQty(item.id, qty - 1)}
                          className="p-1 text-[#0B3529] hover:text-[#9B7530]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={qty}
                          onChange={(e) => setItemQty(item.id, Number(e.target.value) || 1)}
                          className="w-12 text-center text-xs font-extrabold text-[#0B3529] outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setItemQty(item.id, qty + 1)}
                          className="p-1 text-[#0B3529] hover:text-[#9B7530]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live Total + Action Buttons */}
                  <div className="mt-4 flex items-end justify-between gap-2 pt-1">
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-[#7A847E] uppercase">
                        Total Amount
                      </p>
                      <p className="text-xl font-extrabold text-[#0B3529]">{totalFormatted}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(item, false)}
                        className="rounded-full border border-[#0B3529]/25 bg-white px-3.5 py-2.5 text-xs font-bold text-[#0B3529] transition hover:border-[#0B3529]"
                      >
                        + Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(item, true)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3529] px-4 py-2.5 text-xs font-bold text-[#F0D28C] transition hover:bg-[#114939]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Order Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          HOLY CITY & INTENTION (NIYYAH) SELECTION
      ================================================================ */}
      <section id="city-intention" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#E8E2D6] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
          {/* Left: Holy City Selection */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#9B7530] uppercase">
              01 · Holy City Selection
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0B3529]">
              Where Should Your Charity Be Distributed?
            </h3>
            <p className="mt-2 text-sm text-[#5A6660]">
              Our dedicated distribution teams operate daily near both Holy Sanctuaries.
            </p>

            <div className="mt-5 space-y-3">
              {HOLY_CITIES.map((city) => {
                const active = selectedCity === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCity(city.id)}
                    className={cn(
                      "flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition",
                      active
                        ? "border-[#0B3529] bg-[#0B3529]/5 ring-1 ring-[#0B3529]"
                        : "border-[#E6DFD3] bg-[#FAF8F3] hover:border-[#0B3529]/40"
                    )}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0B3529]">{city.name}</p>
                      <p className="mt-1 text-xs text-[#5A6660]">{city.subtitle}</p>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                        active
                          ? "border-[#0B3529] bg-[#0B3529] text-[#F0D28C]"
                          : "border-[#C9C2B4] bg-white"
                      )}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Purpose / Intention (Niyyah) */}
          <div className="border-t border-[#EFEAE1] pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#9B7530] uppercase">
              02 · Intention of Charity (Niyyah)
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0B3529]">
              Purpose of Your Donation
            </h3>
            <p className="mt-2 text-sm text-[#5A6660]">
              Select or write your dedication so our team remembers your intention during
              distribution.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {CHARITY_INTENTIONS.map((intent) => (
                <button
                  key={intent}
                  type="button"
                  onClick={() => setSelectedIntention(intent)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-bold transition",
                    selectedIntention === intent
                      ? "bg-[#0B3529] text-[#F0D28C]"
                      : "border border-[#DFD8CA] bg-[#FAF8F3] text-[#3D4742] hover:border-[#0B3529]"
                  )}
                >
                  {intent}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-bold text-[#3D4742]">
                Optional Name / Dedication Note
              </label>
              <input
                value={dedicationName}
                onChange={(e) => setDedicationName(e.target.value)}
                placeholder="e.g. In loving memory of my father / For family wellbeing..."
                className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-4 py-3 text-sm text-[#141A17] outline-none transition focus:border-[#0B3529] focus:bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          HOW IT WORKS (4-STEP TRANSPARENT JOURNEY)
      ================================================================ */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#9B7530] uppercase">
            VERIFIED CHARITY MODEL
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0B3529]">
            100% Transparent Distribution Journey
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Choose Items & Quantity",
              desc: "Select milk tea, black tea, biryani meals, Ajwa dates, or full-day food packs in your preferred currency.",
            },
            {
              step: "02",
              title: "Set City & Intention",
              desc: "Pick Madinah Al-Munawwarah or Makkah Al-Mukarramah and add your personal Niyyah / dedication.",
            },
            {
              step: "03",
              title: "Fresh Daily Preparation",
              desc: "Our kitchen & hospitality volunteers prepare fresh meals and hot tea on the scheduled distribution day.",
            },
            {
              step: "04",
              title: "WhatsApp Photo & Video Proof",
              desc: "Receive direct visual confirmation on WhatsApp as your sponsored meals reach pilgrims and families.",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-[22px] border border-[#E8E2D6] bg-white p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B3529] text-xs font-extrabold text-[#F0D28C]">
                {s.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#0B3529]">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5A6660]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          SACRED PRAYER & BLESSING CARD
      ================================================================ */}
      <section id="blessing" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#C99B47]/45 bg-gradient-to-br from-[#08261D] via-[#0B3529] to-[#08241C] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C170]/35 bg-[#E5C170]/10 px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Prayer &amp; Blessing
          </span>
          <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
            A Prayer for the Donors &amp; Guests of the Holy Cities
          </h2>
          <p
            dir="rtl"
            className="mx-auto mt-6 max-w-3xl text-xl leading-loose font-medium text-[#F7E7C0] sm:text-2xl"
          >
            &ldquo;اللهم تقبل هذه الصدقة منا ومن أهلنا، واجعلها نوراً ومغفرةً وبركةً لا تنتهي.
            اللهم اجعل كل حبة طعام وقطرة ماء رزقاً وعافية لزوار حرميك الشريفين في مكة والمدينة،
            وأنزل السكينة على قلوبنا في الدنيا والآخرة.&rdquo;
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
            &ldquo;O Allah, accept this charity from us and our families, and make it an
            unending light, forgiveness, and blessing for the guests of Your Two Holy
            Sanctuaries in Makkah and Madinah.&rdquo;
          </p>
        </div>
      </section>

      <Footer settings={settings} />

      {/* ================================================================
          SLIDE-OVER E-COMMERCE SPONSORSHIP CART & CHECKOUT DRAWER
      ================================================================ */}
      {cartOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-[#FAF8F3] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between bg-[#0B3529] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5C170]" />
                <div>
                  <h3 className="text-base font-bold">
                    Sponsorship Cart ({totalCartItems})
                  </h3>
                  <p className="text-[11px] text-white/70">{cityObj.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {orderComplete ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0B3529]/10 text-[#0B3529]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 text-xl font-extrabold text-[#0B3529]">
                    Sponsorship Logged — JazakAllahu Khairan
                  </h4>
                  <p className="mt-2 text-sm text-[#5A6660]">
                    Our {orderComplete.cityLabel} team has received your order for{" "}
                    <span className="font-bold text-[#0B3529]">
                      {orderComplete.totalFormatted}
                    </span>
                    . Tap below to complete payment &amp; receive WhatsApp video proof.
                  </p>
                  <div className="mt-6 space-y-3">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3529] py-3.5 text-sm font-bold text-[#F0D28C] transition hover:bg-[#114939]"
                    >
                      <MessageCircle className="h-4 w-4" /> Confirm &amp; Pay via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderComplete(null);
                        setCartOpen(false);
                      }}
                      className="w-full rounded-full border border-[#DFD8CA] bg-white py-2.5 text-xs font-bold text-[#3D4742]"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center">
                  <Heart className="mx-auto h-10 w-10 text-[#C8C0B2]" />
                  <p className="mt-3 text-sm font-bold text-[#0B3529]">
                    Your sponsorship cart is empty.
                  </p>
                  <p className="mt-1 text-xs text-[#5A6660]">
                    Add tea, biryani meals, or Ajwa dates from the catalog to begin.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Active City & Intention Summary */}
                  <div className="rounded-2xl border border-[#E6DFD2] bg-white p-3.5 text-xs">
                    <p className="font-bold text-[#0B3529]">
                      Distribution City: <span className="text-[#9B7530]">{cityObj.name}</span>
                    </p>
                    <p className="mt-1 text-[#5A6660]">
                      Intention: <span className="font-semibold">{selectedIntention}</span>
                      {dedicationName ? ` · "${dedicationName}"` : ""}
                    </p>
                  </div>

                  {/* Line Items */}
                  {cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-[#E8E2D6] bg-white p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F1ECE2]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#0B3529]">{item.name}</p>
                        <p className="text-xs font-bold text-[#9B7530]">
                          {formatSponsorshipPrice(item.priceInInr * qty, currency)}
                        </p>
                        <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-[#DFD8CA] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartLine(item.id, -1)}
                            className="p-0.5 text-[#0B3529]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartLine(item.id, 1)}
                            className="p-0.5 text-[#0B3529]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCartLine(item.id)}
                        aria-label="Remove item"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}

                  {/* Donor Checkout Details */}
                  <form
                    id="madinah-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-3 border-t border-[#E8E2D6] pt-4"
                  >
                    <p className="text-xs font-extrabold tracking-wide text-[#0B3529] uppercase">
                      Donor Details (For WhatsApp Proof)
                    </p>
                    <input
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="w-full rounded-xl border border-[#DFD8CA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3529]"
                    />
                    <input
                      required
                      value={donorWhatsapp}
                      onChange={(e) => setDonorWhatsapp(e.target.value)}
                      placeholder="WhatsApp Number (with country code) *"
                      className="w-full rounded-xl border border-[#DFD8CA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3529]"
                    />
                    <input
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Email Address (optional)"
                      className="w-full rounded-xl border border-[#DFD8CA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3529]"
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Sticky Checkout Total Footer */}
            {cart.length > 0 && !orderComplete && (
              <div className="shrink-0 border-t border-[#E8E2D6] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5A6660]">
                    Total Sponsorship ({currency})
                  </span>
                  <span className="text-xl font-extrabold text-[#0B3529]">
                    {formatSponsorshipPrice(totalInr, currency)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="madinah-checkout-form"
                  disabled={enquiryMutation.isPending}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3529] py-3.5 text-sm font-bold text-[#F0D28C] transition hover:bg-[#114939] disabled:opacity-60"
                >
                  {enquiryMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Confirming...
                    </>
                  ) : (
                    <>
                      Complete Sponsorship <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
