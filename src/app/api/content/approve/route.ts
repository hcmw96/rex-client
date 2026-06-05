import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { type?: string; id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { type, id } = body;

  if (!id || (type !== "blog" && type !== "gbp")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const table = type === "blog" ? "blog_posts" : "gbp_posts";
  const newStatus = type === "blog" ? "approved" : "approved";

  const { data: row, error: fetchError } = await supabase
    .from(table)
    .select("id, client_id, status")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (row.client_id !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { error: updateError } = await supabase
    .from(table)
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("client_id", user.id);

  if (updateError) {
    return NextResponse.json(
      { error: updateError.message || "Update failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, status: newStatus });
}
