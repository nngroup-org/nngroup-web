import { promises as fs } from "fs";
import path from "path";
import { getInitialSeedPayload } from "@/lib/seed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { getAuthenticatedAdminSupabase } from "@/lib/admin-auth";
import { deleteCloudinaryByUrl, deleteCloudinaryUrls } from "@/lib/cloudinary";
import type {
  CMSStorePayload,
  CountryMarket,
  EcommerceProduct,
  Enquiry,
  InsightArticle,
  MadinahCatalogItem,
  RealEstateProperty,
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
    const parsed = JSON.parse(raw) as Partial<CMSStorePayload>;
    return {
      ...seed,
      ...parsed,
      settings: { ...seed.settings, ...(parsed.settings || {}) },
      properties:
        parsed.properties && parsed.properties.length > 0
          ? parsed.properties
          : seed.properties,
      madinahItems:
        parsed.madinahItems && parsed.madinahItems.length > 0
          ? parsed.madinahItems
          : seed.madinahItems,
      source: "local-seed",
    };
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
    const publicClient = getSupabaseClient();
    const adminClient = await getAuthenticatedAdminSupabase();
    if (publicClient) {
      try {
        const [
          settingsRes,
          sectorsRes,
          productsRes,
          travelRes,
          propertiesRes,
          madinahRes,
          countriesRes,
          testimonialsRes,
          insightsRes,
          enquiriesRes,
        ] = await Promise.all([
          publicClient.from("site_settings").select("*").eq("id", "default").maybeSingle(),
          publicClient.from("sectors").select("*").order("display_order", { ascending: true }),
          publicClient.from("ecommerce_products").select("*").order("created_at", { ascending: false }),
          publicClient.from("travel_packages").select("*").order("created_at", { ascending: false }),
          publicClient.from("real_estate_properties").select("*").order("created_at", { ascending: false }),
          publicClient.from("madinah_items").select("*").order("display_order", { ascending: true }),
          publicClient.from("countries").select("*"),
          publicClient.from("testimonials").select("*").order("created_at", { ascending: false }),
          publicClient.from("insights").select("*").order("published_at", { ascending: false }),
          (adminClient || publicClient)
            .from("enquiries")
            .select("*")
            .order("created_at", { ascending: false }),
        ]);

        const seed = getInitialSeedPayload();
        return {
          settings: settingsRes.data
            ? { ...seed.settings, ...(settingsRes.data as SiteSettings) }
            : seed.settings,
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
          properties:
            propertiesRes.data && propertiesRes.data.length > 0
              ? (propertiesRes.data as RealEstateProperty[])
              : seed.properties,
          madinahItems:
            madinahRes.data && madinahRes.data.length > 0
              ? (madinahRes.data as MadinahCatalogItem[])
              : seed.madinahItems,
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

export async function syncSeedToSupabase(): Promise<{ ok: boolean; message: string }> {
  const supabase = await getAuthenticatedAdminSupabase();
  if (!supabase) {
    return { ok: false, message: "Supabase is not configured in .env.local" };
  }

  const seed = getInitialSeedPayload();
  const results = await Promise.all([
    supabase.from("site_settings").upsert(seed.settings),
    supabase.from("sectors").upsert(seed.sectors),
    supabase.from("madinah_items").upsert(seed.madinahItems),
    supabase.from("real_estate_properties").upsert(seed.properties),
    supabase.from("ecommerce_products").upsert(seed.products),
    supabase.from("travel_packages").upsert(seed.travelPackages),
    supabase.from("countries").upsert(seed.countries),
    supabase.from("testimonials").upsert(seed.testimonials),
    supabase.from("insights").upsert(seed.insights),
    supabase.from("enquiries").upsert(seed.enquiries),
  ]);

  const firstErr = results.find((r) => r.error)?.error;
  if (firstErr) {
    return {
      ok: false,
      message: `${firstErr.message} — Make sure you ran supabase/schema.sql and added SUPABASE_SECRET_KEY in .env.local.`,
    };
  }
  return { ok: true, message: "All 10 Supabase tables synced with initial seed data!" };
}

export async function updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getCMSData();
  const updated: SiteSettings = {
    ...current.settings,
    ...patch,
    id: "default",
    updated_at: new Date().toISOString(),
  };

  // Detect any removed/replaced Cloudinary URLs in hero_image, tea_image, or hero_slides
  const oldUrls = [
    current.settings.hero_image,
    current.settings.tea_image,
    ...(current.settings.hero_slides || []).map((s) => s.src),
  ].filter(Boolean) as string[];
  const newUrlSet = new Set(
    [
      updated.hero_image,
      updated.tea_image,
      ...(updated.hero_slides || []).map((s) => s.src),
    ].filter(Boolean) as string[]
  );
  const removedUrls = oldUrls.filter((u) => !newUrlSet.has(u));

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("site_settings").upsert(updated);
    if (error) {
      console.error("Supabase updateSettings error:", error);
      throw new Error(`Supabase save failed: ${error.message}`);
    }
    await deleteCloudinaryUrls(removedUrls);
    return updated;
  }

  const local = await readLocalStore();
  local.settings = updated;
  await writeLocalStore(local);
  await deleteCloudinaryUrls(removedUrls);
  return updated;
}

export async function upsertSector(sector: Sector): Promise<Sector> {
  const current = await getCMSData();
  const existing = current.sectors.find(
    (s) => s.id === sector.id || s.slug === sector.slug
  );
  const replacedUrls = [
    existing?.image && existing.image !== sector.image ? existing.image : null,
    existing?.hero_image && existing.hero_image !== sector.hero_image
      ? existing.hero_image
      : null,
  ];

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("sectors").upsert(sector);
    if (error) throw new Error(`Supabase sector save failed: ${error.message}`);
    await deleteCloudinaryUrls(replacedUrls);
    return sector;
  }
  const local = await readLocalStore();
  const idx = local.sectors.findIndex((s) => s.id === sector.id || s.slug === sector.slug);
  if (idx >= 0) local.sectors[idx] = sector;
  else local.sectors.push(sector);
  await writeLocalStore(local);
  await deleteCloudinaryUrls(replacedUrls);
  return sector;
}

export async function upsertMadinahItem(
  item: MadinahCatalogItem
): Promise<MadinahCatalogItem> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("madinah_items").upsert(item);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return item;
  }
  const local = await readLocalStore();
  const idx = local.madinahItems.findIndex((m) => m.id === item.id);
  if (idx >= 0) local.madinahItems[idx] = item;
  else local.madinahItems.push(item);
  await writeLocalStore(local);
  return item;
}

export async function deleteMadinahItem(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.madinahItems.find((m) => m.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("madinah_items").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.image);
    return;
  }
  const local = await readLocalStore();
  local.madinahItems = local.madinahItems.filter((m) => m.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.image);
}

export async function upsertProperty(
  prop: RealEstateProperty
): Promise<RealEstateProperty> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("real_estate_properties").upsert(prop);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return prop;
  }
  const local = await readLocalStore();
  const idx = local.properties.findIndex((p) => p.id === prop.id);
  if (idx >= 0) local.properties[idx] = prop;
  else local.properties.unshift(prop);
  await writeLocalStore(local);
  return prop;
}

export async function deleteProperty(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.properties.find((p) => p.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("real_estate_properties").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.image);
    return;
  }
  const local = await readLocalStore();
  local.properties = local.properties.filter((p) => p.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.image);
}

export async function upsertProduct(product: EcommerceProduct): Promise<EcommerceProduct> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("ecommerce_products").upsert(product);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return product;
  }
  const local = await readLocalStore();
  const idx = local.products.findIndex((p) => p.id === product.id);
  if (idx >= 0) local.products[idx] = product;
  else local.products.unshift(product);
  await writeLocalStore(local);
  return product;
}

export async function deleteProduct(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.products.find((p) => p.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("ecommerce_products").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.image);
    return;
  }
  const local = await readLocalStore();
  local.products = local.products.filter((p) => p.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.image);
}

export async function upsertTravelPackage(pkg: TravelPackage): Promise<TravelPackage> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("travel_packages").upsert(pkg);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return pkg;
  }
  const local = await readLocalStore();
  const idx = local.travelPackages.findIndex((t) => t.id === pkg.id);
  if (idx >= 0) local.travelPackages[idx] = pkg;
  else local.travelPackages.unshift(pkg);
  await writeLocalStore(local);
  return pkg;
}

export async function deleteTravelPackage(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.travelPackages.find((t) => t.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("travel_packages").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.image);
    return;
  }
  const local = await readLocalStore();
  local.travelPackages = local.travelPackages.filter((t) => t.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.image);
}

export async function upsertCountry(country: CountryMarket): Promise<CountryMarket> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("countries").upsert(country);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return country;
  }
  const local = await readLocalStore();
  const idx = local.countries.findIndex((c) => c.id === country.id);
  if (idx >= 0) local.countries[idx] = country;
  else local.countries.push(country);
  await writeLocalStore(local);
  return country;
}

export async function upsertTestimonial(item: Testimonial): Promise<Testimonial> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("testimonials").upsert(item);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return item;
  }
  const local = await readLocalStore();
  const idx = local.testimonials.findIndex((t) => t.id === item.id);
  if (idx >= 0) local.testimonials[idx] = item;
  else local.testimonials.unshift(item);
  await writeLocalStore(local);
  return item;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.testimonials.find((t) => t.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.avatar);
    return;
  }
  const local = await readLocalStore();
  local.testimonials = local.testimonials.filter((t) => t.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.avatar);
}

export async function upsertInsight(article: InsightArticle): Promise<InsightArticle> {
  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("insights").upsert(article);
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return article;
  }
  const local = await readLocalStore();
  const idx = local.insights.findIndex((i) => i.id === article.id);
  if (idx >= 0) local.insights[idx] = article;
  else local.insights.unshift(article);
  await writeLocalStore(local);
  return article;
}

export async function deleteInsight(id: string): Promise<void> {
  const current = await getCMSData();
  const target = current.insights.find((i) => i.id === id);

  if (isSupabaseConfigured()) {
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("insights").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    await deleteCloudinaryByUrl(target?.image);
    return;
  }
  const local = await readLocalStore();
  local.insights = local.insights.filter((i) => i.id !== id);
  await writeLocalStore(local);
  await deleteCloudinaryByUrl(target?.image);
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
    const supabase = (await getAuthenticatedAdminSupabase()) || getSupabaseClient();
    if (!supabase) throw new Error("Supabase client unavailable.");
    const { error } = await supabase.from("enquiries").insert(enquiry);
    if (error) throw new Error(`Supabase enquiry save failed: ${error.message}`);
    return enquiry;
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
    const supabase = await getAuthenticatedAdminSupabase();
    if (!supabase) throw new Error("Supabase admin client unavailable.");
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (error) throw new Error(`Supabase update failed: ${error.message}`);
    return;
  }
  const local = await readLocalStore();
  const item = local.enquiries.find((e) => e.id === id);
  if (item) item.status = status;
  await writeLocalStore(local);
}
