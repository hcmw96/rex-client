"use client";

import { Badge, capitalizeLabel, statusToBadgeVariant } from "@/components/ui/badge";
import { formatCardDate, formatWordCount } from "@/lib/content/format";
import type { BlogPost } from "@/lib/content/types";

interface BlogCardProps {
  post: BlogPost;
  onApprove: (id: string) => Promise<boolean>;
  onView: (post: BlogPost) => void;
  isApproving?: boolean;
  isSuccess?: boolean;
}

export function BlogCard({
  post,
  onApprove,
  onView,
  isApproving = false,
  isSuccess = false,
}: BlogCardProps) {
  const showApprove = post.status === "draft" || isSuccess;

  const handleView = () => {
    if (post.status === "published" && post.published_url) {
      window.open(post.published_url, "_blank", "noopener,noreferrer");
      return;
    }
    onView(post);
  };

  const handleApprove = async () => {
    await onApprove(post.id);
  };

  return (
    <article className="rounded-xl border border-border bg-surface p-4 md:p-6 hover:border-border-active transition-colors duration-150">
      <div className="flex items-start justify-between gap-4 mb-4">
        <Badge
          variant={statusToBadgeVariant(post.status)}
          label={capitalizeLabel(post.status)}
        />
        <time
          dateTime={post.created_at}
          className="text-xs text-secondary font-mono tabular-nums flex-shrink-0"
        >
          {formatCardDate(post.created_at)}
        </time>
      </div>

      <h3 className="text-lg font-medium text-primary mb-3">{post.title}</h3>

      {post.target_keyword && (
        <p className="text-sm text-secondary mb-1">
          <span className="text-muted">Target keyword: </span>
          {post.target_keyword}
        </p>
      )}

      <p className="text-xs text-muted font-mono mb-6">
        {formatWordCount(post.word_count)}
      </p>

      <div className="flex flex-wrap gap-3">
        {showApprove && (
          <button
            type="button"
            disabled={isApproving && !isSuccess}
            onClick={handleApprove}
            className={`font-medium px-4 py-2 rounded-lg transition-colors duration-150 disabled:opacity-50 text-sm cursor-pointer ${
              isSuccess
                ? "bg-accent-green/10 text-accent-green border border-accent-green/20"
                : "bg-accent-gold text-background hover:bg-accent-gold/90 active:scale-[0.98]"
            }`}
          >
            {isSuccess
              ? "✓ Approved"
              : isApproving
                ? "Approving…"
                : "Approve"}
          </button>
        )}
        <button
          type="button"
          onClick={handleView}
          className="cursor-pointer border border-border text-secondary hover:text-primary hover:border-border-active active:scale-[0.98] px-4 py-2 rounded-lg transition-colors duration-150 text-sm"
        >
          View
        </button>
      </div>
    </article>
  );
}
