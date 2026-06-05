import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripePriceId, type PackageId } from "@/lib/packages";
import { getOrigin, stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { package?: PackageId };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const packageId = body.package;
  if (
    !packageId ||
    !["get_found", "get_chosen", "get_ahead"].includes(packageId)
  ) {
    return NextResponse.json({ error: "Invalid package" }, { status: 400 });
  }

  const origin = getOrigin(request);

  const { data: client } = await supabase
    .from("clients")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .maybeSingle();

  let customerId = client?.stripe_customer_id as string | undefined;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { supabase_user_id: user.id },
    });
    customerId = customer.id;

    await supabase
      .from("clients")
      .update({ stripe_customer_id: customerId })
      .eq("id", user.id);
  }

  const priceId = getStripePriceId(packageId);

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${origin}/onboarding/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/onboarding?step=8`,
    currency: "gbp",
    allow_promotion_codes: true,
    metadata: {
      supabase_user_id: user.id,
      package: packageId,
    },
    subscription_data: {
      metadata: {
        supabase_user_id: user.id,
        package: packageId,
      },
    },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }

  return NextResponse.json({ url: session.url });
}
