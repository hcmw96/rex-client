"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { X } from "lucide-react";
import { Badge, capitalizeLabel, statusToBadgeVariant } from "@/components/ui/badge";
import { formatCardDate, looksLikeMarkdown } from "@/lib/content/format";
import type { PreviewItem } from "@/lib/content/types";

interface ContentPreviewProps {
  item: PreviewItem | null;
  onClose: () => void;
  onApprove: (type: "blog" | "gbp", id: string) => Promise<boolean>;
  isApproving?: boolean;
}

function PreviewBody({ content }: { content: string }) {
  if (looksLikeMarkdown(content)) {
    return (
      <div className="prose prose-invert prose-sm max-w-none prose-p:text-secondary prose-p:leading-relaxed prose-headings:text-primary prose-strong:text-primary">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="text-sm leading-relaxed text-secondary whitespace-pre-wrap space-y-4">
      {content.split(/\n\n+/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}

export function ContentPreview({
  item,
  onClose,
  onApprove,
  isApproving = false,
}: ContentPreviewProps) {
  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [item]);

  const canApprove =
    item &&
    ((item.type === "blog" && item.post.status === "draft") ||
      (item.type === "gbp" && item.post.status === "pending"));

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:bg-black/50"
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full md:max-w-lg flex-col bg-surface border-l border-border shadow-2xl"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border">
              <div className="min-w-0 flex-1 space-y-2">
                {item.type === "blog" ? (
                  <h2 className="text-xl font-semibold text-primary pr-8">
                    {item.post.title}
                  </h2>
                ) : (
                  <h2 className="text-lg font-medium text-primary pr-8">
                    GBP Post
                  </h2>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={statusToBadgeVariant(
                      item.type === "blog"
                        ? item.post.status
                        : item.post.status
                    )}
                    label={capitalizeLabel(
                      item.type === "blog"
                        ? item.post.status
                        : item.post.status
                    )}
                  />
                  <span className="text-xs text-secondary font-mono">
                    {formatCardDate(
                      item.type === "blog"
                        ? item.post.created_at
                        : item.post.created_at
                    )}
                  </span>
                </div>
                {item.type === "blog" && item.post.target_keyword && (
                  <p className="text-sm text-secondary">
                    <span className="text-muted">Target keyword: </span>
                    {item.post.target_keyword}
                  </p>
                )}
                {item.type === "gbp" && item.post.keyword && (
                  <p className="text-xs text-muted">{item.post.keyword}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex-shrink-0 p-2 rounded-lg text-secondary hover:text-primary hover:bg-elevated transition-colors duration-150 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <PreviewBody
                content={
                  item.type === "blog" ? item.post.content : item.post.content
                }
              />
            </div>

            {canApprove && (
              <div className="border-t border-border p-6">
                <button
                  type="button"
                  disabled={isApproving}
                  onClick={() => onApprove(item.type, item.post.id)}
                  className="w-full bg-accent-gold text-background font-medium px-4 py-3 rounded-lg hover:bg-accent-gold/90 transition-colors duration-150 disabled:opacity-50 cursor-pointer"
                >
                  {isApproving ? "Approving…" : "Approve"}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
