import { createClient } from "@/lib/supabase/server";

export async function getClientAuthState(userId: string) {
  const supabase = await createClient();

  const { data: client } = await supabase
    .from("clients")
    .select(
      "id, onboarding_completed_at, active, stripe_subscription_id, business_name"
    )
    .eq("id", userId)
    .maybeSingle();

  const { data: profile } = await supabase
    .from("onboarding_profiles")
    .select("completed_at")
    .eq("id", userId)
    .maybeSingle();

  const onboardingComplete = Boolean(
    client?.onboarding_completed_at || profile?.completed_at
  );
  const subscriptionActive = Boolean(client?.active);

  return {
    client,
    onboardingComplete,
    subscriptionActive,
  };
}

export async function getPostAuthPath(userId: string): Promise<string> {
  const { onboardingComplete, subscriptionActive } =
    await getClientAuthState(userId);

  if (!onboardingComplete) return "/onboarding";
  if (!subscriptionActive) return "/onboarding/success?pending=1";
  return "/dashboard";
}
