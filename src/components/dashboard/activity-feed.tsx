"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { formatRelativeTime, groupActivities } from "@/lib/dashboard/time";
import type { RexAction } from "@/lib/dashboard/types";

interface ActivityFeedProps {
  actions: RexAction[];
}

export function ActivityFeed({ actions }: ActivityFeedProps) {
  const grouped = groupActivities(actions);
  const mostRecentId = actions[0]?.id;
  const mostRecentIsToday =
    actions[0] &&
    new Date(actions[0].created_at).toDateString() ===
      new Date().toDateString();

  if (actions.length === 0) {
    return (
      <div className="rounded-xl bg-surface border border-border p-8 text-center">
        <p className="text-secondary text-sm">
          No activity yet — updates from your Rex team will appear here.
        </p>
      </div>
    );
  }

  let itemIndex = 0;

  return (
    <div className="rounded-xl bg-surface border border-border overflow-hidden">
      {grouped.map(({ group, items }) => (
        <section key={group}>
          <div className="px-6 py-3 bg-elevated/50 border-b border-border">
            <h2 className="text-xs font-medium uppercase tracking-widest text-secondary">
              {group}
            </h2>
          </div>
          <ul>
            {items.map((item) => {
              const index = itemIndex++;
              const isLatest = item.id === mostRecentId && mostRecentIsToday;

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="flex gap-4 px-6 py-4 border-b border-border last:border-b-0"
                >
                  <div className="relative flex-shrink-0 mt-0.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-green/10 text-accent-green">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    {isLatest && (
                      <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-60 animate-activity-glow" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-green animate-activity-glow" />
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-primary leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-1 text-xs text-muted font-mono">
                      {formatRelativeTime(item.created_at)}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
