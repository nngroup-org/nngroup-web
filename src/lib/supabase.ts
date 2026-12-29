import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseSecretKey =
  process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      supabasePublishableKey &&
      !supabaseUrl.includes("your-project-id") &&
      supabaseUrl.startsWith("https://")
  );
}

/**
 * Public / least-privilege Supabase client using NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
 * Use for RLS-enforced public reads and storefront SSR queries.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured() || !supabaseUrl || !supabasePublishableKey) return null;
  return createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Privileged server-side Supabase client using SUPABASE_SECRET_KEY (sb_secret_...).
 * Falls back to publishable key if secret key is not yet set in local dev.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured() || !supabaseUrl) return null;
  const key = supabaseSecretKey || supabasePublishableKey;
  if (!key) return null;
  return createClient(supabaseUrl, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
