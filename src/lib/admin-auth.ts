import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";

export const ADMIN_COOKIE_NAME = "nn_admin_access_token";

const DEFAULT_ADMIN_EMAILS = ["admin@nngroupglobal.com"];

export function getAllowedAdminEmails(): string[] {
  const fromEnv = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set([...DEFAULT_ADMIN_EMAILS, ...fromEnv]));
}

export function isAllowedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return getAllowedAdminEmails().includes(email.trim().toLowerCase());
}

export interface AdminSession {
  email: string;
  userId: string;
  accessToken: string;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;

    const supabase = getSupabaseClient();
    if (!supabase) return null;

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) return null;

    if (!isAllowedAdminEmail(data.user.email)) return null;

    return {
      email: data.user.email!,
      userId: data.user.id,
      accessToken: token,
    };
  } catch {
    return null;
  }
}

/**
 * Returns a Supabase client authenticated as the logged-in admin user (via JWT)
 * so RLS policies for admin@nngroupglobal.com apply cleanly even without SUPABASE_SECRET_KEY.
 */
export async function getAuthenticatedAdminSupabase() {
  const session = await getAdminSession();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  // If using secret key, no custom Authorization header needed; if using publishable key, attach admin JWT
  const usingSecretKey = Boolean(
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global:
      !usingSecretKey && session?.accessToken
        ? { headers: { Authorization: `Bearer ${session.accessToken}` } }
        : undefined,
  });
}
