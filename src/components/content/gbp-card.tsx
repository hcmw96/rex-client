"use client";

import {
  Badge,
  capitalizeLabel,
  PostTypeBadge,
  statusToBadgeVariant,
} from "@/components/ui/badge";
import {
  formatCardDate,
  formatPostType,
  formatScheduledAt,
  truncateText,
} from "@/lib/content/format";
import type { GbpPost } from "@/lib/content/types";

interface GbpCardProps {
  post: GbpPost;
  onApprove: (id: string) => Promise<boolean>;
  onView: (post: GbpPost) => void;
  isApproving?: boolean;
  isSuccess?: boolean;
}

export function GbpCard({
  post,
  onApprove,
  onView,
  isApproving = false,
  isSuccess = false,
}: GbpCardProps) {
  const showApprove = post.status === "pending" || isSuccess;

  const handleApprove = async () => {
    await onApprove(post.id);
  };

  return (
    <article className="rounded-xl border border-border bg-surface p-4 md:p-6 hover:border-border-active transition-colors duration-150">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant={statusToBadgeVariant(post.status)}
            label={capitalizeLabel(post.status)}
          />
          <PostTypeBadge label={formatPostType(post.post_type)} />
        </div>
        <time
          dateTime={post.created_at}
          className="text-xs text-secondary font-mono tabular-nums flex-shrink-0"
        >
          {formatCardDate(post.created_at)}
        </time>
      </div>

      <p className="text-sm text-secondary leading-relaxed mb-3">
        {truncateText(post.content, 120)}
      </p>

      {post.keyword && (
        <p className="text-xs text-muted mb-3">{post.keyword}</p>
      )}

      <div className="space-y-1 mb-6">
        {post.scheduled_at && (
          <p className="text-xs text-secondary font-mono">
            Scheduled: {formatScheduledAt(post.scheduled_at)}
          </p>
        )}
        {post.posted_at && (
          <p className="text-xs text-accent-green font-mono">
            Posted: {formatScheduledAt(post.posted_at)}
          </p>
        )}
      </div>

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
          onClick={() => onView(post)}
          className="cursor-pointer border border-border text-secondary hover:text-primary hover:border-border-active active:scale-[0.98] px-4 py-2 rounded-lg transition-colors duration-150 text-sm"
        >
          View
        </button>
      </div>
    </article>
  );
}
