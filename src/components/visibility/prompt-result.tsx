"use client";

import { PLATFORM_META } from "@/lib/visibility/constants";
import { highlightBusinessName, ordinal } from "@/lib/utils";
import type { AiVisibilityRow } from "@/lib/visibility/types";

interface PromptResultProps {
  row: AiVisibilityRow;
  businessName: string;
}

function formatCardDate(iso: string): string {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function MentionBadge({
  mentioned,
  position,
}: {
  mentioned: boolean;
  position: number | null;
}) {
  if (!mentioned) {
    return (
      <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-red/10 text-red border border-red/20">
        ✗ Not found
      </span>
    );
  }

  const label =
    position != null ? `Mentioned ${ordinal(position)}` : "✓ Mentioned";

  return (
    <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
      {position != null ? label : "✓ Mentioned"}
    </span>
  );
}

function CompetitorLine({
  mentions,
}: {
  mentions: Record<string, number> | null;
}) {
  if (!mentions || Object.keys(mentions).length === 0) return null;

  const parts = Object.entries(mentions)
    .sort(([, a], [, b]) => a - b)
    .map(([name, pos]) => `${name} (${ordinal(pos)})`);

  return (
    <p className="mt-4 text-xs text-muted">
      Also mentioned: {parts.join(", ")}
    </p>
  );
}

export function PromptResult({ row, businessName }: PromptResultProps) {
  const meta = PLATFORM_META[row.platform];

  return (
    <article className="rounded-xl border border-border bg-surface p-5 hover:border-border-active transition-colors duration-150">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 text-xs text-secondary">
          <span
            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: meta.dotColor }}
            aria-hidden
          />
          <span>{meta.label}</span>
          <span className="text-muted">·</span>
          <time dateTime={row.date} className="font-mono tabular-nums">
            {formatCardDate(row.date)}
          </time>
        </div>
        <MentionBadge mentioned={row.mentioned} position={row.position} />
      </div>

      <p className="text-base font-medium text-primary mb-3">
        &ldquo;{row.prompt}&rdquo;
      </p>

      <div className="text-sm leading-relaxed text-secondary">
        {highlightBusinessName(row.response, businessName)}
      </div>

      <CompetitorLine mentions={row.competitor_mentions} />
    </article>
  );
}
