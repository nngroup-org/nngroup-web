"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Heart,
  ShieldCheck,
  Utensils,
} from "lucide-react";

export default function FoodImpactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-[11px] font-bold tracking-[0.22em] text-[#D9540F] uppercase">
          COMMUNITY IMPACT &amp; BLESSING
        </p>
        <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0E1726] sm:text-5xl">
          Every Meal Shared Is a Continuous Act of Kindness.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          Through NN Group&apos;s dedicated Food for Makkah &amp; Madinah initiative,
          donors around the world nourish pilgrims, visitors, and families in need every
          single day.
        </p>
      </div>

      {/* Big Impact Numbers */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: "48,290+", label: "Hot Biryani Meals Distributed" },
          { value: "125,400+", label: "Cups of Tea & Drinks Served" },
          { value: "2 Holy Cities", label: "Makkah & Madinah Operations" },
          { value: "100%", label: "Free Charity & WhatsApp Proof" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-2xs"
          >
            <p className="text-3xl font-extrabold text-[#D9540F]">{stat.value}</p>
            <p className="mt-2 text-xs font-bold text-[#4B5563]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* 3 Pillars */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "Zero Administrative Deduction",
            desc: "Your sponsorship goes straight into freshly prepared food, water, and direct hand-to-hand pilgrim distribution.",
          },
          {
            icon: Utensils,
            title: "Daily Fresh Preparation",
            desc: "Chicken, Beef, and Mutton Biryani, traditional Madinah black & milk tea, and blessed Ajwa dates prepared fresh daily.",
          },
          {
            icon: Camera,
            title: "Direct Visual Accountability",
            desc: "Photos and short video clips are shared directly on your WhatsApp so you can verify your charity with peace of mind.",
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-3xl border border-black/[0.06] bg-white p-7 shadow-2xs"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCEADE] text-[#D9540F]">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-lg font-extrabold text-[#0E1726]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Sacred Dua & Blessing Banner */}
      <div className="mt-12 rounded-[28px] bg-[#0E1726] px-6 py-12 text-center text-white shadow-xl sm:px-14">
        <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-[#F5A879] uppercase">
          Prayer &amp; Blessing
        </span>
        <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
          A Prayer for the Donors &amp; Guests of Makkah &amp; Madinah
        </h2>
        <p
          dir="rtl"
          className="mx-auto mt-6 max-w-3xl text-xl leading-loose font-medium text-[#FCEADE] sm:text-2xl"
        >
          &ldquo;اللهم تقبل هذه الصدقة منا ومن أهلنا، واجعلها نوراً ومغفرةً وبركةً لا تنتهي.
          اللهم اجعل كل حبة طعام وقطرة ماء رزقاً وعافية لزوار حرميك الشريفين في مكة والمدينة،
          وأنزل السكينة على قلوبنا في الدنيا والآخرة.&rdquo;
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/65 sm:text-sm">
          &ldquo;O Allah, accept this charity from us and our families, and make it an
          unending light, forgiveness, and blessing for the guests of Your Two Holy
          Sanctuaries in Makkah and Madinah.&rdquo;
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/food/menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#D9540F] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#BF470B]"
          >
            <Heart className="h-4 w-4" /> Sponsor a Meal Now{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
