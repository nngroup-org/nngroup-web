import type { SectorSlug } from "@/types/cms";

export interface SectorTheme {
  name: string;
  pageBg: string;
  surfaceBg: string;
  surfaceBorder: string;
  accentHex: string;
  accentTextClass: string;
  accentBgClass: string;
  darkBgClass: string;
  darkTextClass: string;
  primaryBtnClass: string;
  badgeClass: string;
  heroMode: "alabaster-fade" | "split-gallery" | "full-dark-cinema" | "boutique-linen";
}

export const SECTOR_THEMES: Record<SectorSlug, SectorTheme> = {
  "travel-visa": {
    name: "Midnight Sapphire & Desert Sand",
    pageBg: "bg-[#F6F4EE]",
    surfaceBg: "bg-[#EFECE4]",
    surfaceBorder: "border-[#E0DBD0]",
    accentHex: "#D6A85A",
    accentTextClass: "text-[#9A7230]",
    accentBgClass: "bg-[#0E2439]",
    darkBgClass: "bg-gradient-to-br from-[#0A1B2B] via-[#102940] to-[#0B1E30]",
    darkTextClass: "text-[#F0D28C]",
    primaryBtnClass:
      "bg-[#0E2439] text-white hover:bg-[#163654] shadow-md transition",
    badgeClass: "bg-[#0E2439] text-[#F0D28C]",
    heroMode: "full-dark-cinema",
  },
  "real-estate": {
    name: "Travertine Stone & Burnished Bronze",
    pageBg: "bg-[#F5F1EA]",
    surfaceBg: "bg-[#ECE6DC]",
    surfaceBorder: "border-[#DFD7CA]",
    accentHex: "#AD8253",
    accentTextClass: "text-[#8C6438]",
    accentBgClass: "bg-[#1C1A18]",
    darkBgClass: "bg-gradient-to-br from-[#191715] via-[#26221E] to-[#1A1816]",
    darkTextClass: "text-[#DFBA8C]",
    primaryBtnClass:
      "bg-[#1C1A18] text-white hover:bg-[#2E2A26] shadow-md transition",
    badgeClass: "bg-[#AD8253] text-white",
    heroMode: "split-gallery",
  },
  ecommerce: {
    name: "Botanical Olive, Linen & Terracotta",
    pageBg: "bg-[#F8F6F1]",
    surfaceBg: "bg-[#EFECE3]",
    surfaceBorder: "border-[#E3DEC9]",
    accentHex: "#B87A3D",
    accentTextClass: "text-[#9A632D]",
    accentBgClass: "bg-[#1D2D24]",
    darkBgClass: "bg-gradient-to-br from-[#16241C] via-[#1F3328] to-[#17261D]",
    darkTextClass: "text-[#EBC896]",
    primaryBtnClass:
      "bg-[#1D2D24] text-white hover:bg-[#283E32] shadow-md transition",
    badgeClass: "bg-[#1D2D24] text-[#EBC896]",
    heroMode: "boutique-linen",
  },
  "business-setup": {
    name: "Sovereign Emerald & Alabaster",
    pageBg: "bg-[#F7F4EE]",
    surfaceBg: "bg-[#EFEAE1]",
    surfaceBorder: "border-[#E5DDD0]",
    accentHex: "#0F523F",
    accentTextClass: "text-[#0F523F]",
    accentBgClass: "bg-[#082B22]",
    darkBgClass: "bg-gradient-to-br from-[#06241C] via-[#0A382C] to-[#07281F]",
    darkTextClass: "text-[#F0D28C]",
    primaryBtnClass:
      "bg-[#082B22] text-white hover:bg-[#0D3F32] shadow-md transition",
    badgeClass: "bg-[#082B22] text-[#F0D28C]",
    heroMode: "alabaster-fade",
  },
  "madinah-tea-service": {
    name: "Roasted Arabian Espresso & Heritage Gold",
    pageBg: "bg-[#FAF6EF]",
    surfaceBg: "bg-[#F1E9DD]",
    surfaceBorder: "border-[#E4D8C6]",
    accentHex: "#E5C170",
    accentTextClass: "text-[#9B7228]",
    accentBgClass: "bg-[#221610]",
    darkBgClass: "bg-gradient-to-br from-[#1D120D] via-[#2C1C14] to-[#20140E]",
    darkTextClass: "text-[#F0D28C]",
    primaryBtnClass:
      "bg-gradient-to-r from-[#F0D38E] to-[#DFB760] text-[#1A120D] hover:brightness-105 shadow-md transition",
    badgeClass: "bg-[#E5C170] text-[#1D120D]",
    heroMode: "full-dark-cinema",
  },
  "construction-interior": {
    name: "Architectural Concrete, Walnut & Brass",
    pageBg: "bg-[#F4F1EB]",
    surfaceBg: "bg-[#EAE5DC]",
    surfaceBorder: "border-[#DCD5C8]",
    accentHex: "#B58B4C",
    accentTextClass: "text-[#8A6630]",
    accentBgClass: "bg-[#251F1B]",
    darkBgClass: "bg-gradient-to-br from-[#1F1A17] via-[#2D2520] to-[#211C19]",
    darkTextClass: "text-[#E6C58D]",
    primaryBtnClass:
      "bg-[#251F1B] text-white hover:bg-[#382F29] shadow-md transition",
    badgeClass: "bg-[#251F1B] text-[#E6C58D]",
    heroMode: "split-gallery",
  },
};
