import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getPackageById,
  getStripePriceId,
  type PackageId,
} from "@/lib/packages";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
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

  const { data: client } = await supabase
    .from("clients")
    .select("stripe_subscription_id, package_name")
    .eq("id", user.id)
    .maybeSingle();

  if (!client?.stripe_subscription_id) {
    return NextResponse.json(
      { error: "No active subscription" },
      { status: 404 }
    );
  }

  const subscription = await stripe.subscriptions.retrieve(
    client.stripe_subscription_id
  );
  const itemId = subscription.items.data[0]?.id;

  if (!itemId) {
    return NextResponse.json(
      { error: "Subscription item not found" },
      { status: 500 }
    );
  }

  const newPriceId = getStripePriceId(packageId);
  const pkg = getPackageById(packageId);

  await stripe.subscriptions.update(client.stripe_subscription_id, {
    items: [{ id: itemId, price: newPriceId }],
    proration_behavior: "always_invoice",
    metadata: {
      supabase_user_id: user.id,
      package: packageId,
    },
  });

  const { error } = await supabase
    .from("clients")
    .update({
      package_name: pkg.name,
      monthly_fee: pkg.price,
    })
    .eq("id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, package: packageId });
}
