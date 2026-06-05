"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import { ScoreHero } from "@/components/visibility/score-hero";
import { PlatformCard } from "@/components/visibility/platform-card";
import { PlatformFilterBar } from "@/components/visibility/platform-filter";
import { DateNavigator } from "@/components/visibility/date-navigator";
import { PromptResult } from "@/components/visibility/prompt-result";
import { EmptyState } from "@/components/content/empty-state";
import { PLATFORM_META, PLATFORM_ORDER } from "@/lib/visibility/constants";
import type {
  PlatformFilter,
  VisibilityPageData,
  AiVisibilityRow,
} from "@/lib/visibility/types";

interface VisibilityViewProps {
  data: VisibilityPageData;
}

function filterPrompts(
  prompts: AiVisibilityRow[],
  filter: PlatformFilter
): AiVisibilityRow[] {
  if (filter === "all") return prompts;
  return prompts.filter((p) => p.platform === filter);
}

function groupByPlatform(
  prompts: AiVisibilityRow[],
  filter: PlatformFilter
): { platform: string; rows: AiVisibilityRow[] }[] {
  const filtered = filterPrompts(prompts, filter);
  if (filter !== "all") {
    return filtered.length
      ? [{ platform: PLATFORM_META[filter].label, rows: filtered }]
      : [];
  }

  return PLATFORM_ORDER.map((platform) => ({
    platform: PLATFORM_META[platform].label,
    rows: filtered.filter((r) => r.platform === platform),
  })).filter((g) => g.rows.length > 0);
}

export function VisibilityView({ data }: VisibilityViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all");

  const setDate = (date: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", date);
    router.push(`/dashboard/visibility?${params.toString()}`, {
      scroll: false,
    });
  };

  const groups = useMemo(
    () => groupByPlatform(data.prompts, platformFilter),
    [data.prompts, platformFilter]
  );

  if (data.availableDates.length === 0) {
    return (
      <EmptyState
        icon={Sparkles}
        title="No AI visibility data yet"
        description="Your Rex agent will run ChatGPT, Perplexity, and Google AI sweeps and report results here."
      />
    );
  }

  return (
    <div className="space-y-10">
      <ScoreHero
        score={data.totalScore}
        maxScore={data.maxScore}
        change={data.totalChange}
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {data.platformScores.map((platform) => (
          <PlatformCard key={platform.platform} data={platform} />
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-primary">
              Prompt Results
            </h2>
            <p className="mt-1 text-sm text-secondary">
              What happens when AI tools are asked about your services
            </p>
          </div>
          <DateNavigator
            dates={data.availableDates}
            selectedDate={data.selectedDate}
            onSelectDate={setDate}
          />
        </div>

        <PlatformFilterBar
          active={platformFilter}
          onChange={setPlatformFilter}
        />

        {groups.length === 0 ? (
          <p className="text-sm text-secondary py-8 text-center">
            No prompts for this filter on this sweep date.
          </p>
        ) : (
          <div className="space-y-8">
            {groups.map((group) => (
              <div key={group.platform} className="space-y-4">
                {platformFilter === "all" && (
                  <h3 className="text-xs font-medium uppercase tracking-widest text-muted">
                    {group.platform}
                  </h3>
                )}
                <div className="grid gap-4">
                  {group.rows.map((row) => (
                    <PromptResult
                      key={row.id}
                      row={row}
                      businessName={data.businessName}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
