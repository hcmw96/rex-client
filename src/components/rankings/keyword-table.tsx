"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { Sparkline } from "@/components/rankings/sparkline";
import type { KeywordTableRow } from "@/lib/rankings/types";
import {
  changeDisplay,
  positionColor,
} from "@/lib/rankings/parse";

type SortKey = "keyword" | "position" | "change";
type SortDir = "asc" | "desc";

interface KeywordTableProps {
  rows: KeywordTableRow[];
  showPageColumn: boolean;
}

function SortHeader({
  label,
  active,
  direction,
  onClick,
  align = "left",
}: {
  label: string;
  active: boolean;
  direction: SortDir;
  onClick: () => void;
  align?: "left" | "right" | "center";
}) {
  const alignClass =
    align === "right"
      ? "text-right justify-end"
      : align === "center"
        ? "text-center justify-center"
        : "text-left justify-start";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest transition-colors ${alignClass} w-full ${
        active ? "text-primary" : "text-secondary hover:text-primary"
      }`}
    >
      {label}
      {active &&
        (direction === "asc" ? (
          <ChevronUp className="h-3.5 w-3.5" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" />
        ))}
    </button>
  );
}

function sortRows(
  rows: KeywordTableRow[],
  key: SortKey,
  dir: SortDir
): KeywordTableRow[] {
  const mult = dir === "asc" ? 1 : -1;

  return [...rows].sort((a, b) => {
    if (key === "keyword") {
      return mult * a.keyword.localeCompare(b.keyword);
    }

    if (key === "position") {
      const aPos = a.position ?? Number.POSITIVE_INFINITY;
      const bPos = b.position ?? Number.POSITIVE_INFINITY;
      if (aPos !== bPos) return mult * (aPos - bPos);
      return a.keyword.localeCompare(b.keyword);
    }

    const aChange = a.change ?? (dir === "asc" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY);
    const bChange = b.change ?? (dir === "asc" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY);
    if (aChange !== bChange) return mult * (aChange - bChange);
    const aPos = a.position ?? Number.POSITIVE_INFINITY;
    const bPos = b.position ?? Number.POSITIVE_INFINITY;
    return aPos - bPos;
  });
}

export function KeywordTable({ rows, showPageColumn }: KeywordTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("position");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const sorted = useMemo(
    () => sortRows(rows, sortKey, sortDir),
    [rows, sortKey, sortDir]
  );

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "keyword" ? "asc" : "asc");
    }
  };

  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-10 text-center">
        <p className="text-sm text-secondary">
          No keywords tracked yet. Add keywords during onboarding or in your
          account settings.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div className="overflow-x-auto touch-scroll">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left w-[28%]">
                <SortHeader
                  label="Keyword"
                  active={sortKey === "keyword"}
                  direction={sortDir}
                  onClick={() => toggleSort("keyword")}
                />
              </th>
              <th className="px-4 py-4 text-left w-[14%]">
                <SortHeader
                  label="Position"
                  active={sortKey === "position"}
                  direction={sortDir}
                  onClick={() => toggleSort("position")}
                />
              </th>
              <th className="px-4 py-4 text-center w-[12%]">
                <SortHeader
                  label="Change"
                  active={sortKey === "change"}
                  direction={sortDir}
                  onClick={() => toggleSort("change")}
                  align="center"
                />
              </th>
              <th className="px-4 py-4 text-center w-[100px]">
                <span className="text-xs font-medium uppercase tracking-widest text-secondary">
                  Trend
                </span>
              </th>
              {showPageColumn && (
                <th className="px-6 py-4 text-right w-[18%]">
                  <span className="text-xs font-medium uppercase tracking-widest text-secondary">
                    Page
                  </span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, index) => {
              const change = changeDisplay(row.change);

              return (
                <motion.tr
                  key={row.keyword}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.25 }}
                  className="border-b border-border last:border-b-0 hover:bg-elevated transition-colors duration-150"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm text-primary">{row.keyword}</span>
                  </td>
                  <td className="px-4 py-4">
                    {row.position === null ? (
                      <span className="font-mono text-2xl font-semibold text-muted">
                        —
                      </span>
                    ) : (
                      <span
                        className={`font-mono text-2xl font-semibold tabular-nums ${positionColor(row.position)}`}
                      >
                        {row.position}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span
                      className={`font-mono text-sm font-medium tabular-nums ${change.className}`}
                    >
                      {change.text}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-center">
                      <Sparkline data={row.trend} />
                    </div>
                  </td>
                  {showPageColumn && (
                    <td className="px-6 py-4 text-right">
                      {row.pageUrl ? (
                        <a
                          href={row.pageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-accent-green hover:underline max-w-[200px] truncate"
                        >
                          <span className="truncate">
                            {(() => {
                              try {
                                return new URL(row.pageUrl).pathname || "/";
                              } catch {
                                return row.pageUrl;
                              }
                            })()}
                          </span>
                          <ExternalLink className="h-3 w-3 flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-muted text-xs">—</span>
                      )}
                    </td>
                  )}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
