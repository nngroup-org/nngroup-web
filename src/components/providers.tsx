"use client";

import React, { createContext, useContext, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { EnquiryModal } from "@/components/enquiry-modal";
import { ToastProvider } from "@/components/toast-provider";

interface EnquiryModalContextValue {
  openEnquiry: (options?: { sector?: string; subject?: string }) => void;
  closeEnquiry: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  openEnquiry: () => {},
  closeEnquiry: () => {},
});

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [defaultSector, setDefaultSector] = useState("Business Setup & Registrations");
  const [defaultSubject, setDefaultSubject] = useState("");

  const openEnquiry = (options?: { sector?: string; subject?: string }) => {
    if (options?.sector) setDefaultSector(options.sector);
    setDefaultSubject(options?.subject || "");
    setModalOpen(true);
  };

  const closeEnquiry = () => setModalOpen(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <EnquiryModalContext.Provider value={{ openEnquiry, closeEnquiry }}>
          {children}
          <EnquiryModal
            open={modalOpen}
            onClose={closeEnquiry}
            defaultSector={defaultSector}
            defaultSubject={defaultSubject}
          />
        </EnquiryModalContext.Provider>
      </ToastProvider>
    </QueryClientProvider>
  );
}
