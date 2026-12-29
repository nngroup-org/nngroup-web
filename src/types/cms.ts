export type SectorSlug =
  | "business-setup"
  | "travel-visa"
  | "ecommerce"
  | "real-estate"
  | "madinah-tea-service"
  | "construction-interior";

export interface HeroSlide {
  src: string;
  label: string;
  alt: string;
}

export interface SiteSettings {
  id: string;
  brand_name: string;
  brand_subtitle: string;
  brand_tagline: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image: string;
  hero_slides?: HeroSlide[];
  hero_primary_cta: string;
  hero_secondary_cta: string;
  hero_badge_value: string;
  hero_badge_label: string;
  tea_eyebrow?: string;
  tea_title?: string;
  tea_subtitle?: string;
  tea_image?: string;
  tea_cta?: string;
  about_eyebrow: string;
  about_title: string;
  about_highlight_word: string;
  about_description: string;
  stat_clients: string;
  stat_clients_label: string;
  stat_countries: string;
  stat_countries_label: string;
  stat_experience: string;
  stat_experience_label: string;
  network_eyebrow: string;
  network_title: string;
  network_description: string;
  cta_title: string;
  cta_subtitle: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  story_video_url: string;
  updated_at?: string;
}

export interface SectorOffering {
  id: string;
  title: string;
  subtitle: string;
  price?: string;
  badge?: string;
  features: string[];
}

export interface SectorStep {
  step: string;
  title: string;
  description: string;
}

export interface SectorFaq {
  question: string;
  answer: string;
}

export interface Sector {
  id: string;
  slug: SectorSlug;
  title: string;
  short_title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  hero_description: string;
  image: string;
  hero_image: string;
  icon: "briefcase" | "plane" | "shopping-cart" | "building" | "coffee" | "hammer" | "hardhat";
  stats: { value: string; label: string }[];
  highlights: string[];
  offerings: SectorOffering[];
  process: SectorStep[];
  faqs: SectorFaq[];
  display_order: number;
  active: boolean;
}

export interface EcommerceProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  compare_price?: number;
  currency: string;
  image: string;
  badge?: string;
  rating: number;
  reviews_count: number;
  stock: number;
  short_description: string;
  featured: boolean;
}

export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  country: string;
  category: "Holiday Package" | "Visa Service" | "Corporate Travel" | "Umrah & Pilgrimage";
  duration: string;
  price: string;
  image: string;
  badge?: string;
  inclusions: string[];
  featured: boolean;
}

export interface RealEstateProperty {
  id: string;
  title: string;
  location: string;
  category: "Luxury Villas" | "Apartments" | "Off-Plan" | "Commercial";
  badge: string;
  yield_label: string;
  beds: string;
  baths: string;
  area: string;
  image: string;
  featured: boolean;
  active: boolean;
}

export interface MadinahCatalogItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Beverages & Tea" | "Biryani Meals" | "Dates & Full-Day";
  price_inr: number;
  image: string;
  badge?: string;
  presets: number[];
  active: boolean;
  display_order: number;
}

export interface CountryMarket {
  id: string;
  name: string;
  code: string;
  flag: string;
  region: "GCC" | "South Asia" | "Southeast Asia";
  hub_city: string;
  description: string;
  services: string[];
  office_address: string;
  active: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  sector: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  read_time: string;
  published_at: string;
  featured: boolean;
}

export interface Enquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  sector: string;
  country: string;
  message: string;
  source: string;
  status: "new" | "contacted" | "qualified" | "closed";
  created_at: string;
}

export interface CMSStorePayload {
  settings: SiteSettings;
  sectors: Sector[];
  products: EcommerceProduct[];
  travelPackages: TravelPackage[];
  properties: RealEstateProperty[];
  madinahItems: MadinahCatalogItem[];
  countries: CountryMarket[];
  testimonials: Testimonial[];
  insights: InsightArticle[];
  enquiries: Enquiry[];
  source: "supabase" | "local-seed";
}
