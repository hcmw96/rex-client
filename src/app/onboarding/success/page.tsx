import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SuccessContent } from "@/components/onboarding/success-content";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { hasActiveSubscription } from "@/lib/dashboard/queries";

export const metadata: Metadata = {
  title: "Welcome — REX",
};

interface SuccessPageProps {
  searchParams: {
    session_id?: string;
    pending?: string;
  };
}

export default async function OnboardingSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?next=/onboarding/success");
  }

  if (searchParams.pending === "1") {
    const active = await hasActiveSubscription(user.id);
    if (active) redirect("/dashboard");
    return (
      <SuccessContent
        status="pending"
        businessName={null}
      />
    );
  }

  const sessionId = searchParams.session_id;
  if (!sessionId) {
    const active = await hasActiveSubscription(user.id);
    if (active) redirect("/dashboard");
    return (
      <SuccessContent status="error" businessName={null} />
    );
  }

  let verified = false;
  let businessName: string | null = null;

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    verified =
      session.payment_status === "paid" ||
      session.status === "complete";

    const { data: client } = await supabase
      .from("clients")
      .select("business_name, active")
      .eq("id", user.id)
      .maybeSingle();

    businessName = client?.business_name ?? null;

    if (client?.active) verified = true;
  } catch {
    verified = false;
  }

  if (!verified) {
    return (
      <SuccessContent status="error" businessName={businessName} />
    );
  }

  return (
    <SuccessContent
      status="success"
      businessName={businessName}
    />
  );
}
