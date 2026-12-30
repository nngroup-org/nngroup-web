"use client";

import React from "react";
import { FoodStoreProvider } from "@/modules/food/context/food-store-context";
import { FoodNavbar } from "@/modules/food/components/food-navbar";
import { FoodCartDrawer } from "@/modules/food/components/food-cart-drawer";
import { FoodBottomNav } from "@/modules/food/components/food-bottom-nav";
import { Footer } from "@/components/footer";
import type { SiteSettings } from "@/types/cms";

export function FoodShell({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return (
    <FoodStoreProvider settings={settings}>
      <div className="flex min-h-screen flex-col bg-[#F7F6F3] pb-16 text-[#0E1726] md:pb-0">
        <FoodNavbar />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <FoodCartDrawer />
        <FoodBottomNav />
      </div>
    </FoodStoreProvider>
  );
}
