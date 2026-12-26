import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "NN Group — Noor Ala Noor Global Trading & Tourism",
  description:
    "One Partner for Global Growth. End-to-end solutions for business setup, travel, visa, tourism, e-commerce, luxury real estate, Madinah Al-Munawwarah tea service, and construction & interior design across GCC and India.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F5F3EE] text-[#0F231D] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
