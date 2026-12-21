"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { useCMSData } from "@/hooks/use-cms";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaBanner } from "@/components/cta-banner";
import { SectorIcon } from "@/components/sector-icon";
import { useEnquiryModal } from "@/components/providers";
import { cn } from "@/lib/utils";
import type { CMSStorePayload, EcommerceProduct, SectorSlug } from "@/types/cms";

interface SectorLandingClientProps {
  slug: SectorSlug;
  initialData: CMSStorePayload;
}

export function SectorLandingClient({ slug, initialData }: SectorLandingClientProps) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;
  const { openEnquiry } = useEnquiryModal();

  const sector = cms.sectors.find((s) => s.slug === slug) || cms.sectors[0];
  const otherSectors = cms.sectors.filter((s) => s.slug !== sector.slug);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Travel & Visa Category Filter State
  const [travelFilter, setTravelFilter] = useState<string>("All");
  const filteredTravel = useMemo(() => {
    if (travelFilter === "All") return cms.travelPackages;
    return cms.travelPackages.filter((t) => t.category === travelFilter);
  }, [cms.travelPackages, travelFilter]);

  // Real Estate Featured Properties Filter State (No currency/price display)
  const [propertyFilter, setPropertyFilter] = useState<string>("All");
  const featuredProperties = useMemo(
    () => [
      {
        id: "prop-1",
        title: "Emerald Bay Waterfront Residence",
        location: "Dubai Marina, UAE",
        category: "Apartments",
        yield: "High Yield",
        badge: "Golden Visa Eligible",
        beds: "2 Bed",
        baths: "3 Bath",
        area: "1,480 sq.ft",
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "prop-2",
        title: "Dubai Hills Signature Garden Villa",
        location: "Dubai Hills Estate, UAE",
        category: "Luxury Villas",
        yield: "Prime Family Living",
        badge: "Ready to Move",
        beds: "5 Bed",
        baths: "6 Bath",
        area: "4,920 sq.ft",
        image:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "prop-3",
        title: "Business Bay Executive Sky Suites",
        location: "Business Bay, Dubai",
        category: "Off-Plan",
        yield: "Flexible Plan",
        badge: "New Launch",
        beds: "1 Bed",
        baths: "2 Bath",
        area: "840 sq.ft",
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "prop-4",
        title: "Grade-A Corporate Floor & Showrooms",
        location: "DIFC Corridor, Dubai",
        category: "Commercial",
        yield: "Corporate Hub",
        badge: "Prime Commercial",
        beds: "Fitted",
        baths: "4 Washrooms",
        area: "2,650 sq.ft",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    []
  );

  const filteredProperties = useMemo(() => {
    if (propertyFilter === "All") return featuredProperties;
    return featuredProperties.filter((p) => p.category === propertyFilter);
  }, [featuredProperties, propertyFilter]);

  // E-Commerce Storefront Filter & Enquiry Shortlist Drawer State (No prices)
  const [productCategory, setProductCategory] = useState<string>("All");
  const [cart, setCart] = useState<{ product: EcommerceProduct; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const productCategories = useMemo(() => {
    const cats = Array.from(new Set(cms.products.map((p) => p.category)));
    return ["All", ...cats];
  }, [cms.products]);

  const filteredProducts = useMemo(() => {
    if (productCategory === "All") return cms.products;
    return cms.products.filter((p) => p.category === productCategory);
  }, [cms.products, productCategory]);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const addToCart = (product: EcommerceProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={cms.settings.phone} />

      {/* ================================================================
          BESPOKE SECTOR HERO
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#05261D] pb-16 pt-12 text-white lg:pb-24 lg:pt-16">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={sector.hero_image}
            alt={sector.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041E17] via-[#05261D]/90 to-[#05261D]/65" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C170]/35 bg-[#E5C170]/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                <SectorIcon icon={sector.icon} className="h-3.5 w-3.5" />
                <span>{sector.eyebrow}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                {sector.title}
              </h1>
              <p className="mt-3 text-lg font-semibold text-[#F0D28C] sm:text-xl">
                {sector.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {sector.hero_description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openEnquiry({ sector: sector.title })}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
                >
                  {slug === "ecommerce"
                    ? "Launch Your Store / Enquire"
                    : slug === "travel-visa"
                      ? "Apply for Visa / Book Trip"
                      : slug === "real-estate"
                        ? "Book Property Consultation"
                        : "Start Company Setup"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="#division-showcase"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  {slug === "ecommerce"
                    ? "Browse Flagship Products"
                    : slug === "travel-visa"
                      ? "Explore Packages & Visas"
                      : slug === "business-setup"
                        ? "Explore Setup Solutions"
                        : "Browse Featured Properties"}
                </a>
              </div>
            </div>

            {/* Right Stats Grid */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
              {sector.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
                >
                  <p className="text-2xl font-extrabold text-[#F0D28C] sm:text-3xl">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-white/75">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTOR-SPECIFIC SHOWCASES (NO CURRENCY PRICES — PURE SHOWCASE)
      ================================================================ */}
      <section
        id="division-showcase"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        {/* 1. E-COMMERCE SECTOR: CURATED PRODUCT DISPLAY */}
        {slug === "ecommerce" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                  <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
                  <span>NN GROUP CURATED SHOWCASE</span>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
                  Flagship Products Ready for Retail &amp; Wholesale
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="btn-emerald inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-bold sm:self-auto"
              >
                <ShoppingBag className="h-4 w-4 text-[#E5C170]" />
                Enquiry Shortlist ({cartCount})
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProductCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-bold transition",
                    productCategory === cat
                      ? "bg-[#062C22] text-[#E5C170] shadow-sm"
                      : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid (Photos, Ratings & Specs — Zero Currency Prices) */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6E0D3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-[#F4F2EC]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#062C22] px-3 py-1 text-[11px] font-bold text-[#F0D28C] shadow">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#0F231D] shadow-sm">
                      <Star className="h-3.5 w-3.5 fill-[#E5C170] text-[#E5C170]" />
                      {product.rating} ({product.reviews_count})
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold tracking-wider text-[#B89242] uppercase">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#0F231D]">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#556B63]">
                      {product.short_description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F0ECE2] pt-4">
                      <span className="text-xs font-semibold text-[#0F523F]">
                        Available · GCC &amp; Asia
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add to Shortlist
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. TRAVEL & VISA SECTOR: CURATED PACKAGES & VISA DESK */}
        {slug === "travel-visa" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                  <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
                  <span>CURATED PACKAGES &amp; EXPRESS VISAS</span>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
                  Handpicked Destinations &amp; Priority Visa Processing
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Holiday Package", "Visa Service", "Umrah & Pilgrimage"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTravelFilter(cat)}
                      className={cn(
                        "rounded-full px-4 py-2 text-xs font-bold transition",
                        travelFilter === cat
                          ? "bg-[#062C22] text-[#E5C170]"
                          : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredTravel.map((pkg) => (
                <div
                  key={pkg.id}
                  className="group overflow-hidden rounded-[24px] border border-[#E6E0D3] bg-white shadow-sm transition hover:shadow-xl"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    {pkg.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#E5C170] px-3 py-1 text-xs font-bold text-[#062C22]">
                        {pkg.badge}
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0D28C]">
                        <MapPin className="h-3.5 w-3.5" /> {pkg.destination}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold">{pkg.title}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#556B63]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#0F523F]" /> {pkg.duration}
                      </span>
                      <span className="rounded-full bg-[#F4F2EC] px-2.5 py-0.5 text-[#062C22]">
                        {pkg.category}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {pkg.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-sm text-[#2C413A]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F523F]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          sector: "Travel, Visa & Tourism",
                          subject: `${pkg.title} (${pkg.destination})`,
                        })
                      }
                      className="btn-gold mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                    >
                      Enquire &amp; Customize <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. REAL ESTATE SECTOR: CURATED LUXURY PROPERTY SHOWCASE */}
        {slug === "real-estate" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>CURATED PROPERTY PORTFOLIO</span>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
                  Featured Luxury Residences &amp; Commercial Spaces
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Luxury Villas", "Apartments", "Off-Plan", "Commercial"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPropertyFilter(cat)}
                      className={cn(
                        "rounded-full px-4 py-2 text-xs font-bold transition",
                        propertyFilter === cat
                          ? "bg-[#062C22] text-[#E5C170]"
                          : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="group overflow-hidden rounded-[24px] border border-[#E6E0D3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={prop.image}
                      alt={prop.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#E5C170] px-3 py-1 text-xs font-bold text-[#062C22]">
                      {prop.badge}
                    </span>
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#062C22]/90 px-3 py-1 text-xs font-bold text-[#F0D28C]">
                      <TrendingUp className="h-3.5 w-3.5" /> {prop.yield}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0D28C]">
                        <MapPin className="h-3.5 w-3.5" /> {prop.location}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold">{prop.title}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF9F6] p-3 text-center text-xs font-semibold text-[#2C413A]">
                      <div className="flex items-center justify-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-[#0F523F]" />
                        <span>{prop.beds}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 border-x border-[#E6E0D3]">
                        <Bath className="h-4 w-4 text-[#0F523F]" />
                        <span>{prop.baths}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5">
                        <Maximize2 className="h-4 w-4 text-[#0F523F]" />
                        <span>{prop.area}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          sector: "Real Estate & Properties",
                          subject: `${prop.title} (${prop.location})`,
                        })
                      }
                      className="btn-gold mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                    >
                      Book Private Viewing / Floor Plan <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            SERVICE PACKAGES / OFFERINGS (All 4 Sectors — Clean No-Price Cards)
        ================================================================ */}
        <div>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
              <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
              <span>SOLUTIONS &amp; PROGRAMS</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
              Tailored {sector.short_title} Programs
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {sector.offerings.map((offering, idx) => (
              <div
                key={offering.id}
                className={cn(
                  "flex flex-col justify-between rounded-[24px] border p-7 transition",
                  idx === 1
                    ? "border-[#062C22] bg-[#062C22] text-white shadow-2xl"
                    : "border-[#E6E0D3] bg-white text-[#0F231D] shadow-sm"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">{offering.title}</h3>
                    {offering.badge && (
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-3 py-1 text-[11px] font-bold",
                          idx === 1
                            ? "bg-[#E5C170] text-[#062C22]"
                            : "bg-[#062C22]/10 text-[#062C22]"
                        )}
                      >
                        {offering.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      idx === 1 ? "text-white/75" : "text-[#556B63]"
                    )}
                  >
                    {offering.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                    {offering.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            idx === 1 ? "text-[#E5C170]" : "text-[#0F523F]"
                          )}
                        />
                        <span className={idx === 1 ? "text-white/90" : "text-[#2C413A]"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      sector: sector.title,
                      subject: offering.title,
                    })
                  }
                  className={cn(
                    "mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition",
                    idx === 1 ? "btn-gold" : "btn-emerald"
                  )}
                >
                  Request Consultation <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================
            HOW IT WORKS (4-STEP EXECUTION PROCESS)
        ================================================================ */}
        <div className="mt-20">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
            <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
            <span>EXECUTION ROADMAP</span>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
            How We Deliver Results
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sector.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#E6E0D3] bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#062C22] text-sm font-extrabold text-[#E5C170]">
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0F231D]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#556B63]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================
            HIGHLIGHTS + FAQS
        ================================================================ */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="rounded-[24px] border border-[#E6E0D3] bg-white p-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>KEY CAPABILITIES</span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0F231D]">
              Why Choose NN Group
            </h3>
            <ul className="mt-5 space-y-3">
              {sector.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#2C413A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F523F]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
              <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0F231D]">
              Common Questions About {sector.short_title}
            </h3>
            <div className="mt-5 space-y-3">
              {sector.faqs.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#E6E0D3] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0F231D]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-[#062C22] transition-transform",
                        openFaq === idx && "rotate-180"
                      )}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="border-t border-[#F0ECE2] px-5 py-4 text-sm leading-relaxed text-[#556B63]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================
            EXPLORE OTHER NN GROUP SECTORS
        ================================================================ */}
        <div className="mt-20 border-t border-[#E6E0D3] pt-14">
          <h3 className="text-xl font-extrabold text-[#0F231D]">
            Explore Other NN Group Sectors
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherSectors.map((other) => (
              <Link
                key={other.id}
                href={`/sectors/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#E6E0D3] bg-white p-5 transition hover:border-[#062C22] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062C22]/5 text-[#062C22] group-hover:bg-[#062C22] group-hover:text-[#E5C170]">
                    <SectorIcon icon={other.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F231D]">{other.short_title}</p>
                    <p className="text-xs text-[#556B63]">Open sector page →</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#062C22] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner settings={cms.settings} defaultSector={sector.title} />
      <Footer settings={cms.settings} />

      {/* ================================================================
          E-COMMERCE SLIDE-OVER ENQUIRY SHORTLIST DRAWER (No prices)
      ================================================================ */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl">
            <div className="flex items-center justify-between bg-[#062C22] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5C170]" />
                <h3 className="text-base font-bold">Product Shortlist ({cartCount})</h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#C2BCB0]" />
                  <p className="mt-3 text-sm font-semibold text-[#2C413A]">
                    Your shortlist is currently empty.
                  </p>
                  <p className="mt-1 text-xs text-[#556B63]">
                    Add products to request regional pricing and availability.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#E6E0D3] bg-white p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F4F2EC]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#0F231D]">{product.name}</p>
                        <p className="text-xs font-medium text-[#556B63]">{product.category}</p>
                        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#DDD7CA] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, -1)}
                            className="p-0.5 text-[#062C22]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, 1)}
                            className="p-0.5 text-[#062C22]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#E6E0D3] bg-white p-5">
                <p className="text-xs text-[#556B63]">
                  Submit your shortlist to receive tailored regional pricing for your country.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const summary = cart
                      .map((c) => `${c.qty}x ${c.product.name}`)
                      .join(", ");
                    setCartOpen(false);
                    openEnquiry({
                      sector: "E-Commerce Solutions",
                      subject: `Product Enquiry: ${summary}`,
                    });
                  }}
                  className="btn-gold mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                >
                  Request Regional Quote <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
