import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const update = {
    business_name: body.business_name?.trim() ?? "",
    business_url: body.business_url?.trim() ?? "",
    address: body.address?.trim() ?? "",
    phone: body.phone?.trim() ?? "",
    gbp_url: body.gbp_url?.trim() ?? "",
    area_served: body.area_served?.trim() ?? "",
  };

  const { error } = await supabase
    .from("clients")
    .update(update)
    .eq("id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase
    .from("onboarding_profiles")
    .update({
      business_name: update.business_name,
      business_url: update.business_url,
      address: update.address,
      phone: update.phone,
      gbp_url: update.gbp_url,
      area_served: update.area_served,
    })
    .eq("id", user.id);

  return NextResponse.json({ success: true });
}
