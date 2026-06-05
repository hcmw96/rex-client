import { createClient } from "@/lib/supabase/server";
import type { KeywordTableRow, RankingRow, RankingsPageData } from "./types";
import {
  formatSweepDate,
  getPositionFromJson,
  getRowDate,
  computePositionChange,
} from "./parse";

const SPARKLINE_OFFSETS_DAYS = [21, 14, 7, 0];

function daysAgo(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() - days);
  return d;
}

function findClosestRow(
  rows: RankingRow[],
  target: Date
): RankingRow | null {
  if (rows.length === 0) return null;

  let best: RankingRow | null = null;
  let bestDiff = Infinity;

  for (const row of rows) {
    const rowDate = getRowDate(row);
    const diff = Math.abs(rowDate.getTime() - target.getTime());
    if (diff < bestDiff) {
      bestDiff = diff;
      best = row;
    }
  }

  return best;
}

function collectKeywords(
  clientKeywords: string[],
  latestJson: RankingRow["rankings_json"]
): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];

  for (const kw of clientKeywords) {
    const trimmed = kw.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      ordered.push(trimmed);
    }
  }

  if (latestJson && typeof latestJson === "object") {
    for (const key of Object.keys(latestJson)) {
      if (key && !seen.has(key)) {
        seen.add(key);
        ordered.push(key);
      }
    }
  }

  return ordered;
}

export async function getRankingsPageData(
  clientId: string,
  clientKeywords: string[]
): Promise<RankingsPageData> {
  const supabase = await createClient();

  const { data: rows } = await supabase
    .from("rankings")
    .select(
      "id, client_id, date, created_at, keywords_ranking, in_top_10, in_top_3, rankings_json, analysis"
    )
    .eq("client_id", clientId)
    .order("date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(60);

  const allRows = (rows ?? []) as RankingRow[];
  const latest = allRows[0] ?? null;
  const latestDate = latest
    ? latest.date ?? latest.created_at.split("T")[0]
    : null;
  const baseDate = latest ? getRowDate(latest) : new Date();

  const weekAgoRow = findClosestRow(allRows, daysAgo(baseDate, 7));

  const sparklineRows = SPARKLINE_OFFSETS_DAYS.map((offset) =>
    findClosestRow(allRows, daysAgo(baseDate, offset))
  );

  const keywords = collectKeywords(
    clientKeywords,
    latest?.rankings_json ?? {}
  );

  const tableRows: KeywordTableRow[] = keywords.map((keyword) => {
    const current = getPositionFromJson(latest?.rankings_json, keyword);
    const prior = getPositionFromJson(weekAgoRow?.rankings_json, keyword);
    const change = computePositionChange(
      current.position,
      prior.position
    );

    const trend = sparklineRows.map((row) => {
      if (!row) return null;
      return getPositionFromJson(row.rankings_json, keyword).position;
    });

    return {
      keyword,
      position: current.position,
      change,
      trend,
      pageUrl: current.url,
    };
  });

  const showPageColumn = tableRows.some((r) => Boolean(r.pageUrl));

  const inTop10 = latest?.in_top_10 ?? 0;
  const inTop3 = latest?.in_top_3 ?? 0;
  const prevTop10 = weekAgoRow?.in_top_10;
  const prevTop3 = weekAgoRow?.in_top_3;

  return {
    latestDate,
    latestDateLabel: formatSweepDate(latestDate),
    analysis: latest?.analysis ?? null,
    keywordsTracked: clientKeywords.filter((k) => k.trim()).length,
    inTop10,
    inTop3,
    inTop10Delta:
      weekAgoRow != null && prevTop10 != null ? inTop10 - prevTop10 : null,
    inTop3Delta:
      weekAgoRow != null && prevTop3 != null ? inTop3 - prevTop3 : null,
    rows: tableRows,
    showPageColumn,
  };
}
