"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface WhatsAppFloatProps {
  phone?: string;
}

export function WhatsAppFloat({ phone = "+919946183542" }: WhatsAppFloatProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const digits = phone.replace(/[^0-9]/g, "");
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hello NN Group, I would like to enquire about your services."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NN Group on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C170]/50 bg-[#05261D]/95 text-white shadow-[0_14px_34px_-6px_rgba(4,30,23,0.65)] backdrop-blur-md transition hover:border-[#E5C170] sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <span className="absolute right-2 top-2 flex h-2 w-2 sm:relative sm:right-auto sm:top-auto sm:h-2.5 sm:w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E] sm:h-2.5 sm:w-2.5" />
      </span>
      <MessageCircle className="h-5 w-5 text-[#E5C170] transition-transform group-hover:rotate-6" />
      <span className="hidden text-xs font-bold tracking-wide text-white sm:inline">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
