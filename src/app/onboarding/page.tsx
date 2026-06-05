import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { hasActiveSubscription } from "@/lib/dashboard/queries";

export const metadata: Metadata = {
  title: "Get Started — REX",
};

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?next=/onboarding");
  }

  const active = await hasActiveSubscription(user.id);
  if (active) {
    redirect("/dashboard");
  }

  return <OnboardingFlow />;
}
