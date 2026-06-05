import type { SupabaseClient } from "@supabase/supabase-js";
import { deriveFirstName } from "@/lib/dashboard/queries";
import { getPackageById } from "@/lib/packages";
import type { OnboardingData } from "@/lib/types";

function filterNonEmpty(arr: string[]) {
  return arr.map((s) => s.trim()).filter(Boolean);
}

export async function saveOnboardingData(
  supabase: SupabaseClient,
  userId: string,
  email: string | undefined,
  metadata: Record<string, unknown> | undefined,
  body: OnboardingData,
  options?: { markComplete?: boolean }
) {
  const packageId = body.selectedPackage;
  const pkg = getPackageById(packageId);
  const keywords = filterNonEmpty(body.keywords);
  const now = new Date().toISOString();

  const profileRow = {
    id: userId,
    email,
    business_name: body.businessName.trim(),
    business_url: body.businessUrl.trim(),
    address: body.address.trim(),
    phone: body.phone.trim(),
    gbp_url: body.gbpUrl.trim(),
    service_description: body.serviceDescription.trim(),
    ideal_customer: body.idealCustomer.trim(),
    area_served: body.areaServed.trim(),
    competitor_urls: filterNonEmpty(body.competitorUrls),
    keywords,
    package_name: pkg.name,
    start_date: body.startDate || null,
    google_search_connected: body.googleSearchConnected,
    google_business_connected: body.googleBusinessConnected,
    completed_at: options?.markComplete ? now : null,
  };

  const { error: profileError } = await supabase
    .from("onboarding_profiles")
    .upsert(profileRow, { onConflict: "id" });

  if (profileError) throw profileError;

  const clientRow = {
    id: userId,
    email,
    first_name: deriveFirstName(email, metadata),
    business_name: body.businessName.trim(),
    business_url: body.businessUrl.trim(),
    address: body.address.trim(),
    phone: body.phone.trim(),
    gbp_url: body.gbpUrl.trim(),
    service_description: body.serviceDescription.trim(),
    ideal_customer: body.idealCustomer.trim(),
    area_served: body.areaServed.trim(),
    competitor_urls: filterNonEmpty(body.competitorUrls),
    package_name: pkg.name,
    monthly_fee: pkg.price,
    keywords,
    start_date: body.startDate || null,
    onboarding_completed_at: now,
    active: Boolean(options?.markComplete),
    subscription_status: options?.markComplete ? "active" : "pending",
  };

  const { error: clientError } = await supabase
    .from("clients")
    .upsert(clientRow, { onConflict: "id" });

  if (clientError) throw clientError;

  return { packageId, pkg };
}
