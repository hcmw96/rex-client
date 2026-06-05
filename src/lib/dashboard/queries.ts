import { createClient } from "@/lib/supabase/server";
import type { Client, DashboardStats, RexAction } from "./types";

export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function getClientForUser(userId: string): Promise<Client | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("clients")
    .select(
      "id, email, first_name, business_name, package_name, keywords, onboarding_completed_at"
    )
    .eq("id", userId)
    .maybeSingle();

  if (data) return data as Client;

  const { data: profile } = await supabase
    .from("onboarding_profiles")
    .select(
      "id, email, business_name, package_name, keywords, completed_at"
    )
    .eq("id", userId)
    .maybeSingle();

  if (!profile?.completed_at) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const clientRow = {
    id: userId,
    email: profile.email ?? user?.email,
    first_name: deriveFirstName(user?.email, user?.user_metadata),
    business_name: profile.business_name ?? "",
    package_name: profile.package_name ?? "Get Found",
    keywords: profile.keywords ?? [],
    onboarding_completed_at: profile.completed_at,
  };

  await supabase.from("clients").upsert(clientRow, { onConflict: "id" });

  const { data: created } = await supabase
    .from("clients")
    .select(
      "id, email, first_name, business_name, package_name, keywords, onboarding_completed_at"
    )
    .eq("id", userId)
    .maybeSingle();

  return created as Client | null;
}

export async function isOnboardingComplete(userId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data: client } = await supabase
    .from("clients")
    .select("onboarding_completed_at")
    .eq("id", userId)
    .maybeSingle();

  if (client?.onboarding_completed_at) return true;

  const { data: profile } = await supabase
    .from("onboarding_profiles")
    .select("completed_at")
    .eq("id", userId)
    .maybeSingle();

  return Boolean(profile?.completed_at);
}

export async function hasActiveSubscription(userId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data: client } = await supabase
    .from("clients")
    .select("active")
    .eq("id", userId)
    .maybeSingle();

  return Boolean(client?.active);
}

export async function getClientSettings(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("clients")
    .select(
      `id, email, first_name, business_name, business_url, address, phone, gbp_url,
       area_served, service_description, package_name, monthly_fee, start_date,
       active, stripe_customer_id, stripe_subscription_id, subscription_status`
    )
    .eq("id", userId)
    .maybeSingle();

  return data;
}

function monthBounds(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

function previousMonthBounds(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth() - 1, 1);
  const end = new Date(date.getFullYear(), date.getMonth(), 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

export async function getDashboardStats(
  clientId: string,
  keywords: string[]
): Promise<DashboardStats> {
  const supabase = await createClient();
  const totalKeywords = keywords.length;

  const { data: rankings } = await supabase
    .from("rankings")
    .select("keywords_ranking, in_top_10, created_at")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false })
    .limit(2);

  const latest = rankings?.[0];
  const previous = rankings?.[1];

  const keywordsRanking = latest?.keywords_ranking ?? 0;
  const inTop10 = latest?.in_top_10 ?? 0;

  const thisMonth = monthBounds();
  const lastMonth = previousMonthBounds();

  const { count: linksThisMonth } = await supabase
    .from("links")
    .select("*", { count: "exact", head: true })
    .eq("client_id", clientId)
    .eq("status", "secured")
    .gte("created_at", thisMonth.start)
    .lt("created_at", thisMonth.end);

  const { count: linksLastMonth } = await supabase
    .from("links")
    .select("*", { count: "exact", head: true })
    .eq("client_id", clientId)
    .eq("status", "secured")
    .gte("created_at", lastMonth.start)
    .lt("created_at", lastMonth.end);

  const currentLinks = linksThisMonth ?? 0;
  const prevLinks = linksLastMonth ?? 0;

  return {
    keywordsRanking,
    totalKeywords,
    inTop10,
    linksThisMonth: currentLinks,
    keywordsChange:
      previous != null
        ? keywordsRanking - (previous.keywords_ranking ?? 0)
        : undefined,
    top10Change:
      previous != null ? inTop10 - (previous.in_top_10 ?? 0) : undefined,
    linksChange: currentLinks - prevLinks,
  };
}

export async function getActivityFeed(
  clientId: string,
  limit = 30
): Promise<RexAction[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("rex_actions")
    .select("id, description, created_at")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false })
    .limit(limit);

  return (data ?? []) as RexAction[];
}

export function deriveFirstName(
  email: string | undefined,
  metadata?: Record<string, unknown>
): string {
  const fullName = metadata?.full_name ?? metadata?.name;
  if (typeof fullName === "string" && fullName.trim()) {
    return fullName.trim().split(/\s+/)[0];
  }
  if (typeof metadata?.first_name === "string" && metadata.first_name.trim()) {
    return metadata.first_name.trim();
  }
  if (email) {
    const local = email.split("@")[0];
    const part = local.split(/[._-]/)[0];
    return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
  }
  return "there";
}
