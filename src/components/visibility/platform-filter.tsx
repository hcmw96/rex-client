"use client";

import { motion } from "framer-motion";
import type { PlatformFilter } from "@/lib/visibility/types";
import { PLATFORM_META } from "@/lib/visibility/constants";

const FILTERS: { id: PlatformFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "chatgpt", label: PLATFORM_META.chatgpt.label },
  { id: "perplexity", label: PLATFORM_META.perplexity.label },
  { id: "google_ai", label: PLATFORM_META.google_ai.label },
];

interface PlatformFilterProps {
  active: PlatformFilter;
  onChange: (filter: PlatformFilter) => void;
}

export function PlatformFilterBar({ active, onChange }: PlatformFilterProps) {
  return (
    <div className="relative inline-flex flex-wrap gap-1 p-1 rounded-lg">
      {FILTERS.map((filter) => {
        const isActive = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            className={`relative z-10 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              isActive ? "text-primary" : "text-secondary hover:text-primary"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="visibility-platform-filter"
                className="absolute inset-0 rounded-md bg-elevated"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                style={{ zIndex: -1 }}
              />
            )}
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
