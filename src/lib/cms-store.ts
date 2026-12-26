import { promises as fs } from "fs";
import path from "path";
import { getInitialSeedPayload } from "@/lib/seed-data";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import type {
  CMSStorePayload,
  CountryMarket,
  EcommerceProduct,
  Enquiry,
  InsightArticle,
  Sector,
  SiteSettings,
  Testimonial,
  TravelPackage,
} from "@/types/cms";

const LOCAL_STORE_PATH = path.join(process.cwd(), ".nn-cms-store.json");

async function readLocalStore(): Promise<CMSStorePayload> {
  const seed = getInitialSeedPayload();
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as CMSStorePayload;
    const validParsedSectors = (parsed.sectors || []).filter(
      (s) => (s.slug as string) !== "makkah-hospitality"
    );
    const existingSlugs = new Set(validParsedSectors.map((s) => s.slug));
    const missingSectors = seed.sectors.filter((s) => !existingSlugs.has(s.slug));
    const mergedSectors = [...validParsedSectors, ...missingSectors].sort(
      (a, b) => a.display_order - b.display_order
    );
    return { ...seed, ...parsed, sectors: mergedSectors, source: "local-seed" };
  } catch {
    try {
      await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(seed, null, 2), "utf-8");
    } catch {
      // Ignore write failures in read-only runtimes
    }
    return seed;
  }
}

async function writeLocalStore(data: CMSStorePayload): Promise<void> {
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getCMSData(): Promise<CMSStorePayload> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      try {
        const [
          settingsRes,
          sectorsRes,
          productsRes,
          travelRes,
          countriesRes,
          testimonialsRes,
          insightsRes,
          enquiriesRes,
        ] = await Promise.all([
          supabase.from("site_settings").select("*").eq("id", "default").maybeSingle(),
          supabase.from("sectors").select("*").order("display_order", { ascending: true }),
          supabase.from("ecommerce_products").select("*").order("created_at", { ascending: false }),
          supabase.from("travel_packages").select("*").order("created_at", { ascending: false }),
          supabase.from("countries").select("*"),
          supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
          supabase.from("insights").select("*").order("published_at", { ascending: false }),
          supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        ]);

        const seed = getInitialSeedPayload();
        return {
          settings: (settingsRes.data as SiteSettings | null) || seed.settings,
          sectors:
            sectorsRes.data && sectorsRes.data.length > 0
              ? (sectorsRes.data as Sector[])
              : seed.sectors,
          products:
            productsRes.data && productsRes.data.length > 0
              ? (productsRes.data as EcommerceProduct[])
              : seed.products,
          travelPackages:
            travelRes.data && travelRes.data.length > 0
              ? (travelRes.data as TravelPackage[])
              : seed.travelPackages,
          countries:
            countriesRes.data && countriesRes.data.length > 0
              ? (countriesRes.data as CountryMarket[])
              : seed.countries,
          testimonials:
            testimonialsRes.data && testimonialsRes.data.length > 0
              ? (testimonialsRes.data as Testimonial[])
              : seed.testimonials,
          insights:
            insightsRes.data && insightsRes.data.length > 0
              ? (insightsRes.data as InsightArticle[])
              : seed.insights,
          enquiries:
            enquiriesRes.data && enquiriesRes.data.length > 0
              ? (enquiriesRes.data as Enquiry[])
              : seed.enquiries,
          source: "supabase",
        };
      } catch (err) {
        console.error("Supabase read error, falling back to local store:", err);
      }
    }
  }
  return readLocalStore();
}

export async function updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getCMSData();
  const updated: SiteSettings = {
    ...current.settings,
    ...patch,
    id: "default",
    updated_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("site_settings").upsert(updated);
      return updated;
    }
  }

  const local = await readLocalStore();
  local.settings = updated;
  await writeLocalStore(local);
  return updated;
}

export async function upsertSector(sector: Sector): Promise<Sector> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("sectors").upsert(sector);
      return sector;
    }
  }
  const local = await readLocalStore();
  const idx = local.sectors.findIndex((s) => s.id === sector.id || s.slug === sector.slug);
  if (idx >= 0) local.sectors[idx] = sector;
  else local.sectors.push(sector);
  await writeLocalStore(local);
  return sector;
}

export async function upsertProduct(product: EcommerceProduct): Promise<EcommerceProduct> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("ecommerce_products").upsert(product);
      return product;
    }
  }
  const local = await readLocalStore();
  const idx = local.products.findIndex((p) => p.id === product.id);
  if (idx >= 0) local.products[idx] = product;
  else local.products.unshift(product);
  await writeLocalStore(local);
  return product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("ecommerce_products").delete().eq("id", id);
      return;
    }
  }
  const local = await readLocalStore();
  local.products = local.products.filter((p) => p.id !== id);
  await writeLocalStore(local);
}

export async function upsertTravelPackage(pkg: TravelPackage): Promise<TravelPackage> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("travel_packages").upsert(pkg);
      return pkg;
    }
  }
  const local = await readLocalStore();
  const idx = local.travelPackages.findIndex((t) => t.id === pkg.id);
  if (idx >= 0) local.travelPackages[idx] = pkg;
  else local.travelPackages.unshift(pkg);
  await writeLocalStore(local);
  return pkg;
}

export async function deleteTravelPackage(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("travel_packages").delete().eq("id", id);
      return;
    }
  }
  const local = await readLocalStore();
  local.travelPackages = local.travelPackages.filter((t) => t.id !== id);
  await writeLocalStore(local);
}

export async function upsertTestimonial(item: Testimonial): Promise<Testimonial> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("testimonials").upsert(item);
      return item;
    }
  }
  const local = await readLocalStore();
  const idx = local.testimonials.findIndex((t) => t.id === item.id);
  if (idx >= 0) local.testimonials[idx] = item;
  else local.testimonials.unshift(item);
  await writeLocalStore(local);
  return item;
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("testimonials").delete().eq("id", id);
      return;
    }
  }
  const local = await readLocalStore();
  local.testimonials = local.testimonials.filter((t) => t.id !== id);
  await writeLocalStore(local);
}

export async function upsertInsight(article: InsightArticle): Promise<InsightArticle> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("insights").upsert(article);
      return article;
    }
  }
  const local = await readLocalStore();
  const idx = local.insights.findIndex((i) => i.id === article.id);
  if (idx >= 0) local.insights[idx] = article;
  else local.insights.unshift(article);
  await writeLocalStore(local);
  return article;
}

export async function deleteInsight(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("insights").delete().eq("id", id);
      return;
    }
  }
  const local = await readLocalStore();
  local.insights = local.insights.filter((i) => i.id !== id);
  await writeLocalStore(local);
}

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "created_at">
): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: `enq-${Date.now()}`,
    status: "new",
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("enquiries").insert(enquiry);
      return enquiry;
    }
  }

  const local = await readLocalStore();
  local.enquiries.unshift(enquiry);
  await writeLocalStore(local);
  return enquiry;
}

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry["status"]
): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("enquiries").update({ status }).eq("id", id);
      return;
    }
  }
  const local = await readLocalStore();
  const item = local.enquiries.find((e) => e.id === id);
  if (item) item.status = status;
  await writeLocalStore(local);
}
