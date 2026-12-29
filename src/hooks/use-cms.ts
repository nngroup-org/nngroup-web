"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

export const CMS_QUERY_KEY = ["nn-group-cms"] as const;

async function fetchCMS(): Promise<CMSStorePayload> {
  const res = await fetch("/api/cms", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch CMS data");
  return res.json();
}

async function mutateCMS(body: {
  entity: string;
  action: "upsert" | "delete" | "sync";
  payload?: unknown;
}) {
  const res = await fetch("/api/cms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || data.error || "CMS update failed");
  }
  return data;
}

export function useCMSData(initialData?: CMSStorePayload) {
  return useQuery({
    queryKey: CMS_QUERY_KEY,
    queryFn: fetchCMS,
    initialData,
    staleTime: 1000 * 15,
  });
}

export function useSyncSeedToSupabase() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => mutateCMS({ entity: "seed", action: "sync" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<SiteSettings>) =>
      mutateCMS({ entity: "settings", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertSector() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Sector) =>
      mutateCMS({ entity: "sector", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertMadinahItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: MadinahCatalogItem) =>
      mutateCMS({ entity: "madinahItem", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteMadinahItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "madinahItem", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertProperty() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: RealEstateProperty) =>
      mutateCMS({ entity: "property", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteProperty() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "property", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: EcommerceProduct) =>
      mutateCMS({ entity: "product", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "product", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertTravelPackage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: TravelPackage) =>
      mutateCMS({ entity: "travelPackage", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteTravelPackage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "travelPackage", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertCountry() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CountryMarket) =>
      mutateCMS({ entity: "country", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Testimonial) =>
      mutateCMS({ entity: "testimonial", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "testimonial", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpsertInsight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: InsightArticle) =>
      mutateCMS({ entity: "insight", action: "upsert", payload }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useDeleteInsight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      mutateCMS({ entity: "insight", action: "delete", payload: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useSubmitEnquiry() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      full_name: string;
      email: string;
      phone: string;
      sector: string;
      country?: string;
      message: string;
      source?: string;
    }) => {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to send enquiry");
      }
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}

export function useUpdateEnquiryStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { id: string; status: Enquiry["status"] }) => {
      const res = await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Status update failed");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: CMS_QUERY_KEY }),
  });
}
