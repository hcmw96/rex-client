"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { MonthProgress } from "@/lib/reports/types";

interface MonthProgressCardProps {
  progress: MonthProgress;
}

export function MonthProgressCard({ progress }: MonthProgressCardProps) {
  const { monthLabel, totalTasks, completedTasks, summaryLine } = progress;
  const percent =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = requestAnimationFrame(() => setWidth(percent));
    return () => cancelAnimationFrame(t);
  }, [percent]);

  return (
    <section className="rounded-xl border border-border-active bg-surface p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="text-lg font-semibold text-primary">{monthLabel}</h2>
        <Badge variant="pending" label="In progress" />
      </div>

      <div className="flex items-center gap-4 mb-3">
        <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-accent-gold"
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span className="font-mono text-sm text-secondary tabular-nums flex-shrink-0">
          {completedTasks} of {totalTasks} tasks
        </span>
      </div>

      <p className="text-sm text-muted leading-relaxed">{summaryLine}</p>
    </section>
  );
}
