export type SponsorshipCurrencyCode = "INR" | "AED" | "SAR" | "MYR" | "USD";

export interface CurrencyConfig {
  code: SponsorshipCurrencyCode;
  symbol: string;
  label: string;
  rateFromInr: number;
}

export const SPONSORSHIP_CURRENCIES: Record<SponsorshipCurrencyCode, CurrencyConfig> = {
  INR: { code: "INR", symbol: "₹", label: "INR", rateFromInr: 1 },
  SAR: { code: "SAR", symbol: "SAR ", label: "SAR", rateFromInr: 0.044 },
  AED: { code: "AED", symbol: "AED ", label: "AED", rateFromInr: 0.043 },
  MYR: { code: "MYR", symbol: "RM ", label: "MYR", rateFromInr: 0.052 },
  USD: { code: "USD", symbol: "$", label: "USD", rateFromInr: 0.012 },
};

export function formatSponsorshipPrice(
  priceInInr: number,
  currencyCode: SponsorshipCurrencyCode
): string {
  const cfg = SPONSORSHIP_CURRENCIES[currencyCode];
  const converted = priceInInr * cfg.rateFromInr;
  if (currencyCode === "INR") {
    return `${cfg.symbol}${Math.round(converted).toLocaleString("en-IN")}`;
  }
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

export interface SponsorshipItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Beverages & Tea" | "Biryani Meals" | "Dates & Full-Day";
  priceInInr: number;
  image: string;
  badge?: string;
  presets: number[];
}

export const MADINAH_CATALOG: SponsorshipItem[] = [
  {
    id: "tea-milk",
    name: "Traditional Milk Tea",
    subtitle: "Freshly brewed warm chai served to pilgrims & visitors",
    category: "Beverages & Tea",
    priceInInr: 25,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85",
    badge: "Most Sponsored",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "tea-black",
    name: "Madinah Black Tea",
    subtitle: "Aromatic traditional amber black tea with mint & cardamom",
    category: "Beverages & Tea",
    priceInInr: 25,
    image:
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=900&q=85",
    badge: "Classic",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "fresh-lime",
    name: "Fresh Lime Juice",
    subtitle: "Chilled refreshing citrus drink distributed in warm weather",
    category: "Beverages & Tea",
    priceInInr: 25,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani + Water",
    subtitle: "Freshly cooked aromatic biryani meal box with bottled water",
    category: "Biryani Meals",
    priceInInr: 299,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85",
    badge: "Popular Meal",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "beef-biryani",
    name: "Beef Biryani + Water",
    subtitle: "Hearty slow-cooked spiced beef biryani served hot with water",
    category: "Biryani Meals",
    priceInInr: 374,
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=85",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani + Water",
    subtitle: "Premium tender mutton biryani meal box with bottled water",
    category: "Biryani Meals",
    priceInInr: 424,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85",
    badge: "Premium",
    presets: [1, 10, 20, 50, 100],
  },
  {
    id: "fresh-ajwa",
    name: "Fresh Madinah Ajwa Dates",
    subtitle: "Blessed Madinah Ajwa dates distributed to fasting & visiting pilgrims",
    category: "Dates & Full-Day",
    priceInInr: 1670,
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=85",
    badge: "Madinah Origin",
    presets: [1, 5, 10, 20, 50],
  },
  {
    id: "one-day-food",
    name: "One Day Complete Food",
    subtitle: "Full-day nourishment: Breakfast, Lunch & Dinner with fresh water",
    category: "Dates & Full-Day",
    priceInInr: 997,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",
    badge: "Full Day Pack",
    presets: [1, 5, 10, 20, 50],
  },
];

export const CHARITY_INTENTIONS = [
  "For my parents",
  "For deceased family member",
  "For my family",
  "General Charity",
  "For Healing & Health",
  "Other",
] as const;

export const HOLY_CITIES = [
  {
    id: "madinah",
    name: "Madinah Al-Munawwarah",
    subtitle: "Around Masjid an-Nabawi gates, pilgrim zones & needy families",
  },
  {
    id: "makkah",
    name: "Makkah Al-Mukarramah",
    subtitle: "Around Masjid Al-Haram, pilgrim accommodations & needy districts",
  },
] as const;
