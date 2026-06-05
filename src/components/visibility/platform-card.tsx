"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PLATFORM_META, progressBarColor } from "@/lib/visibility/constants";
import type { PlatformScore } from "@/lib/visibility/types";

interface PlatformCardProps {
  data: PlatformScore;
}

export function PlatformCard({ data }: PlatformCardProps) {
  const { platform, label, score, max, change } = data;
  const meta = PLATFORM_META[platform];
  const fillPercent = max > 0 ? (score / max) * 100 : 0;
  const fillColor = progressBarColor(score);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = requestAnimationFrame(() => setWidth(fillPercent));
    return () => cancelAnimationFrame(t);
  }, [fillPercent]);

  const changeClass =
    change !== null && change > 0
      ? "text-accent-green"
      : change !== null && change < 0
        ? "text-red"
        : "text-muted";

  return (
    <div className="flex-1 min-w-0 rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-2 mb-5">
        <span
          className="h-2 w-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: meta.dotColor }}
          aria-hidden
        />
        <span className="text-sm font-medium text-primary">{label}</span>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: fillColor }}
          />
        </div>
        <span className="font-mono text-2xl font-semibold text-primary tabular-nums flex-shrink-0">
          {score}/{max}
        </span>
      </div>

      {change !== null && change !== 0 && (
        <p className={`text-xs font-mono tabular-nums ${changeClass}`}>
          {change > 0 ? "↑" : "↓"}
          {Math.abs(change)} vs last month
        </p>
      )}
      {change === 0 && (
        <p className="text-xs font-mono text-muted">No change vs last month</p>
      )}
      {change === null && (
        <p className="text-xs font-mono text-muted">—</p>
      )}
    </div>
  );
}
