import { createClient } from "@/lib/supabase/server";
import {
  PLATFORM_META,
  PLATFORM_ORDER,
} from "./constants";
import type {
  AiPlatform,
  AiVisibilityRow,
  PlatformScore,
  VisibilityPageData,
} from "./types";
import { PROMPTS_PER_PLATFORM, TOTAL_PROMPTS } from "./types";

function parseDate(iso: string): Date {
  return new Date(iso + "T12:00:00");
}

function daysBefore(dateStr: string, days: number): Date {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() - days);
  return d;
}

function findClosestDate(
  dates: string[],
  target: Date
): string | null {
  if (dates.length === 0) return null;

  let best = dates[0];
  let bestDiff = Infinity;

  for (const d of dates) {
    const diff = Math.abs(parseDate(d).getTime() - target.getTime());
    if (diff < bestDiff) {
      bestDiff = diff;
      best = d;
    }
  }

  return best;
}

function scoreFromRows(rows: AiVisibilityRow[]): number {
  return rows.filter((r) => r.mentioned).length;
}

function platformScoreFromRows(
  rows: AiVisibilityRow[],
  platform: AiPlatform
): number {
  return rows
    .filter((r) => r.platform === platform && r.mentioned)
    .length;
}

export async function getDistinctSweepDates(
  clientId: string
): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("ai_visibility")
    .select("date")
    .eq("client_id", clientId)
    .order("date", { ascending: false });

  return Array.from(
    new Set((data ?? []).map((r) => r.date as string))
  );
}

export async function getSweepRows(
  clientId: string,
  date: string
): Promise<AiVisibilityRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("ai_visibility")
    .select(
      "id, client_id, date, platform, prompt, response, mentioned, position, competitor_mentions, created_at"
    )
    .eq("client_id", clientId)
    .eq("date", date);

  const rows = (data ?? []) as AiVisibilityRow[];
  const platformIndex = (p: AiPlatform) => PLATFORM_ORDER.indexOf(p);

  return rows.sort((a, b) => {
    const pd = platformIndex(a.platform) - platformIndex(b.platform);
    if (pd !== 0) return pd;
    return (
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  });
}

export async function getVisibilityPageData(
  clientId: string,
  businessName: string,
  selectedDateParam?: string
): Promise<VisibilityPageData> {
  const availableDates = await getDistinctSweepDates(clientId);
  const selectedDate =
    selectedDateParam && availableDates.includes(selectedDateParam)
      ? selectedDateParam
      : availableDates[0] ?? "";

  const currentRows = selectedDate
    ? await getSweepRows(clientId, selectedDate)
    : [];

  const comparisonTarget = selectedDate
    ? daysBefore(selectedDate, 30)
    : daysBefore(new Date().toISOString().split("T")[0], 30);
  const comparisonDate = findClosestDate(availableDates, comparisonTarget);
  const comparisonRows =
    comparisonDate && comparisonDate !== selectedDate
      ? await getSweepRows(clientId, comparisonDate)
      : [];

  const totalScore = scoreFromRows(currentRows);
  const prevTotal = comparisonRows.length > 0 ? scoreFromRows(comparisonRows) : null;
  const totalChange =
    prevTotal !== null && selectedDate ? totalScore - prevTotal : null;

  const platformScores: PlatformScore[] = PLATFORM_ORDER.map((platform) => {
    const score = platformScoreFromRows(currentRows, platform);
    const prevScore =
      comparisonRows.length > 0
        ? platformScoreFromRows(comparisonRows, platform)
        : null;
    return {
      platform,
      label: PLATFORM_META[platform].label,
      score,
      max: PROMPTS_PER_PLATFORM,
      change:
        prevScore !== null && selectedDate ? score - prevScore : null,
    };
  });

  return {
    businessName,
    selectedDate,
    availableDates,
    totalScore,
    maxScore: TOTAL_PROMPTS,
    totalChange,
    platformScores,
    prompts: currentRows,
  };
}
