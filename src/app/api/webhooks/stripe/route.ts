import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type Stripe from "stripe";
import {
  getPackageById,
  packageIdFromName,
  type PackageId,
} from "@/lib/packages";
import { stripe } from "@/lib/stripe";

function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

function resolvePackageId(
  metadata: Stripe.Metadata | null | undefined
): PackageId {
  const raw = metadata?.package;
  if (raw && ["get_found", "get_chosen", "get_ahead"].includes(raw)) {
    return raw as PackageId;
  }
  return packageIdFromName(metadata?.package_name);
}

async function syncClientFromOnboarding(
  supabase: ReturnType<typeof getServiceClient>,
  userId: string,
  packageId: PackageId,
  stripeCustomerId: string,
  stripeSubscriptionId: string
) {
  const pkg = getPackageById(packageId);
  const today = new Date().toISOString().split("T")[0];

  const { data: profile } = await supabase
    .from("onboarding_profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  const update = {
    stripe_customer_id: stripeCustomerId,
    stripe_subscription_id: stripeSubscriptionId,
    subscription_status: "active",
    active: true,
    package_name: pkg.name,
    monthly_fee: pkg.price,
    start_date: profile?.start_date || today,
    onboarding_completed_at: new Date().toISOString(),
    business_name: profile?.business_name ?? "",
    business_url: profile?.business_url ?? "",
    address: profile?.address ?? "",
    phone: profile?.phone ?? "",
    gbp_url: profile?.gbp_url ?? "",
    service_description: profile?.service_description ?? "",
    ideal_customer: profile?.ideal_customer ?? "",
    area_served: profile?.area_served ?? "",
    competitor_urls: profile?.competitor_urls ?? [],
    keywords: profile?.keywords ?? [],
  };

  await supabase.from("clients").update(update).eq("id", userId);

  if (profile) {
    await supabase
      .from("onboarding_profiles")
      .update({ completed_at: new Date().toISOString() })
      .eq("id", userId);
  }
}

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = getServiceClient();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.supabase_user_id;
        const packageId = resolvePackageId(session.metadata);
        const customerId =
          typeof session.customer === "string"
            ? session.customer
            : session.customer?.id;
        const subscriptionId =
          typeof session.subscription === "string"
            ? session.subscription
            : session.subscription?.id;

        if (userId && customerId && subscriptionId) {
          await syncClientFromOnboarding(
            supabase,
            userId,
            packageId,
            customerId,
            subscriptionId
          );
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const packageId = resolvePackageId(subscription.metadata);
        const pkg = getPackageById(packageId);

        await supabase
          .from("clients")
          .update({
            package_name: pkg.name,
            monthly_fee: pkg.price,
            subscription_status: subscription.status,
            active: subscription.status === "active",
          })
          .eq("stripe_subscription_id", subscription.id);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await supabase
          .from("clients")
          .update({
            active: false,
            subscription_status: "cancelled",
          })
          .eq("stripe_subscription_id", subscription.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId =
          typeof invoice.customer === "string"
            ? invoice.customer
            : invoice.customer?.id;
        if (customerId) {
          await supabase
            .from("clients")
            .update({ subscription_status: "past_due" })
            .eq("stripe_customer_id", customerId);
        }
        break;
      }

      default:
        break;
    }
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
