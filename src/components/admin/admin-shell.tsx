"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Coffee,
  Database,
  Globe2,
  Home,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plane,
  ShoppingBag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useCMSData } from "@/hooks/use-cms";
import { cn } from "@/lib/utils";

interface NavGroup {
  title: string;
  items: {
    href: string;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }[];
}

export function AdminShell({
  children,
  adminEmail,
}: {
  children: React.ReactNode;
  adminEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: cms } = useCMSData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const unreadEnquiries =
    cms?.enquiries.filter((e) => e.status === "new").length || 0;

  const groups: NavGroup[] = [
    {
      title: "Core Platform",
      items: [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/homepage", label: "Homepage & Hero", icon: Home },
        {
          href: "/admin/enquiries",
          label: "Orders & Enquiries",
          icon: Inbox,
          badge: unreadEnquiries,
        },
      ],
    },
    {
      title: "Division Modules",
      items: [
        { href: "/admin/madinah", label: "Tea for Madinah", icon: Coffee },
        { href: "/admin/travel", label: "Travel & Hospitality", icon: Plane },
        { href: "/admin/real-estate", label: "Real Estate", icon: Building2 },
        { href: "/admin/ecommerce", label: "Commerce", icon: ShoppingBag },
        { href: "/admin/business-setup", label: "Business & Build", icon: Briefcase },
      ],
    },
    {
      title: "Global & Editorial",
      items: [
        { href: "/admin/content", label: "Countries & Content", icon: Globe2 },
      ],
    },
  ];

  const activeTitle =
    groups
      .flatMap((g) => g.items)
      .find((i) =>
        i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href)
      )?.label || "Admin CMS";

  const SidebarBody = (
    <div className="flex h-full flex-col bg-[#141413] text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <BrandLogo variant="light" compact />
        <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5C170]/30 bg-[#E5C170]/10 px-3 py-1 text-[10px] font-bold tracking-wider text-[#F0D28C] uppercase">
          <Database className="h-3 w-3" />
          {cms?.source === "supabase" ? "Supabase Live" : "Local Seed Mode"}
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-3 text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
              {group.title}
            </p>
            <div className="mt-2 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition",
                      active
                        ? "bg-[#E5C170] text-[#141413] shadow-sm"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                          active ? "bg-[#141413] text-[#F0D28C]" : "bg-[#E5C170]/20 text-[#F0D28C]"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="space-y-2.5 border-t border-white/10 p-4">
        {adminEmail && (
          <div className="rounded-xl bg-white/5 px-3 py-2 text-[11px]">
            <p className="text-white/45">Signed in as</p>
            <p className="truncate font-bold text-[#F0D28C]">{adminEmail}</p>
          </div>
        )}
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-white/90 transition hover:border-[#E5C170] hover:bg-[#E5C170] hover:text-[#141413]"
        >
          View Live Website <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 py-2 text-xs font-semibold text-white/65 transition hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F4EE] text-[#141413]">
      {/* Desktop Persistent Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 lg:block">
        {SidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-72 flex-col shadow-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 top-4 z-10 rounded-full bg-white/10 p-1.5 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarBody}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E6DFD3] bg-[#FAF8F4]/92 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-xl border border-[#DFD8CA] bg-white p-2 text-[#141413] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#8C7240] uppercase">
                NN GROUP ADMIN CONSOLE
              </p>
              <h1 className="text-lg font-extrabold tracking-tight text-[#141413] sm:text-xl">
                {activeTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/sectors/madinah-tea-service"
              className="hidden rounded-full border border-[#DFD8CA] bg-white px-4 py-2 text-xs font-bold text-[#141413] transition hover:border-[#141413] sm:inline-flex"
            >
              Tea for Madinah ↗
            </Link>
            <Link
              href="/"
              className="btn-obsidian inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              Live Site <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
