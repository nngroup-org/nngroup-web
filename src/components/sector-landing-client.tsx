"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  Compass,
  HardHat,
  Heart,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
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
import {
  EDITORIAL_EASE,
  MotionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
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

  // Real Estate Featured Properties Filter State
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

  // Madinah Al-Munawwarah Tea Service Menu Filter
  const [teaFilter, setTeaFilter] = useState<string>("All");
  const madinahItems = useMemo(
    () => [
      {
        id: "md-item-1",
        title: "Traditional Milk Tea (Spiced Chai)",
        category: "Tea & Drinks",
        badge: "Most Sponsored",
        tag: "Served Hot Near Masjid an-Nabawi",
        description:
          "Steaming cups of rich traditional milk tea infused with cardamom, prepared hygienically and served free in Madinah Al-Munawwarah.",
        image:
          "https://images.unsplash.com/photo-1762708156343-26472227daeb?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "md-item-2",
        title: "Freshly Brewed Black Tea",
        category: "Tea & Drinks",
        badge: "Daily Serving",
        tag: "Morning & Evening Tea",
        description:
          "Aromatic traditional black tea brewed fresh in certified Madinah kitchens and distributed warm after prayers around Masjid an-Nabawi.",
        image:
          "https://images.unsplash.com/photo-1652428819320-82138fbdb6c3?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "md-item-3",
        title: "Chilled Fresh Lime Juice",
        category: "Tea & Drinks",
        badge: "Cooling Relief",
        tag: "Midday Refreshment",
        description:
          "Refreshing chilled fresh lime juice served in sealed cups to relieve thirst for visitors and workers around Masjid an-Nabawi.",
        image:
          "https://plus.unsplash.com/premium_photo-1722194069219-16ec49c08625?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "md-item-4",
        title: "Chicken, Beef & Mutton Biryani + Water",
        category: "Hot Meals",
        badge: "100% Free Charity",
        tag: "Sealed Meal + Drinking Water",
        description:
          "Freshly cooked fragrant biryani meals paired with bottled drinking water, distributed free to visitors, workers, and families in Madinah.",
        image:
          "https://plus.unsplash.com/premium_photo-1694141252774-c937d97641da?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "md-item-5",
        title: "Arabic Coffee & Fresh Ajwa Dates",
        category: "Dates & Coffee",
        badge: "Madinah Special",
        tag: "Cardamom Gahwa & Ajwa Dates",
        description:
          "Traditional Arabian cardamom coffee paired with authentic Madinah Ajwa dates — an honored Sadaqah gesture around Masjid an-Nabawi.",
        image:
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "md-item-6",
        title: "Full-Day Madinah Sadaqah Drive",
        category: "Hot Meals",
        badge: "Family Dedication",
        tag: "Madinah Ground Team",
        description:
          "Complete breakfast, hot tea, chilled lime juice, and biryani distribution dedicated in the name of parents or loved ones with WhatsApp video proof.",
        image:
          "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    []
  );

  const filteredMadinahItems = useMemo(() => {
    if (teaFilter === "All") return madinahItems;
    return madinahItems.filter((item) => item.category === teaFilter);
  }, [madinahItems, teaFilter]);

  // Construction & Interior Design Portfolio Filter
  const [buildFilter, setBuildFilter] = useState<string>("All");
  const buildProjects = useMemo(
    () => [
      {
        id: "build-1",
        title: "Turnkey Structural & Villa Engineering",
        location: "Dubai & Kerala",
        category: "Civil Construction",
        badge: "Structural & MEP",
        scope: "Design + Build",
        timeline: "Milestone Tracked",
        finish: "Grade-A Civil",
        image:
          "https://plus.unsplash.com/premium_photo-1681691912442-68c4179c530c?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "build-2",
        title: "Contemporary Architectural Living Interior",
        location: "Dubai Hills & Calicut",
        category: "Luxury Interiors",
        badge: "Signature Interior",
        scope: "Full Turnkey",
        timeline: "3D Approved",
        finish: "Timber & Brass",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "build-3",
        title: "Bespoke Modular Kitchen & Oak Joinery",
        location: "UAE & Kochi",
        category: "Bespoke Kitchens",
        badge: "Custom Carpentry",
        scope: "Joinery + Stone",
        timeline: "Precision Fit",
        finish: "Quartz & Oak",
        image:
          "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "build-4",
        title: "Executive Corporate Office & Glass Fit-Out",
        location: "Business Bay, Dubai",
        category: "Commercial Fit-Out",
        badge: "Authority Approved",
        scope: "MEP + Acoustics",
        timeline: "Fast-Track B2B",
        finish: "Grade-A Office",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    []
  );

  const filteredBuildProjects = useMemo(() => {
    if (buildFilter === "All") return buildProjects;
    return buildProjects.filter((p) => p.category === buildFilter);
  }, [buildProjects, buildFilter]);

  // E-Commerce Storefront Filter & Enquiry Shortlist Drawer State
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

  const waDigits = (cms.settings.whatsapp || cms.settings.phone).replace(/[^0-9]/g, "");

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={cms.settings.phone} />

      {/* ================================================================
          BESPOKE SECTOR HERO
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#05261D] pb-12 pt-8 text-white sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
            className="relative h-full w-full"
          >
            <Image
              src={sector.hero_image}
              alt={sector.title}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-32"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#041E17] via-[#05261D]/90 to-[#05261D]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C170]/35 bg-[#E5C170]/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#E5C170] uppercase sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.2em]">
                <SectorIcon icon={sector.icon} className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{sector.eyebrow}</span>
              </div>

              <h1 className="mt-3.5 text-[28px] font-extrabold leading-[1.12] tracking-tight sm:mt-4 sm:text-5xl">
                {sector.title}
              </h1>
              <p className="mt-2.5 text-[15.5px] font-semibold text-[#F0D28C] sm:mt-3 sm:text-xl">
                {sector.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-white/80 sm:mt-4 sm:text-base">
                {sector.hero_description}
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                {slug === "madinah-tea-service" ? (
                  <>
                    <a
                      href="https://nnfoodbooking.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg sm:w-auto"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                      Sponsor on NN Food Booking
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ sector: sector.title })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#E5C170]/60 hover:bg-white/15 sm:w-auto"
                    >
                      Enquire / Dedicate Drive
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ sector: sector.title })}
                      className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold sm:w-auto"
                    >
                      {slug === "ecommerce"
                        ? "Launch Your Store / Enquire"
                        : slug === "travel-visa"
                          ? "Apply for Visa / Book Trip"
                          : slug === "real-estate"
                            ? "Book Property Consultation"
                            : slug === "construction-interior"
                              ? "Request Free Site & Design Quote"
                              : "Start Company Setup"}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <a
                      href="#division-showcase"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15 sm:w-auto"
                    >
                      {slug === "ecommerce"
                        ? "Browse Flagship Products"
                        : slug === "travel-visa"
                          ? "Explore Packages & Visas"
                          : slug === "business-setup"
                            ? "Explore Setup Solutions"
                            : slug === "construction-interior"
                              ? "Explore Design & Build Portfolio"
                              : "Browse Featured Properties"}
                    </a>
                  </>
                )}
              </div>
            </motion.div>

            {/* Right Stats Grid (or Why We Serve & Address Cards for Madinah Tea Service) */}
            {slug === "madinah-tea-service" ? (
              <StaggerContainer
                staggerDelay={0.07}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5"
              >
                {[
                  {
                    icon: Heart,
                    title: "Why We Serve",
                    text: "Offering a warm cup of tea and fresh meals to comfort visitors, pilgrims, and tireless workers in the blessed city.",
                  },
                  {
                    icon: Sparkles,
                    title: "In Loved Ones' Name",
                    text: "Dedicate your Sadaqah in the name of parents, family, or departed loved ones — honored sincerely with every serving.",
                  },
                  {
                    icon: Camera,
                    title: "100% Free & Verified",
                    text: "Distributed completely free with real-time photo and video proof sent directly to your WhatsApp.",
                  },
                  {
                    icon: MapPin,
                    title: "Serving Location",
                    text: "Around Masjid an-Nabawi, Madinah Al-Munawwarah, Kingdom of Saudi Arabia.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={item.title}>
                      <div className="h-full rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md sm:p-5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E5C170]/15 text-[#E5C170]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <p className="text-sm font-extrabold text-[#F0D28C] sm:text-[15px]">
                            {item.title}
                          </p>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                          {item.text}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            ) : (
              <StaggerContainer
                staggerDelay={0.07}
                className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-5"
              >
                {sector.stats.map((st) => (
                  <StaggerItem key={st.label}>
                    <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-md sm:p-5">
                      <p className="text-xl font-extrabold text-[#F0D28C] sm:text-3xl">
                        {st.value}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-white/75 sm:text-xs">
                        {st.label}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTOR-SPECIFIC SHOWCASES
      ================================================================ */}
      <section
        id="division-showcase"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        {/* 1. MADINAH AL-MUNAWWARAH TEA SERVICE SHOWCASE */}
        {slug === "madinah-tea-service" && (
          <div className="mb-16">
            {/* Direct NN Food Booking Verification Banner */}
            <MotionReveal className="mb-10 rounded-[24px] border border-[#E5C170]/50 bg-gradient-to-r from-[#062C22] via-[#093D2F] to-[#062C22] p-5 text-white shadow-xl sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#E5C170]/15 px-3 py-1 text-[11px] font-bold tracking-wider text-[#F0D28C] uppercase">
                    <Camera className="h-3.5 w-3.5" /> Verified Photo &amp; Video Proof on WhatsApp
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    Sponsor Tea &amp; Meals in Madinah Al-Munawwarah
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Sponsor traditional milk tea, black tea, chilled lime juice, or hot biryani
                    packs in the name of your loved ones — freshly prepared and distributed free
                    around <strong className="text-[#F0D28C]">Masjid an-Nabawi</strong> with
                    real-time WhatsApp photo &amp; video verification.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
                  <a
                    href="https://nnfoodbooking.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold sm:w-auto"
                  >
                    Visit nnfoodbooking.com <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                      "Assalamu Alaikum NN Group, I want to sponsor Tea / Meals in Madinah Al-Munawwarah."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E5C170]" /> WhatsApp Coordinator
                  </a>
                </div>
              </div>
            </MotionReveal>

            {/* Category Filter Bar */}
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                  <Coffee className="h-3.5 w-3.5" />
                  <span>MADINAH AL-MUNAWWARAH SERVING MENU</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F231D] sm:text-3xl">
                  Fresh Tea, Refreshments &amp; Charity Meals
                </h2>
              </div>

              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                {["All", "Tea & Drinks", "Hot Meals", "Dates & Coffee"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTeaFilter(cat)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                      teaFilter === cat
                        ? "bg-[#062C22] text-[#E5C170] shadow-sm"
                        : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              layout
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredMadinahItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="nn-card-hover group flex flex-col overflow-hidden rounded-[22px] border border-[#E6E0D3] bg-white shadow-sm"
                  >
                    <div className="relative h-56 w-full overflow-hidden sm:h-60">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#E5C170] px-3 py-1 text-[11px] font-bold text-[#05261D] shadow">
                        {item.badge}
                      </span>
                      <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#05261D]/85 px-3 py-1 text-[11px] font-semibold text-[#F0D28C] backdrop-blur-sm">
                        <MapPin className="h-3 w-3" /> Madinah Al-Munawwarah
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <p className="text-[11px] font-bold tracking-wider text-[#B89242] uppercase">
                        {item.tag}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#0F231D]">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#556B63]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2 border-t border-[#F0ECE2] pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiry({
                              sector: "Madinah Al-Munawwarah Tea Service",
                              subject: `${item.title} in Madinah Al-Munawwarah`,
                            })
                          }
                          className="btn-gold flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold"
                        >
                          <Heart className="h-3.5 w-3.5" /> Sponsor Now
                        </button>
                        <a
                          href="https://nnfoodbooking.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full border border-[#DDD7CA] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-bold text-[#062C22] transition hover:border-[#062C22] hover:bg-white"
                        >
                          Portal <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* 2. CONSTRUCTION & INTERIOR DESIGN PORTFOLIO SHOWCASE */}
        {slug === "construction-interior" && (
          <div className="mb-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                  <HardHat className="h-3.5 w-3.5" />
                  <span>DESIGN &amp; BUILD SHOWCASE</span>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F231D]">
                  Architectural Construction &amp; Bespoke Interior Works
                </h2>
              </div>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {[
                  "All",
                  "Civil Construction",
                  "Luxury Interiors",
                  "Bespoke Kitchens",
                  "Commercial Fit-Out",
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setBuildFilter(cat)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                      buildFilter === cat
                        ? "bg-[#062C22] text-[#E5C170] shadow-sm"
                        : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredBuildProjects.map((project) => (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="nn-card-hover group overflow-hidden rounded-[24px] border border-[#E6E0D3] bg-white shadow-sm"
                  >
                    <div className="relative h-64 w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#E5C170] px-3 py-1 text-xs font-bold text-[#062C22]">
                        {project.badge}
                      </span>
                      <span className="absolute right-4 top-4 rounded-full bg-[#062C22]/90 px-3 py-1 text-xs font-bold text-[#F0D28C] backdrop-blur-sm">
                        {project.category}
                      </span>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0D28C]">
                          <MapPin className="h-3.5 w-3.5" /> {project.location}
                        </p>
                        <h3 className="mt-0.5 text-xl font-bold">{project.title}</h3>
                      </div>
                    </div>

                    <div className="p-4 sm:p-6">
                      <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FAF9F6] p-2.5 text-center text-[11px] font-semibold text-[#2C413A] sm:gap-2 sm:p-3 sm:text-xs">
                        <div className="flex flex-col items-center justify-center gap-1 px-1 sm:flex-row sm:gap-1.5">
                          <Compass className="h-4 w-4 shrink-0 text-[#0F523F]" />
                          <span className="leading-tight">{project.scope}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1 border-x border-[#E6E0D3] px-1 sm:flex-row sm:gap-1.5">
                          <Ruler className="h-4 w-4 shrink-0 text-[#0F523F]" />
                          <span className="leading-tight">{project.timeline}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1 px-1 sm:flex-row sm:gap-1.5">
                          <Layers className="h-4 w-4 shrink-0 text-[#0F523F]" />
                          <span className="leading-tight">{project.finish}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openEnquiry({
                            sector: "Construction & Interior Design",
                            subject: `${project.title} (${project.category})`,
                          })
                        }
                        className="btn-gold mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                      >
                        Request Site Visit &amp; 3D Proposal <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* 3. E-COMMERCE SECTOR: CURATED PRODUCT DISPLAY */}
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

            <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProductCategory(cat)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                    productCategory === cat
                      ? "bg-[#062C22] text-[#E5C170] shadow-sm"
                      : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="nn-card-hover group flex flex-col overflow-hidden rounded-[22px] border border-[#E6E0D3] bg-white shadow-sm"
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
                    <h3 className="mt-1 text-lg font-bold text-[#0F231D]">{product.name}</h3>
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

        {/* 4. TRAVEL & VISA SECTOR: CURATED PACKAGES & VISA DESK */}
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
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {["All", "Holiday Package", "Visa Service", "Umrah & Pilgrimage"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTravelFilter(cat)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                      travelFilter === cat
                        ? "bg-[#062C22] text-[#E5C170]"
                        : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredTravel.map((pkg) => (
                <div
                  key={pkg.id}
                  className="nn-card-hover group overflow-hidden rounded-[24px] border border-[#E6E0D3] bg-white shadow-sm"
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
                        <li key={inc} className="flex items-start gap-2 text-sm text-[#2C413A]">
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

        {/* 5. REAL ESTATE SECTOR: CURATED LUXURY PROPERTY SHOWCASE */}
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
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {["All", "Luxury Villas", "Apartments", "Off-Plan", "Commercial"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPropertyFilter(cat)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                      propertyFilter === cat
                        ? "bg-[#062C22] text-[#E5C170]"
                        : "border border-[#DDD7CA] bg-white text-[#2C413A] hover:border-[#062C22]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="nn-card-hover group overflow-hidden rounded-[24px] border border-[#E6E0D3] bg-white shadow-sm"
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

                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FAF9F6] p-2.5 text-center text-[11px] font-semibold text-[#2C413A] sm:gap-2 sm:p-3 sm:text-xs">
                      <div className="flex flex-col items-center justify-center gap-1 px-1 sm:flex-row sm:gap-1.5">
                        <BedDouble className="h-4 w-4 shrink-0 text-[#0F523F]" />
                        <span className="leading-tight">{prop.beds}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-1 border-x border-[#E6E0D3] px-1 sm:flex-row sm:gap-1.5">
                        <Bath className="h-4 w-4 shrink-0 text-[#0F523F]" />
                        <span className="leading-tight">{prop.baths}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-1 px-1 sm:flex-row sm:gap-1.5">
                        <Maximize2 className="h-4 w-4 shrink-0 text-[#0F523F]" />
                        <span className="leading-tight">{prop.area}</span>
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
            SERVICE PACKAGES / OFFERINGS (All 6 Sectors)
        ================================================================ */}
        <MotionReveal>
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
                  "nn-card-hover flex flex-col justify-between rounded-[20px] border p-5 sm:rounded-[24px] sm:p-7",
                  idx === 1
                    ? "border-[#062C22] bg-[#062C22] text-white shadow-2xl"
                    : "border-[#E6E0D3] bg-white text-[#0F231D] shadow-sm"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-bold sm:text-xl">{offering.title}</h3>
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
                  {slug === "madinah-tea-service" ? "Sponsor / Enquire" : "Request Consultation"}{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* ================================================================
            HOW IT WORKS (4-STEP EXECUTION PROCESS)
        ================================================================ */}
        <MotionReveal className="mt-14 sm:mt-20">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
            <span className="h-[1.5px] w-6 bg-[#D4AF61]" />
            <span>EXECUTION ROADMAP</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F231D] sm:text-3xl">
            How We Deliver Results
          </h2>

          <StaggerContainer
            staggerDelay={0.07}
            className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          >
            {sector.process.map((step) => (
              <StaggerItem key={step.step}>
                <div className="nn-card-hover flex h-full items-start gap-3.5 rounded-2xl border border-[#E6E0D3] bg-white p-4 sm:block sm:p-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062C22] text-sm font-extrabold text-[#E5C170]">
                    {step.step}
                  </span>
                  <div className="min-w-0 sm:mt-4">
                    <h3 className="text-[15px] font-bold text-[#0F231D] sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#556B63] sm:mt-2 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </MotionReveal>

        {/* ================================================================
            HIGHLIGHTS + ANIMATED FAQS
        ================================================================ */}
        <MotionReveal className="mt-14 grid grid-cols-1 gap-8 sm:mt-20 sm:gap-10 lg:grid-cols-12">
          <div className="rounded-[20px] border border-[#E6E0D3] bg-white p-5 sm:rounded-[24px] sm:p-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>KEY CAPABILITIES</span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0F231D]">Why Choose NN Group</h3>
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
                        "h-4 w-4 shrink-0 text-[#062C22] transition-transform duration-200",
                        openFaq === idx && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#F0ECE2] px-5 py-4 text-sm leading-relaxed text-[#556B63]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        {/* ================================================================
            EXPLORE OTHER NN GROUP SECTORS
        ================================================================ */}
        <MotionReveal className="mt-14 border-t border-[#E6E0D3] pt-10 sm:mt-20 sm:pt-14">
          <h3 className="text-lg font-extrabold text-[#0F231D] sm:text-xl">
            Explore Other NN Group Sectors
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {otherSectors.map((other) => (
              <Link
                key={other.id}
                href={`/sectors/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#E6E0D3] bg-white p-4 transition active:scale-[0.99] hover:-translate-y-0.5 hover:border-[#062C22] hover:shadow-md sm:p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062C22]/5 text-[#062C22] transition group-hover:bg-[#062C22] group-hover:text-[#E5C170]">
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
        </MotionReveal>
      </section>

      <CtaBanner settings={cms.settings} defaultSector={sector.title} />
      <Footer settings={cms.settings} />

      {/* ================================================================
          E-COMMERCE SLIDE-OVER ENQUIRY SHORTLIST DRAWER
      ================================================================ */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl"
            >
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
