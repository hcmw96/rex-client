import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { saveOnboardingData } from "@/lib/onboarding/save";
import type { OnboardingData } from "@/lib/types";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: OnboardingData;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    await saveOnboardingData(
      supabase,
      user.id,
      user.email,
      user.user_metadata,
      body,
      { markComplete: false }
    );
  } catch (error) {
    console.error("Onboarding save error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to save onboarding data";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
