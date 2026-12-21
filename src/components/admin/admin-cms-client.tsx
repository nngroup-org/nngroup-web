"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Database,
  Inbox,
  LayoutDashboard,
  Loader2,
  Menu,
  MessageSquareQuote,
  Plane,
  Plus,
  Save,
  Settings,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { CloudinaryUpload } from "@/components/admin/cloudinary-upload";
import {
  useCMSData,
  useDeleteInsight,
  useDeleteProduct,
  useDeleteTestimonial,
  useDeleteTravelPackage,
  useUpdateEnquiryStatus,
  useUpdateSettings,
  useUpsertInsight,
  useUpsertProduct,
  useUpsertSector,
  useUpsertTestimonial,
  useUpsertTravelPackage,
} from "@/hooks/use-cms";
import { cn, formatCurrency } from "@/lib/utils";
import type {
  CMSStorePayload,
  EcommerceProduct,
  Enquiry,
  InsightArticle,
  Sector,
  SiteSettings,
  Testimonial,
  TravelPackage,
} from "@/types/cms";

type AdminTab =
  | "overview"
  | "settings"
  | "sectors"
  | "products"
  | "travel"
  | "testimonials"
  | "insights"
  | "enquiries";

export function AdminCMSClient({ initialData }: { initialData: CMSStorePayload }) {
  const { data } = useCMSData(initialData);
  const cms = data || initialData;

  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Local form states
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(cms.settings);
  const [selectedSectorId, setSelectedSectorId] = useState<string>(
    cms.sectors[0]?.id || "sec-business"
  );
  const [sectorForm, setSectorForm] = useState<Sector>(cms.sectors[0]);

  const [newProduct, setNewProduct] = useState<Partial<EcommerceProduct>>({
    name: "",
    category: "Luxury Fragrances",
    price: 299,
    compare_price: 360,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    badge: "Featured",
    short_description: "",
    stock: 25,
  });

  const [newTravel, setNewTravel] = useState<Partial<TravelPackage>>({
    title: "",
    destination: "Dubai, UAE",
    country: "UAE",
    category: "Holiday Package",
    duration: "5 Days / 4 Nights",
    price: "AED 2,950",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=85",
    badge: "New Package",
    inclusions: ["5-Star Hotel with Breakfast", "Airport Transfers", "Tourist Visa Support"],
  });

  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({
    name: "",
    role: "Managing Director",
    location: "Dubai",
    sector: "Business Setup",
    quote: "",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  });

  const [newInsight, setNewInsight] = useState<Partial<InsightArticle>>({
    title: "",
    category: "Business Setup",
    excerpt: "",
    content: "",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    author: "NN Advisory Desk",
    read_time: "4 min read",
  });

  // Mutations
  const updateSettings = useUpdateSettings();
  const upsertSector = useUpsertSector();
  const upsertProduct = useUpsertProduct();
  const deleteProduct = useDeleteProduct();
  const upsertTravel = useUpsertTravelPackage();
  const deleteTravel = useDeleteTravelPackage();
  const upsertTestimonial = useUpsertTestimonial();
  const deleteTestimonial = useDeleteTestimonial();
  const upsertInsight = useUpsertInsight();
  const deleteInsight = useDeleteInsight();
  const updateEnquiryStatus = useUpdateEnquiryStatus();

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const runAiAssist = async (
    type: "hero" | "sector" | "product" | "insight",
    topic: string,
    currentText: string,
    onResult: (text: string) => void
  ) => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, topic, currentText }),
      });
      const json = await res.json();
      if (json.ok && json.text) {
        onResult(json.text);
        notify("AI copy generated — review and save!");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const navItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "settings", label: "Hero & Site CMS", icon: Settings },
    { id: "sectors", label: "4 Core Sectors", icon: Briefcase, badge: cms.sectors.length },
    { id: "products", label: "E-Commerce Catalog", icon: ShoppingBag, badge: cms.products.length },
    { id: "travel", label: "Travel & Visas", icon: Plane, badge: cms.travelPackages.length },
    { id: "testimonials", label: "Client Stories", icon: MessageSquareQuote },
    { id: "insights", label: "Insights / Blog", icon: BookOpen },
    {
      id: "enquiries",
      label: "Enquiries CRM",
      icon: Inbox,
      badge: cms.enquiries.filter((e) => e.status === "new").length,
    },
  ];

  const handleSelectSector = (id: string) => {
    setSelectedSectorId(id);
    const found = cms.sectors.find((s) => s.id === id);
    if (found) setSectorForm(found);
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#05261D] text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <BrandLogo variant="light" compact />
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#E5C170]/30 bg-[#E5C170]/10 px-3 py-1 text-[10px] font-bold tracking-wider text-[#F0D28C] uppercase">
          <Database className="h-3 w-3" />
          {cms.source === "supabase" ? "Supabase Connected" : "Local Seed (Supabase Ready)"}
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                active
                  ? "bg-[#E5C170] text-[#062C22] shadow-md"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold",
                    active ? "bg-[#062C22] text-[#E5C170]" : "bg-white/15 text-white"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E5C170]/40 bg-white/5 py-2.5 text-xs font-bold text-[#F0D28C] transition hover:bg-[#E5C170] hover:text-[#062C22]"
        >
          View Live Storefront <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F3EE]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">{SidebarContent}</aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-72 shadow-2xl">{SidebarContent}</div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E6E0D3] bg-[#FAF9F6]/95 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#DDD7CA] bg-white p-2 text-[#062C22] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#B89242] uppercase">
                NN GROUP ADMIN CMS
              </p>
              <h1 className="text-lg font-extrabold text-[#0F231D] sm:text-xl">
                {navItems.find((n) => n.id === tab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/sectors/ecommerce"
              className="hidden rounded-full border border-[#DDD7CA] bg-white px-4 py-2 text-xs font-bold text-[#062C22] hover:border-[#062C22] sm:inline-flex"
            >
              E-Commerce Page ↗
            </Link>
            <Link
              href="/"
              className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              Live Site <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-[#E5C170]/40 bg-[#062C22] px-5 py-3 text-xs font-bold text-white shadow-2xl">
            <CheckCircle2 className="h-4 w-4 text-[#E5C170]" />
            <span>{toast}</span>
            <button type="button" onClick={() => setToast(null)} className="ml-2 opacity-70">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">
          {/* ============================================================
              TAB 1: OVERVIEW DASHBOARD
          ============================================================ */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  {
                    label: "Active Sectors",
                    value: cms.sectors.length,
                    sub: "Standalone landing pages",
                  },
                  {
                    label: "E-Commerce Products",
                    value: cms.products.length,
                    sub: "Live in storefront",
                  },
                  {
                    label: "Travel & Visa Packs",
                    value: cms.travelPackages.length,
                    sub: "Curated offerings",
                  },
                  {
                    label: "Total Enquiries",
                    value: cms.enquiries.length,
                    sub: `${cms.enquiries.filter((e) => e.status === "new").length} unread leads`,
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[#E6E0D3] bg-white p-5 shadow-sm"
                  >
                    <p className="text-xs font-semibold text-[#556B63]">{kpi.label}</p>
                    <p className="mt-2 text-3xl font-extrabold text-[#062C22]">{kpi.value}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#B89242]">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Supabase + Cloudinary Integration Status Card */}
              <div className="rounded-[24px] bg-gradient-to-r from-[#062C22] to-[#0B4535] p-6 text-white shadow-xl">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#E5C170] uppercase">
                      Cloud Architecture Ready
                    </p>
                    <h2 className="mt-1 text-xl font-bold">
                      Supabase PostgreSQL + Cloudinary WebP + TanStack Query v5
                    </h2>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-white/75">
                      Every edit you make here updates the live storefront immediately. Add your
                      Supabase &amp; Cloudinary keys to <code className="text-[#F0D28C]">.env.local</code>{" "}
                      and run <code className="text-[#F0D28C]">supabase/schema.sql</code> to switch from
                      the local seeded store to production cloud persistence.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab("settings")}
                    className="btn-gold shrink-0 rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    Edit Hero &amp; Brand CMS
                  </button>
                </div>
              </div>

              {/* Recent Enquiries Table */}
              <div className="rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-[#0F231D]">Recent Enquiries</h3>
                  <button
                    type="button"
                    onClick={() => setTab("enquiries")}
                    className="text-xs font-bold text-[#0F523F] hover:underline"
                  >
                    Open Full CRM →
                  </button>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#F0ECE2] text-[11px] font-bold tracking-wider text-[#556B63] uppercase">
                        <th className="pb-3">Client</th>
                        <th className="pb-3">Sector</th>
                        <th className="pb-3">Market</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4F2EC]">
                      {cms.enquiries.slice(0, 5).map((enq) => (
                        <tr key={enq.id}>
                          <td className="py-3">
                            <p className="font-bold text-[#0F231D]">{enq.full_name}</p>
                            <p className="text-xs text-[#556B63]">{enq.phone}</p>
                          </td>
                          <td className="py-3 text-xs font-medium text-[#2C413A]">
                            {enq.sector}
                          </td>
                          <td className="py-3 text-xs text-[#556B63]">{enq.country}</td>
                          <td className="py-3">
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase",
                                enq.status === "new"
                                  ? "bg-[#E5C170]/30 text-[#062C22]"
                                  : enq.status === "qualified"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-slate-100 text-slate-700"
                              )}
                            >
                              {enq.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================
              TAB 2: HERO & SITE SETTINGS CMS
          ============================================================ */}
          {tab === "settings" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await updateSettings.mutateAsync(settingsForm);
                notify("Homepage & Site Settings updated live!");
              }}
              className="mx-auto max-w-4xl space-y-6 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE2] pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0F231D]">
                    Homepage Hero, Stats &amp; Contact Settings
                  </h2>
                  <p className="text-xs text-[#556B63]">
                    Changes reflect immediately across the storefront homepage &amp; footer.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() =>
                    runAiAssist(
                      "hero",
                      settingsForm.hero_title,
                      settingsForm.hero_subtitle,
                      (text) => setSettingsForm((s) => ({ ...s, hero_subtitle: text }))
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#062C22]/20 bg-[#062C22]/5 px-4 py-2 text-xs font-bold text-[#062C22] hover:bg-[#062C22] hover:text-[#E5C170]"
                >
                  {aiLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  AI Polish Hero Copy
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Hero Eyebrow</label>
                  <input
                    value={settingsForm.hero_eyebrow}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, hero_eyebrow: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Hero Headline</label>
                  <input
                    value={settingsForm.hero_title}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, hero_title: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#2C413A]">Hero Subtitle</label>
                <textarea
                  rows={3}
                  value={settingsForm.hero_subtitle}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_subtitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <CloudinaryUpload
                label="Hero Background Image (Dubai Skyline / Brand Visual)"
                value={settingsForm.hero_image}
                onChange={(url) => setSettingsForm({ ...settingsForm, hero_image: url })}
                folder="nn-group/hero"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Clients Stat</label>
                  <input
                    value={settingsForm.stat_clients}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, stat_clients: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Countries Stat</label>
                  <input
                    value={settingsForm.stat_countries}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, stat_countries: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Experience Stat</label>
                  <input
                    value={settingsForm.stat_experience}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, stat_experience: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Phone</label>
                  <input
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Email</label>
                  <input
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">Address</label>
                  <input
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={updateSettings.isPending}
                className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
              >
                <Save className="h-4 w-4" />
                {updateSettings.isPending ? "Saving..." : "Save Site Settings"}
              </button>
            </form>
          )}

          {/* ============================================================
              TAB 3: 4 CORE SECTORS CMS
          ============================================================ */}
          {tab === "sectors" && (
            <div className="mx-auto max-w-4xl space-y-6">
              <div className="flex flex-wrap gap-2">
                {cms.sectors.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectSector(s.id)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-bold transition",
                      selectedSectorId === s.id
                        ? "bg-[#062C22] text-[#E5C170]"
                        : "border border-[#DDD7CA] bg-white text-[#2C413A]"
                    )}
                  >
                    {s.short_title}
                  </button>
                ))}
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await upsertSector.mutateAsync(sectorForm);
                  notify(`${sectorForm.title} updated live!`);
                }}
                className="space-y-5 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-[#0F231D]">
                    Editing: {sectorForm.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={aiLoading}
                      onClick={() =>
                        runAiAssist(
                          "sector",
                          sectorForm.title,
                          sectorForm.hero_description,
                          (text) => setSectorForm((f) => ({ ...f, hero_description: text }))
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#062C22]/20 px-3.5 py-1.5 text-xs font-bold text-[#062C22]"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> AI Enhance Copy
                    </button>
                    <Link
                      href={`/sectors/${sectorForm.slug}`}
                      className="text-xs font-bold text-[#0F523F] hover:underline"
                    >
                      Open Sector Page ↗
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#2C413A]">Title</label>
                    <input
                      value={sectorForm.title}
                      onChange={(e) => setSectorForm({ ...sectorForm, title: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#2C413A]">Tagline</label>
                    <input
                      value={sectorForm.tagline}
                      onChange={(e) => setSectorForm({ ...sectorForm, tagline: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">
                    Card Summary (Homepage)
                  </label>
                  <textarea
                    rows={2}
                    value={sectorForm.description}
                    onChange={(e) =>
                      setSectorForm({ ...sectorForm, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2C413A]">
                    Landing Page Hero Description
                  </label>
                  <textarea
                    rows={3}
                    value={sectorForm.hero_description}
                    onChange={(e) =>
                      setSectorForm({ ...sectorForm, hero_description: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <CloudinaryUpload
                  label="Sector Card Image"
                  value={sectorForm.image}
                  onChange={(url) => setSectorForm({ ...sectorForm, image: url })}
                  folder={`nn-group/sectors/${sectorForm.slug}`}
                />

                <CloudinaryUpload
                  label="Sector Landing Hero Banner"
                  value={sectorForm.hero_image}
                  onChange={(url) => setSectorForm({ ...sectorForm, hero_image: url })}
                  folder={`nn-group/sectors/${sectorForm.slug}`}
                />

                <button
                  type="submit"
                  disabled={upsertSector.isPending}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
                >
                  <Save className="h-4 w-4" /> Save Sector Changes
                </button>
              </form>
            </div>
          )}

          {/* ============================================================
              TAB 4: E-COMMERCE PRODUCTS MANAGER
          ============================================================ */}
          {tab === "products" && (
            <div className="space-y-8">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newProduct.name) return;
                  const slug = newProduct.name
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "");
                  await upsertProduct.mutateAsync({
                    id: `prod-${Date.now()}`,
                    name: newProduct.name,
                    slug,
                    category: newProduct.category || "Luxury Fragrances",
                    price: Number(newProduct.price || 199),
                    compare_price: newProduct.compare_price
                      ? Number(newProduct.compare_price)
                      : undefined,
                    currency: "AED",
                    image:
                      newProduct.image ||
                      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
                    badge: newProduct.badge || "New",
                    rating: 4.9,
                    reviews_count: 18,
                    stock: Number(newProduct.stock || 25),
                    short_description:
                      newProduct.short_description || "Curated NN Group flagship product.",
                    featured: true,
                  });
                  setNewProduct({ ...newProduct, name: "", short_description: "" });
                  notify("Product added to E-Commerce sector storefront!");
                }}
                className="space-y-4 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-[#0F231D]">
                    Add New E-Commerce Product
                  </h2>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() =>
                      runAiAssist(
                        "product",
                        newProduct.name || "Luxury Arabian Product",
                        newProduct.short_description || "",
                        (text) => setNewProduct((p) => ({ ...p, short_description: text }))
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#062C22]/20 px-3.5 py-1.5 text-xs font-bold text-[#062C22]"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> AI Product Description
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    required
                    placeholder="Product Name *"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Category (e.g. Luxury Fragrances)"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Price (AED)"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: Number(e.target.value) })
                    }
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Short product description..."
                  value={newProduct.short_description}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, short_description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                />

                <CloudinaryUpload
                  label="Product Image"
                  value={newProduct.image || ""}
                  onChange={(url) => setNewProduct({ ...newProduct, image: url })}
                  folder="nn-group/products"
                />

                <button
                  type="submit"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
                >
                  <Plus className="h-4 w-4" /> Publish Product
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cms.products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6E0D3] bg-white p-4"
                  >
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="h-14 w-14 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0F231D]">{prod.name}</p>
                        <p className="text-xs font-semibold text-[#0F523F]">
                          {formatCurrency(prod.price, prod.currency)} · {prod.category}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteProduct.mutateAsync(prod.id);
                        notify("Product removed.");
                      }}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      aria-label="Delete product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================
              TAB 5: TRAVEL & VISA PACKAGES MANAGER
          ============================================================ */}
          {tab === "travel" && (
            <div className="space-y-8">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newTravel.title) return;
                  await upsertTravel.mutateAsync({
                    id: `trv-${Date.now()}`,
                    title: newTravel.title,
                    destination: newTravel.destination || "Dubai, UAE",
                    country: newTravel.country || "UAE",
                    category: newTravel.category || "Holiday Package",
                    duration: newTravel.duration || "5 Days / 4 Nights",
                    price: newTravel.price || "AED 2,500",
                    image:
                      newTravel.image ||
                      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=85",
                    badge: newTravel.badge || "Featured",
                    inclusions: newTravel.inclusions || [
                      "5-Star Hotel",
                      "Airport Transfers",
                      "Visa Assistance",
                    ],
                    featured: true,
                  });
                  setNewTravel({ ...newTravel, title: "" });
                  notify("Travel / Visa package published!");
                }}
                className="space-y-4 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-extrabold text-[#0F231D]">
                  Add Holiday or Visa Package
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    required
                    placeholder="Package Title *"
                    value={newTravel.title}
                    onChange={(e) => setNewTravel({ ...newTravel, title: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Destination (e.g. Baku, Azerbaijan)"
                    value={newTravel.destination}
                    onChange={(e) => setNewTravel({ ...newTravel, destination: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Duration (e.g. 5 Days / 4 Nights)"
                    value={newTravel.duration}
                    onChange={(e) => setNewTravel({ ...newTravel, duration: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Price (e.g. AED 2,950)"
                    value={newTravel.price}
                    onChange={(e) => setNewTravel({ ...newTravel, price: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <CloudinaryUpload
                  label="Destination Cover Image"
                  value={newTravel.image || ""}
                  onChange={(url) => setNewTravel({ ...newTravel, image: url })}
                  folder="nn-group/travel"
                />

                <button
                  type="submit"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
                >
                  <Plus className="h-4 w-4" /> Publish Package
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {cms.travelPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6E0D3] bg-white p-4"
                  >
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="h-14 w-16 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0F231D]">{pkg.title}</p>
                        <p className="text-xs text-[#556B63]">
                          {pkg.destination} · {pkg.price}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteTravel.mutateAsync(pkg.id);
                        notify("Travel package deleted.");
                      }}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================
              TAB 6: TESTIMONIALS MANAGER
          ============================================================ */}
          {tab === "testimonials" && (
            <div className="space-y-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newTestimonial.name || !newTestimonial.quote) return;
                  await upsertTestimonial.mutateAsync({
                    id: `test-${Date.now()}`,
                    name: newTestimonial.name,
                    role: newTestimonial.role || "Founder",
                    location: newTestimonial.location || "Dubai",
                    sector: newTestimonial.sector || "Business Setup",
                    quote: newTestimonial.quote,
                    avatar:
                      newTestimonial.avatar ||
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                    rating: 5,
                  });
                  setNewTestimonial({ ...newTestimonial, name: "", quote: "" });
                  notify("Client story added to homepage!");
                }}
                className="space-y-4 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-extrabold text-[#0F231D]">Add Client Story</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    required
                    placeholder="Client Name *"
                    value={newTestimonial.name}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, name: e.target.value })
                    }
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Role (e.g. Business Owner)"
                    value={newTestimonial.role}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, role: e.target.value })
                    }
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="City / Country"
                    value={newTestimonial.location}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, location: e.target.value })
                    }
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Client review quote *"
                  value={newTestimonial.quote}
                  onChange={(e) =>
                    setNewTestimonial({ ...newTestimonial, quote: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
                >
                  <Plus className="h-4 w-4" /> Add Testimonial
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {cms.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#E6E0D3] bg-white p-5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F231D]">
                        {t.name} · <span className="font-normal text-[#556B63]">{t.location}</span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#2C413A]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteTestimonial.mutateAsync(t.id);
                        notify("Testimonial deleted.");
                      }}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================
              TAB 7: INSIGHTS / BLOG MANAGER
          ============================================================ */}
          {tab === "insights" && (
            <div className="space-y-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newInsight.title) return;
                  const slug = newInsight.title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "");
                  await upsertInsight.mutateAsync({
                    id: `ins-${Date.now()}`,
                    slug,
                    title: newInsight.title,
                    category: newInsight.category || "Business Setup",
                    excerpt:
                      newInsight.excerpt || "Executive briefing from NN Group advisory.",
                    content:
                      newInsight.content ||
                      newInsight.excerpt ||
                      "Detailed market insights from NN Group.",
                    image:
                      newInsight.image ||
                      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
                    author: newInsight.author || "NN Advisory Desk",
                    read_time: "4 min read",
                    published_at: new Date().toISOString().slice(0, 10),
                    featured: false,
                  });
                  setNewInsight({ ...newInsight, title: "", excerpt: "", content: "" });
                  notify("Insight article published!");
                }}
                className="space-y-4 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-[#0F231D]">Publish New Insight</h2>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() =>
                      runAiAssist(
                        "insight",
                        newInsight.title || "GCC Business Expansion",
                        newInsight.content || "",
                        (text) =>
                          setNewInsight((i) => ({
                            ...i,
                            excerpt: text.slice(0, 180),
                            content: text,
                          }))
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#062C22]/20 px-3.5 py-1.5 text-xs font-bold text-[#062C22]"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> AI Draft Article
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Article Title *"
                    value={newInsight.title}
                    onChange={(e) => setNewInsight({ ...newInsight, title: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Category (Business Setup / Travel & Visa / E-Commerce)"
                    value={newInsight.category}
                    onChange={(e) => setNewInsight({ ...newInsight, category: e.target.value })}
                    className="rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Short excerpt..."
                  value={newInsight.excerpt}
                  onChange={(e) => setNewInsight({ ...newInsight, excerpt: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={4}
                  placeholder="Full article body..."
                  value={newInsight.content}
                  onChange={(e) => setNewInsight({ ...newInsight, content: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD7CA] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
                >
                  <Plus className="h-4 w-4" /> Publish Article
                </button>
              </form>

              <div className="space-y-3">
                {cms.insights.map((ins) => (
                  <div
                    key={ins.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#E6E0D3] bg-white p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F231D]">{ins.title}</p>
                      <p className="text-xs text-[#556B63]">
                        {ins.category} · {ins.published_at}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteInsight.mutateAsync(ins.id);
                        notify("Article deleted.");
                      }}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================
              TAB 8: ENQUIRIES CRM INBOX
          ============================================================ */}
          {tab === "enquiries" && (
            <div className="space-y-4">
              {cms.enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="rounded-2xl border border-[#E6E0D3] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-[#0F231D]">{enq.full_name}</h3>
                        <span className="rounded-full bg-[#062C22]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#062C22]">
                          {enq.sector}
                        </span>
                        <span className="text-xs text-[#556B63]">· {enq.country}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#556B63]">
                        {enq.email} · {enq.phone}
                      </p>
                    </div>

                    <select
                      value={enq.status}
                      onChange={async (e) => {
                        await updateEnquiryStatus.mutateAsync({
                          id: enq.id,
                          status: e.target.value as Enquiry["status"],
                        });
                        notify(`Lead status updated to ${e.target.value}`);
                      }}
                      className="rounded-full border border-[#DDD7CA] bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-bold text-[#062C22]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                  <p className="mt-3 rounded-xl bg-[#FAF9F6] p-3.5 text-sm text-[#2C413A]">
                    {enq.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
