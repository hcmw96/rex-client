export type ContentTab = "blog" | "gbp" | "landing";

export type BlogPostStatus = "draft" | "approved" | "published";
export type GbpPostStatus = "pending" | "approved" | "posted";
export type GbpPostType = "treatment" | "social_proof" | "local";

export interface BlogPost {
  id: string;
  client_id: string;
  title: string;
  target_keyword: string;
  word_count: number;
  content: string;
  status: BlogPostStatus;
  published_url: string | null;
  created_at: string;
}

export interface GbpPost {
  id: string;
  client_id: string;
  content: string;
  keyword: string;
  post_type: GbpPostType;
  status: GbpPostStatus;
  scheduled_at: string | null;
  posted_at: string | null;
  created_at: string;
}

export type PreviewItem =
  | { type: "blog"; post: BlogPost }
  | { type: "gbp"; post: GbpPost };
