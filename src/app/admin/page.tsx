"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Coffee,
  Database,
  Globe2,
  Home,
  Inbox,
  Loader2,
  Plane,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useCMSData, useSyncSeedToSupabase } from "@/hooks/use-cms";
import { useToast } from "@/components/toast-provider";

export default function AdminDashboardPage() {
  const { data: cms, isLoading } = useCMSData();
  const syncSeed = useSyncSeedToSupabase();
  const { toast } = useToast();
  const [syncMessage, setSyncMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSync = async () => {
    setSyncMessage(null);
    try {
      const res = await syncSeed.mutateAsync();
      const msg = res.message || "Synced all tables to Supabase!";
      setSyncMessage({ ok: true, text: msg });
      toast.success(msg);
    } catch (err) {
      const msg = (err as Error).message;
      setSyncMessage({ ok: false, text: msg });
      toast.error(msg);
    }
  };

  if (isLoading || !cms) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-[#6B655D]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading NN Group Console...
      </div>
    );
  }

  const modules = [
    {
      href: "/admin/homepage",
      title: "Homepage & Hero CMS",
      desc: "Edit hero text, auto-swipeable slides, Tea banner, KPIs & footer contact.",
      count: `${cms.settings.hero_slides?.length || 4} Hero Slides`,
      icon: Home,
    },
    {
      href: "/admin/madinah",
      title: "Tea for Madinah (E-Commerce)",
      desc: "Manage Tea, Biryani, Fresh Lime, Ajwa Dates & charity meal catalog.",
      count: `${cms.madinahItems.length} Sponsorship Items`,
      icon: Coffee,
    },
    {
      href: "/admin/travel",
      title: "Travel & Hospitality",
      desc: "Manage holiday packages, visas, Umrah trips & travel division content.",
      count: `${cms.travelPackages.length} Travel Packages`,
      icon: Plane,
    },
    {
      href: "/admin/real-estate",
      title: "Real Estate Portfolio",
      desc: "Add/edit luxury villas, apartments, off-plan & commercial listings.",
      count: `${cms.properties.length} Properties`,
      icon: Building2,
    },
    {
      href: "/admin/ecommerce",
      title: "Commerce Marketplace",
      desc: "Manage flagship marketplace products, badges, categories & photos.",
      count: `${cms.products.length} Products`,
      icon: ShoppingBag,
    },
    {
      href: "/admin/business-setup",
      title: "Business Solutions & Build",
      desc: "Edit Business Setup & Construction/Interior sector pages & highlights.",
      count: "2 Core Divisions",
      icon: Briefcase,
    },
    {
      href: "/admin/content",
      title: "Countries, Stories & Impact",
      desc: "Update 6 regional market desks, client testimonials & impact briefings.",
      count: `${cms.countries.length} Countries · ${cms.insights.length} Articles`,
      icon: Globe2,
    },
    {
      href: "/admin/enquiries",
      title: "Orders & Enquiries CRM",
      desc: "Track Tea for Madinah orders, property viewings, visas & business leads.",
      count: `${cms.enquiries.filter((e) => e.status === "new").length} New / ${cms.enquiries.length} Total`,
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Supabase Sync & Architecture Banner */}
      <div className="rounded-[26px] bg-[#141413] p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C170]/35 bg-[#E5C170]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
              <Database className="h-3 w-3" />
              {cms.source === "supabase"
                ? "Supabase Connected"
                : "Local Store Active (Supabase Ready)"}
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
              Modular Multi-Sector Command Center
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
              Every division now has its own dedicated admin module. After running{" "}
              <code className="text-[#F0D28C]">supabase/schema.sql</code> in Supabase, click{" "}
              <strong>Sync Seed to Supabase</strong> once to populate all 10 cloud tables.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSync}
            disabled={syncSeed.isPending}
            className="btn-gold inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold disabled:opacity-60"
          >
            {syncSeed.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Syncing Tables...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" /> Sync Seed to Supabase
              </>
            )}
          </button>
        </div>

        {syncMessage && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold ${
              syncMessage.ok
                ? "bg-emerald-500/15 text-emerald-200"
                : "bg-red-500/15 text-red-200"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{syncMessage.text}</span>
          </div>
        )}
      </div>

      {/* Modular Admin Pages Grid */}
      <div>
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#8C7240] uppercase">
          MANAGE BY MODULE
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="group flex flex-col justify-between rounded-[22px] border border-[#E6DFD3] bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#141413]/35 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4EFE7] text-[#141413] transition group-hover:bg-[#141413] group-hover:text-[#F0D28C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8A8378] transition group-hover:text-[#141413]" />
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold text-[#141413]">{mod.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B655D]">{mod.desc}</p>
                </div>
                <p className="mt-4 border-t border-[#F2ECE3] pt-3 text-[11px] font-bold text-[#8C7240]">
                  {mod.count}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Enquiries & Orders Snapshot */}
      <div className="rounded-[24px] border border-[#E6DFD3] bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-[#141413]">
            Latest Orders &amp; Enquiries
          </h3>
          <Link
            href="/admin/enquiries"
            className="text-xs font-bold text-[#8C7240] hover:underline"
          >
            Open Full CRM →
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EFEAE1] text-[11px] font-bold tracking-wider text-[#787268] uppercase">
                <th className="pb-3">Name</th>
                <th className="pb-3">Module / Sector</th>
                <th className="pb-3">Summary</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4EFE7]">
              {cms.enquiries.slice(0, 6).map((enq) => (
                <tr key={enq.id}>
                  <td className="py-3 pr-4">
                    <p className="font-bold text-[#141413]">{enq.full_name}</p>
                    <p className="text-xs text-[#6B655D]">{enq.phone}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#3D3A35]">
                    {enq.sector}
                  </td>
                  <td className="max-w-xs truncate py-3 pr-4 text-xs text-[#6B655D]">
                    {enq.message}
                  </td>
                  <td className="py-3">
                    <span className="rounded-full bg-[#EFEAE1] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#141413] uppercase">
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
  );
}
