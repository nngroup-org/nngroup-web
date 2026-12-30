"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  HOLY_CITIES,
  MADINAH_CATALOG,
  type SponsorshipCurrencyCode,
  type SponsorshipItem,
} from "@/lib/madinah-catalog";
import { useCMSData } from "@/hooks/use-cms";
import { useToast } from "@/components/toast-provider";
import type { SiteSettings } from "@/types/cms";

export interface FoodCartLine {
  item: SponsorshipItem;
  qty: number;
}

interface FoodStoreContextValue {
  settings: SiteSettings;
  catalog: SponsorshipItem[];
  currency: SponsorshipCurrencyCode;
  setCurrency: (c: SponsorshipCurrencyCode) => void;
  selectedCity: "makkah" | "madinah";
  setSelectedCity: (city: "makkah" | "madinah") => void;
  cityObj: (typeof HOLY_CITIES)[number];
  selectedIntention: string;
  setSelectedIntention: (i: string) => void;
  dedicationName: string;
  setDedicationName: (n: string) => void;
  favorites: Record<string, boolean>;
  toggleFavorite: (id: string) => void;
  cart: FoodCartLine[];
  totalCartQty: number;
  totalInr: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: SponsorshipItem, qty: number, openDrawer?: boolean) => void;
  updateCartLine: (id: string, delta: number) => void;
  setCartLineQty: (id: string, qty: number) => void;
  removeCartLine: (id: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "nn_food_store_v1";

const FoodStoreContext = createContext<FoodStoreContextValue | null>(null);

export function FoodStoreProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  const { data: cms } = useCMSData();
  const { toast } = useToast();

  const [currency] = useState<SponsorshipCurrencyCode>("SAR");
  const setCurrency = () => {};
  const [selectedCity, setSelectedCity] = useState<"makkah" | "madinah">("makkah");
  const [selectedIntention, setSelectedIntention] = useState<string>("For my parents");
  const [dedicationName, setDedicationName] = useState<string>("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<FoodCartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted cart & preferences on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.selectedCity) setSelectedCity(parsed.selectedCity);
        if (parsed.selectedIntention) setSelectedIntention(parsed.selectedIntention);
        if (parsed.dedicationName) setDedicationName(parsed.dedicationName);
        if (parsed.favorites) setFavorites(parsed.favorites);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currency,
          selectedCity,
          selectedIntention,
          dedicationName,
          favorites,
          cart,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [
    hydrated,
    currency,
    selectedCity,
    selectedIntention,
    dedicationName,
    favorites,
    cart,
  ]);

  const catalog: SponsorshipItem[] = useMemo(() => {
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
          presets:
            i.presets && i.presets.length > 0 ? i.presets : [1, 10, 20, 50, 100],
        }));
    }
    return MADINAH_CATALOG;
  }, [cms?.madinahItems]);

  const cityObj =
    HOLY_CITIES.find((c) => c.id === selectedCity) || HOLY_CITIES[0];

  const totalCartQty = cart.reduce((sum, l) => sum + l.qty, 0);
  const totalInr = cart.reduce((sum, l) => sum + l.item.priceInInr * l.qty, 0);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addToCart = (item: SponsorshipItem, qty: number, openDrawer = false) => {
    const safeQty = Math.max(1, Math.min(5000, qty));
    setCart((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + safeQty } : l
        );
      }
      return [...prev, { item, qty: safeQty }];
    });
    toast.success(`Added ${safeQty}× ${item.name} to your cart.`);
    if (openDrawer) setCartOpen(true);
  };

  const updateCartLine = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const setCartLineQty = (id: string, qty: number) => {
    if (qty <= 0) {
      removeCartLine(id);
      return;
    }
    setCart((prev) =>
      prev.map((l) =>
        l.item.id === id ? { ...l, qty: Math.min(5000, qty) } : l
      )
    );
  };

  const removeCartLine = (id: string) => {
    setCart((prev) => prev.filter((l) => l.item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <FoodStoreContext.Provider
      value={{
        settings,
        catalog,
        currency,
        setCurrency,
        selectedCity,
        setSelectedCity,
        cityObj,
        selectedIntention,
        setSelectedIntention,
        dedicationName,
        setDedicationName,
        favorites,
        toggleFavorite,
        cart,
        totalCartQty,
        totalInr,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartLine,
        setCartLineQty,
        removeCartLine,
        clearCart,
      }}
    >
      {children}
    </FoodStoreContext.Provider>
  );
}

export function useFoodStore() {
  const ctx = useContext(FoodStoreContext);
  if (!ctx) {
    throw new Error("useFoodStore must be used inside FoodStoreProvider");
  }
  return ctx;
}
