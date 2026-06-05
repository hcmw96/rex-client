"use client";

import { useCallback, useState } from "react";
import { FileText } from "lucide-react";
import { ContentTabs } from "@/components/content/content-tabs";
import { BlogCard } from "@/components/content/blog-card";
import { GbpCard } from "@/components/content/gbp-card";
import { ContentPreview } from "@/components/content/content-preview";
import { EmptyState } from "@/components/content/empty-state";
import { useToast } from "@/lib/use-toast";
import type {
  BlogPost,
  ContentTab,
  GbpPost,
  PreviewItem,
} from "@/lib/content/types";

interface ContentViewProps {
  activeTab: ContentTab;
  initialBlogPosts: BlogPost[];
  initialGbpPosts: GbpPost[];
}

async function approveContent(type: "blog" | "gbp", id: string) {
  const res = await fetch("/api/content/approve", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, id }),
  });
  return res.ok;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function ContentView({
  activeTab,
  initialBlogPosts,
  initialGbpPosts,
}: ContentViewProps) {
  const { toast } = useToast();
  const [blogPosts, setBlogPosts] = useState(initialBlogPosts);
  const [gbpPosts, setGbpPosts] = useState(initialGbpPosts);
  const [preview, setPreview] = useState<PreviewItem | null>(null);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleApprove = useCallback(
    async (type: "blog" | "gbp", id: string) => {
      setApprovingId(id);

      const ok = await approveContent(type, id);

      if (!ok) {
        setApprovingId(null);
        toast("Something went wrong", "error");
        return false;
      }

      setSuccessId(id);
      setApprovingId(null);
      toast("Post approved", "success");

      await delay(1500);

      if (type === "blog") {
        setBlogPosts((posts) =>
          posts.map((p) =>
            p.id === id ? { ...p, status: "approved" as const } : p
          )
        );
        if (preview?.type === "blog" && preview.post.id === id) {
          setPreview({
            type: "blog",
            post: { ...preview.post, status: "approved" },
          });
        }
      } else {
        setGbpPosts((posts) =>
          posts.map((p) =>
            p.id === id ? { ...p, status: "approved" as const } : p
          )
        );
        if (preview?.type === "gbp" && preview.post.id === id) {
          setPreview({
            type: "gbp",
            post: { ...preview.post, status: "approved" },
          });
        }
      }

      setSuccessId(null);
      return true;
    },
    [preview, toast]
  );

  return (
    <div className="space-y-8">
      <ContentTabs activeTab={activeTab} />

      {activeTab === "blog" && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">Blog Posts</h2>
            <span className="text-sm text-secondary font-mono tabular-nums">
              {blogPosts.length} {blogPosts.length === 1 ? "post" : "posts"}
            </span>
          </div>

          {blogPosts.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No blog posts yet"
              description="Your Rex agent will add drafts here for you to review and approve."
            />
          ) : (
            <div className="grid gap-4">
              {blogPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  onApprove={(id) => handleApprove("blog", id)}
                  onView={(p) => setPreview({ type: "blog", post: p })}
                  isApproving={approvingId === post.id}
                  isSuccess={successId === post.id}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "gbp" && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">GBP Posts</h2>
            <span className="text-sm text-secondary font-mono tabular-nums">
              {gbpPosts.length} {gbpPosts.length === 1 ? "post" : "posts"}
            </span>
          </div>

          {gbpPosts.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No GBP posts yet"
              description="Google Business Profile posts will appear here when scheduled."
            />
          ) : (
            <div className="grid gap-4">
              {gbpPosts.map((post) => (
                <GbpCard
                  key={post.id}
                  post={post}
                  onApprove={(id) => handleApprove("gbp", id)}
                  onView={(p) => setPreview({ type: "gbp", post: p })}
                  isApproving={approvingId === post.id}
                  isSuccess={successId === post.id}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "landing" && (
        <EmptyState
          icon={FileText}
          title="Landing pages coming soon"
          description="REX will optimise your service pages for search."
        />
      )}

      <ContentPreview
        item={preview}
        onClose={() => setPreview(null)}
        onApprove={handleApprove}
        isApproving={approvingId !== null}
      />
    </div>
  );
}
