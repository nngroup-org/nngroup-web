"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import {
  CHARITY_INTENTIONS,
  HOLY_CITIES,
  formatSponsorshipPrice,
} from "@/lib/madinah-catalog";
import { useFoodStore } from "@/modules/food/context/food-store-context";
import { useSubmitEnquiry } from "@/hooks/use-cms";
import { useToast } from "@/components/toast-provider";
import { cn } from "@/lib/utils";

export default function FoodCheckoutPage() {
  const {
    settings,
    cart,
    totalInr,
    currency,
    selectedCity,
    setSelectedCity,
    cityObj,
    selectedIntention,
    setSelectedIntention,
    dedicationName,
    setDedicationName,
    updateCartLine,
    removeCartLine,
    clearCart,
  } = useFoodStore();

  const { toast } = useToast();
  const enquiryMutation = useSubmitEnquiry();

  const [donorName, setDonorName] = useState("");
  const [donorWhatsapp, setDonorWhatsapp] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [orderComplete, setOrderComplete] = useState<{
    summary: string;
    totalFormatted: string;
    cityLabel: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemList = cart
      .map(
        (l) =>
          `${l.qty}x ${l.item.name} (${formatSponsorshipPrice(
            l.item.priceInInr * l.qty,
            currency
          )})`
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
        sector: "Food for Makkah & Madinah (Sponsorship)",
        country: "Saudi Arabia",
        message: fullMessage,
        source: "food-module-checkout",
      });

      setOrderComplete({
        summary: itemList,
        totalFormatted: grandTotal,
        cityLabel: cityObj.name,
      });
      clearCart();
      toast.success("Sponsorship confirmed! Tap WhatsApp for payment & proof.");
    } catch {
      toast.error("Failed to submit sponsorship. Please try again.");
    }
  };

  const whatsappConfirmUrl = orderComplete
    ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
        `Assalamu Alaikum NN Group,\n\nI just placed a Food Sponsorship:\n• City: ${orderComplete.cityLabel}\n• Intention: ${selectedIntention}${
          dedicationName ? `\n• In Name Of: ${dedicationName}` : ""
        }\n• Order: ${orderComplete.summary}\n• Total: ${orderComplete.totalFormatted}\n\nPlease share payment link & WhatsApp distribution proof.`
      )}`
    : "#";

  if (orderComplete) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[28px] border border-black/[0.06] bg-white p-8 shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCEADE] text-[#D9540F]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-[#0E1726]">
            Sponsorship Confirmed — JazakAllahu Khairan
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
            Our <span className="font-bold text-[#0E1726]">{orderComplete.cityLabel}</span>{" "}
            team has logged your sponsorship for{" "}
            <span className="font-bold text-[#D9540F]">
              {orderComplete.totalFormatted}
            </span>
            . Tap below to complete payment &amp; receive WhatsApp photo/video proof.
          </p>

          <div className="mt-7 space-y-3">
            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9540F] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#BF470B]"
            >
              <MessageCircle className="h-4 w-4" /> Confirm &amp; Pay via WhatsApp
            </a>
            <Link
              href="/food/menu"
              className="block w-full rounded-full border border-black/10 bg-[#FAF8F5] py-3 text-xs font-bold text-[#0E1726]"
            >
              Browse More Meals
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <div className="rounded-[28px] border border-black/[0.06] bg-white p-10">
          <ShoppingCart className="mx-auto h-12 w-12 text-[#C8C0B2]" />
          <h1 className="mt-4 text-xl font-extrabold text-[#0E1726]">
            Your Sponsorship Cart Is Empty
          </h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            Select biryani meals, Madinah tea, or Ajwa dates from our menu to start a
            sponsorship.
          </p>
          <Link
            href="/food/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D9540F] px-7 py-3 text-sm font-bold text-white"
          >
            Explore Sponsorship Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/food/menu"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] hover:text-[#0E1726]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Continue Browsing Menu
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E1726]">
        Sponsorship Checkout
      </h1>
      <p className="mt-1 text-sm text-[#6B7280]">
        Confirm your Holy City, intention (Niyyah), and WhatsApp number for visual proof.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: City, Intention & Donor Form */}
        <form
          id="food-full-checkout"
          onSubmit={handleSubmit}
          className="space-y-6 lg:col-span-7"
        >
          {/* 1. Holy City */}
          <div className="rounded-3xl border border-black/[0.06] bg-white p-6">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#D9540F] uppercase">
              01 · Distribution City
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HOLY_CITIES.map((city) => {
                const active = selectedCity === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCity(city.id)}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition",
                      active
                        ? "border-[#0E1726] bg-[#0E1726]/[0.03] ring-1 ring-[#0E1726]"
                        : "border-black/10 bg-[#FAF8F5] hover:border-black/25"
                    )}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0E1726]">
                        {city.name}
                      </p>
                      <p className="mt-1 text-[11px] text-[#6B7280]">
                        {city.subtitle}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                        active
                          ? "border-[#0E1726] bg-[#0E1726] text-white"
                          : "border-black/20 bg-white"
                      )}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Intention & Dedication */}
          <div className="rounded-3xl border border-black/[0.06] bg-white p-6">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#D9540F] uppercase">
              02 · Intention (Niyyah)
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CHARITY_INTENTIONS.map((intent) => (
                <button
                  key={intent}
                  type="button"
                  onClick={() => setSelectedIntention(intent)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-bold transition",
                    selectedIntention === intent
                      ? "bg-[#D9540F] text-white"
                      : "border border-black/10 bg-[#FAF8F5] text-[#374151]"
                  )}
                >
                  {intent}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-bold text-[#374151]">
                Optional Name / Dedication Note
              </label>
              <input
                value={dedicationName}
                onChange={(e) => setDedicationName(e.target.value)}
                placeholder="e.g. In loving memory of my parents..."
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-4 py-3 text-base outline-none focus:border-[#D9540F] focus:bg-white sm:text-sm"
              />
            </div>
          </div>

          {/* 3. Donor Contact Details */}
          <div className="rounded-3xl border border-black/[0.06] bg-white p-6">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#D9540F] uppercase">
              03 · Donor Details (For WhatsApp Proof)
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-[#374151]">
                  Full Name *
                </label>
                <input
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-4 py-3 text-base outline-none focus:border-[#D9540F] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#374151]">
                  WhatsApp Number *
                </label>
                <input
                  required
                  value={donorWhatsapp}
                  onChange={(e) => setDonorWhatsapp(e.target.value)}
                  placeholder="+91 / +966 / +971..."
                  className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-4 py-3 text-base outline-none focus:border-[#D9540F] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#374151]">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-4 py-3 text-base outline-none focus:border-[#D9540F] focus:bg-white sm:text-sm"
                />
              </div>
            </div>
          </div>
        </form>

        {/* Right: Sticky Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#0E1726]">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3">
              {cart.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl border border-black/[0.05] bg-[#FAF8F5] p-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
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
                    <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-white px-2 py-0.5 ring-1 ring-black/10">
                      <button
                        type="button"
                        onClick={() => updateCartLine(item.id, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartLine(item.id, 1)}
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

            <div className="mt-5 space-y-2 border-t border-black/[0.06] pt-4 text-sm">
              <div className="flex justify-between text-[#6B7280]">
                <span>Distribution City</span>
                <span className="font-bold text-[#0E1726]">{cityObj.name}</span>
              </div>
              <div className="flex justify-between text-[#6B7280]">
                <span>Distribution Fee</span>
                <span className="font-bold text-emerald-700">100% Free</span>
              </div>
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-sm font-bold text-[#0E1726]">
                  Total ({currency})
                </span>
                <span className="text-2xl font-extrabold text-[#D9540F]">
                  {formatSponsorshipPrice(totalInr, currency)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="food-full-checkout"
              disabled={enquiryMutation.isPending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D9540F] py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#BF470B] disabled:opacity-60"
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
        </div>
      </div>
    </div>
  );
}
