"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Home, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import { cn } from "@/lib/utils";

export function FoodBottomNav() {
  const pathname = usePathname();
  const { totalCartQty, setCartOpen } = useFoodStore();

  const tabs = [
    { href: "/food", label: "Home", icon: Home, exact: true },
    { href: "/food/menu", label: "Menu", icon: UtensilsCrossed, exact: false },
    { href: "/food/how-it-works", label: "Process", icon: Compass, exact: false },
    { href: "/food/impact", label: "Impact", icon: Heart, exact: false },
  ];

  return (
    <nav
      aria-label="Mobile Food Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <div className="grid grid-cols-5 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold transition",
                active ? "text-[#D9540F]" : "text-[#6B7280]"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold transition",
            pathname === "/food/checkout" ? "text-[#D9540F]" : "text-[#6B7280]"
          )}
        >
          <span className="relative">
            <ShoppingCart className="h-5 w-5" />
            {totalCartQty > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9540F] px-1 text-[9px] font-extrabold text-white">
                {totalCartQty}
              </span>
            )}
          </span>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}
