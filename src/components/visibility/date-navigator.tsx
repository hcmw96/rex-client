"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface DateNavigatorProps {
  dates: string[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

function formatNavDate(iso: string): string {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function DateNavigator({
  dates,
  selectedDate,
  onSelectDate,
}: DateNavigatorProps) {
  const index = dates.indexOf(selectedDate);
  const canPrev = index < dates.length - 1;
  const canNext = index > 0;

  const goPrev = () => {
    if (canPrev) onSelectDate(dates[index + 1]);
  };

  const goNext = () => {
    if (canNext) onSelectDate(dates[index - 1]);
  };

  if (dates.length === 0) {
    return (
      <p className="text-sm text-muted font-mono">No sweep data yet</p>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={goPrev}
        disabled={!canPrev}
        className="p-2 rounded-lg border border-border text-secondary hover:text-primary hover:border-border-active disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Older sweep"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <span className="font-mono text-sm text-primary tabular-nums min-w-[120px] text-center">
        {formatNavDate(selectedDate)}
      </span>
      <button
        type="button"
        onClick={goNext}
        disabled={!canNext}
        className="p-2 rounded-lg border border-border text-secondary hover:text-primary hover:border-border-active disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Newer sweep"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
