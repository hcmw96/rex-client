import type { RankingEntry, RankingsJson } from "./types";

export function getRowDate(row: { date: string | null; created_at: string }): Date {
  if (row.date) {
    return new Date(row.date + "T12:00:00");
  }
  return new Date(row.created_at);
}

export function parseKeywordPosition(
  value: number | RankingEntry | undefined
): { position: number | null; url?: string } {
  if (value === undefined || value === null) {
    return { position: null };
  }
  if (typeof value === "number") {
    return { position: value };
  }
  const position =
    typeof value.position === "number" ? value.position : null;
  const url = typeof value.url === "string" ? value.url : undefined;
  return { position, url };
}

export function getPositionFromJson(
  json: RankingsJson | null | undefined,
  keyword: string
): { position: number | null; url?: string } {
  if (!json) return { position: null };
  const value = json[keyword];
  return parseKeywordPosition(value);
}

export function formatSweepDate(isoDate: string | null): string {
  if (!isoDate) return "—";
  const d = new Date(isoDate + "T12:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function positionColor(position: number | null): string {
  if (position === null) return "text-muted";
  if (position <= 10) return "text-accent-green";
  if (position <= 20) return "text-primary";
  if (position <= 50) return "text-secondary";
  return "text-muted";
}

export function changeDisplay(change: number | null): {
  text: string;
  className: string;
} {
  if (change === null) {
    return { text: "—", className: "text-muted" };
  }
  if (change === 0) {
    return { text: "→", className: "text-muted" };
  }
  if (change > 0) {
    return { text: `↑${change}`, className: "text-accent-green" };
  }
  return { text: `↓${Math.abs(change)}`, className: "text-red" };
}

/** Positive change = moved up in SERP (position number decreased). */
export function computePositionChange(
  current: number | null,
  previous: number | null
): number | null {
  if (current === null || previous === null) return null;
  return previous - current;
}

export function trendLineColor(data: (number | null)[]): string {
  const valid = data.filter((v): v is number => v !== null);
  if (valid.length < 2) return "#444444";
  const earliest = valid[0];
  const latest = valid[valid.length - 1];
  if (latest < earliest) return "#4ade80";
  if (latest > earliest) return "#f87171";
  return "#444444";
}
