"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useSubmitEnquiry } from "@/hooks/use-cms";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState("Business Setup & Registrations");
  const [country, setCountry] = useState("UAE");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const mutation = useSubmitEnquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync({
        full_name: fullName,
        email,
        phone,
        sector,
        country,
        message,
        source: "contact-page",
      });
      setDone(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      // handled via mutation.error
    }
  };

  if (done) {
    return (
      <div className="rounded-[24px] border border-[#E6E0D3] bg-white p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#062C22]/10 text-[#0F523F]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#0F231D]">Message Sent to NN Group</h3>
        <p className="mt-2 text-sm text-[#556B63]">
          Your enquiry has been logged in our CRM. Our regional team will contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="btn-gold mt-6 rounded-full px-6 py-2.5 text-sm font-bold"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[24px] border border-[#E6E0D3] bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F231D]">Send Us an Enquiry</h2>
        <p className="mt-1 text-sm text-[#556B63]">
          All submissions sync directly to our Admin CMS lead desk.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#2C413A]">Full Name *</label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
            Phone / WhatsApp *
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 99461 83542"
            className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#2C413A]">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
            Target Market
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
          >
            {["UAE", "Saudi Arabia", "Qatar", "Bahrain", "India", "Malaysia", "Other"].map(
              (c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#2C413A]">Sector *</label>
        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
        >
          {[
            "Business Setup & Registrations",
            "Travel, Visa & Tourism",
            "E-Commerce Solutions",
            "Real Estate & Properties",
            "Madinah Al-Munawwarah Tea Service",
            "Construction & Interior Design",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#2C413A]">Message *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project, visa requirements, product order, or trade RFQ..."
          className="w-full rounded-xl border border-[#DDD7CA] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#062C22] focus:bg-white"
        />
      </div>

      {mutation.isError && (
        <p className="rounded-xl bg-red-50 px-4 py-2 text-xs font-medium text-red-700">
          {(mutation.error as Error)?.message || "Submission failed."}
        </p>
      )}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold disabled:opacity-60"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Submit Enquiry <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
