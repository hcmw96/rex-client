"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import type { ContentTab } from "@/lib/content/types";

const TABS: { id: ContentTab; label: string }[] = [
  { id: "blog", label: "Blog Posts" },
  { id: "gbp", label: "GBP Posts" },
  { id: "landing", label: "Landing Pages" },
];

interface ContentTabsProps {
  activeTab: ContentTab;
}

export function ContentTabs({ activeTab }: ContentTabsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const setTab = (tab: ContentTab) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.push(`/dashboard/content?${params.toString()}`, { scroll: false });
  };

  return (
    <nav className="flex gap-8 border-b border-border">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTab(tab.id)}
            className={`relative pb-3 text-sm font-medium cursor-pointer transition-colors duration-150 ${
              isActive ? "text-primary" : "text-secondary hover:text-primary"
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.span
                layoutId="content-tab-underline"
                className="absolute left-0 right-0 -bottom-px h-0.5 bg-accent-gold"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
