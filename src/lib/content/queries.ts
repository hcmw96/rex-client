import { createClient } from "@/lib/supabase/server";
import type { BlogPost, ContentTab, GbpPost } from "./types";

export function parseContentTab(tab: string | undefined): ContentTab {
  if (tab === "gbp" || tab === "landing") return tab;
  return "blog";
}

export async function getBlogPosts(clientId: string): Promise<BlogPost[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select(
      "id, client_id, title, target_keyword, word_count, content, status, published_url, created_at"
    )
    .eq("client_id", clientId)
    .order("created_at", { ascending: false });

  return (data ?? []) as BlogPost[];
}

export async function getGbpPosts(clientId: string): Promise<GbpPost[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gbp_posts")
    .select(
      "id, client_id, content, keyword, post_type, status, scheduled_at, posted_at, created_at"
    )
    .eq("client_id", clientId);

  const posts = (data ?? []) as GbpPost[];

  return posts.sort((a, b) => {
    const aDate = a.scheduled_at ?? a.created_at;
    const bDate = b.scheduled_at ?? b.created_at;
    return new Date(bDate).getTime() - new Date(aDate).getTime();
  });
}
