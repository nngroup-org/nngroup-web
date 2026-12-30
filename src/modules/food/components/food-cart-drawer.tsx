"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { formatSponsorshipPrice } from "@/lib/madinah-catalog";
import { useFoodStore } from "@/modules/food/context/food-store-context";

export function FoodCartDrawer() {
  const pathname = usePathname();
  const {
    cart,
    totalCartQty,
    totalInr,
    currency,
    cityObj,
    selectedIntention,
    dedicationName,
    cartOpen,
    setCartOpen,
    updateCartLine,
    removeCartLine,
  } = useFoodStore();

  const isCheckoutPage = pathname === "/food/checkout";

  // Lock background page scroll while cart drawer is open
  useEffect(() => {
    if (!cartOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [cartOpen]);

  return (
    <>
      {/* Floating Bottom Cart Pill (Sits above mobile bottom tabs, hidden on checkout page) */}
      {totalCartQty > 0 && !cartOpen && !isCheckoutPage && (
        <div className="fixed inset-x-3 bottom-[68px] z-40 mx-auto max-w-md md:bottom-5 md:left-auto md:right-6">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#0E1726] px-4 py-3 text-white shadow-2xl transition hover:bg-[#1A263B]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#D9540F] px-1.5 text-xs font-extrabold">
                {totalCartQty}
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold">
                  {totalCartQty} {totalCartQty === 1 ? "item" : "items"} added
                </p>
                <p className="text-[10px] text-white/65">{cityObj.name}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-xl bg-[#D9540F] px-3 py-1.5 text-xs font-extrabold text-white">
              {formatSponsorshipPrice(totalInr, currency)}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0E1726] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-[#F5A879]" />
                <div>
                  <h3 className="text-base font-bold">
                    Sponsorship Cart ({totalCartQty})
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

            <div className="flex-1 overflow-y-auto overscroll-contain p-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingCart className="mx-auto h-10 w-10 text-[#C8C0B2]" />
                  <p className="mt-3 text-sm font-bold text-[#0E1726]">
                    Your sponsorship cart is empty.
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Add biryani meals, tea, or dates from the menu to begin.
                  </p>
                  <Link
                    href="/food/menu"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D9540F] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Browse Full Menu <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div className="rounded-2xl border border-black/[0.06] bg-white p-3.5 text-xs">
                    <p className="font-bold text-[#0E1726]">
                      Distribution City:{" "}
                      <span className="text-[#D9540F]">{cityObj.name}</span>
                    </p>
                    <p className="mt-1 text-[#6B7280]">
                      Intention:{" "}
                      <span className="font-semibold">{selectedIntention}</span>
                      {dedicationName ? ` · "${dedicationName}"` : ""}
                    </p>
                  </div>

                  {cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-3"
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
                        <p className="truncate text-sm font-bold text-[#0E1726]">
                          {item.name}
                        </p>
                        <p className="text-xs font-extrabold text-[#D9540F]">
                          {formatSponsorshipPrice(item.priceInInr * qty, currency)}
                        </p>
                        <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F4F3F1] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartLine(item.id, -1)}
                            className="p-0.5 text-[#0E1726]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartLine(item.id, 1)}
                            className="p-0.5 text-[#0E1726]"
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
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="shrink-0 border-t border-black/[0.06] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#6B7280]">
                    Subtotal ({currency})
                  </span>
                  <span className="text-xl font-extrabold text-[#0E1726]">
                    {formatSponsorshipPrice(totalInr, currency)}
                  </span>
                </div>
                <Link
                  href="/food/checkout"
                  onClick={() => setCartOpen(false)}
                  className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#D9540F] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#BF470B]"
                >
                  Proceed to Sponsorship Checkout{" "}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
