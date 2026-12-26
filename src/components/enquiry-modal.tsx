"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, X } from "lucide-react";
import { useSubmitEnquiry } from "@/hooks/use-cms";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultSector: string;
  defaultSubject?: string;
}

const SECTORS = [
  "Business Setup & Registrations",
  "Travel, Visa & Tourism",
  "E-Commerce Solutions",
  "Real Estate & Properties",
  "Madinah Al-Munawwarah Tea Service",
  "Construction & Interior Design",
];

const COUNTRIES = ["UAE", "Saudi Arabia", "Qatar", "Bahrain", "India", "Malaysia", "Other"];

function EnquiryModalBody({
  onClose,
  defaultSector,
  defaultSubject,
}: Omit<EnquiryModalProps, "open">) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState(defaultSector);
  const [country, setCountry] = useState("UAE");
  const [message, setMessage] = useState(
    defaultSubject
      ? `Enquiry regarding: ${defaultSubject}. Please share details and availability.`
      : ""
  );
  const [submitted, setSubmitted] = useState(false);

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
        source: "modal-enquiry",
      });
      setSubmitted(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      // handled by mutation.error
    }
  };

  return (
    <div className="p-6">
      {submitted ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#062C22]/10 text-[#062C22]">
            <CheckCircle2 className="h-8 w-8 text-[#0F523F]" />
          </div>
          <h4 className="mt-4 text-lg font-bold text-[#0F231D]">
            Enquiry Received Successfully
          </h4>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[#556B63]">
            Thank you for contacting NN Group. A dedicated advisor for{" "}
            <span className="font-semibold text-[#062C22]">{sector}</span> will reach out shortly.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="btn-gold mt-6 rounded-full px-7 py-2.5 text-sm font-semibold"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
                Full Name *
              </label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ahmed Al-Mansoor"
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F] focus:ring-2 focus:ring-[#0A3D2F]/15"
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
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F] focus:ring-2 focus:ring-[#0A3D2F]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F] focus:ring-2 focus:ring-[#0A3D2F]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
                Target Country
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F]"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
              Business Sector *
            </label>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F]"
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#2C413A]">
              Requirement Details *
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your company setup, visa/travel dates, Madinah tea sponsorship, or construction & interior plans..."
              className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3.5 py-2.5 text-sm text-[#0F231D] outline-none transition focus:border-[#0A3D2F] focus:ring-2 focus:ring-[#0A3D2F]/15"
            />
          </div>

          {mutation.isError && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
              {(mutation.error as Error)?.message || "Unable to submit enquiry."}
            </p>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold disabled:opacity-60"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending Enquiry...
              </>
            ) : (
              <>
                Submit Enquiry <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export function EnquiryModal({
  open,
  onClose,
  defaultSector,
  defaultSubject,
}: EnquiryModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E5C170]/25 bg-[#FAF9F6] shadow-2xl"
          >
            <div className="bg-gradient-to-r from-[#062C22] via-[#093C2E] to-[#062C22] px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E5C170] uppercase">
                    — Direct Advisory Desk
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight">
                    Start Your Global Enquiry
                  </h3>
                  <p className="mt-0.5 text-xs text-white/75">
                    Our regional specialists respond within 2 business hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <EnquiryModalBody
              key={`${defaultSector}::${defaultSubject || ""}`}
              onClose={onClose}
              defaultSector={defaultSector}
              defaultSubject={defaultSubject}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
