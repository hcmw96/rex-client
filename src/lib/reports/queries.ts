import { createClient } from "@/lib/supabase/server";
import { currentMonthBounds } from "./format";
import type {
  MonthProgress,
  MonthlyReport,
  ReportsPageData,
  RexActionStatus,
} from "./types";

interface RexActionRow {
  id: string;
  status: RexActionStatus;
  action_type: string | null;
  description: string | null;
}

const ACTION_SUMMARY: Record<
  string,
  (count: number) => string | null
> = {
  ranking_sweep: (n) =>
    n === 1 ? "Rankings updated" : `${n} ranking sweeps`,
  rankings_updated: (n) =>
    n === 1 ? "Rankings updated" : `${n} ranking sweeps`,
  blog_published: (n) =>
    `${n} blog post${n === 1 ? "" : "s"} published`,
  blog_post_published: (n) =>
    `${n} blog post${n === 1 ? "" : "s"} published`,
  link_prospected: (n) =>
    `${n} link${n === 1 ? "" : "s"} prospected`,
  links_prospected: (n) =>
    `${n} link${n === 1 ? "" : "s"} prospected`,
  ai_visibility_sweep: (n) =>
    `${n} AI visibility sweep${n === 1 ? "" : "s"}`,
  ai_visibility: (n) =>
    `${n} AI visibility sweep${n === 1 ? "" : "s"}`,
};

function inferActionType(description: string): string | null {
  const lower = description.toLowerCase();
  if (lower.includes("ranking")) return "ranking_sweep";
  if (lower.includes("blog")) return "blog_published";
  if (lower.includes("link")) return "link_prospected";
  if (lower.includes("ai visibility") || lower.includes("visibility sweep")) {
    return "ai_visibility_sweep";
  }
  return null;
}

function buildSummaryLine(actions: RexActionRow[]): string {
  const counts = new Map<string, number>();

  for (const action of actions) {
    const type =
      action.action_type ?? inferActionType(action.description ?? "") ?? "other";
    counts.set(type, (counts.get(type) ?? 0) + 1);
  }

  const parts: string[] = [];
  const order = [
    "ranking_sweep",
    "rankings_updated",
    "blog_published",
    "blog_post_published",
    "link_prospected",
    "links_prospected",
    "ai_visibility_sweep",
    "ai_visibility",
  ];

  for (const key of order) {
    const count = counts.get(key);
    if (!count) continue;
    const formatter = ACTION_SUMMARY[key];
    const phrase = formatter?.(count);
    if (phrase) parts.push(phrase);
    counts.delete(key);
  }

  return parts.length > 0 ? parts.join(" · ") : "Work in progress this month";
}

export async function getMonthProgress(
  clientId: string
): Promise<MonthProgress> {
  const bounds = currentMonthBounds();
  const supabase = await createClient();

  const { data } = await supabase
    .from("rex_actions")
    .select("id, status, action_type, description")
    .eq("client_id", clientId)
    .gte("created_at", bounds.start)
    .lt("created_at", bounds.end);

  const actions = (data ?? []) as RexActionRow[];
  const totalTasks = actions.length;
  const completedTasks = actions.filter(
    (a) => a.status === "completed"
  ).length;

  return {
    monthLabel: bounds.label,
    year: bounds.year,
    month: bounds.month,
    totalTasks,
    completedTasks,
    summaryLine: buildSummaryLine(actions),
  };
}

export async function getMonthlyReports(
  clientId: string
): Promise<MonthlyReport[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("reports")
    .select(
      "id, client_id, month, narrative, status, sent_at, pdf_url, created_at"
    )
    .eq("client_id", clientId)
    .order("month", { ascending: false });

  return (data ?? []) as MonthlyReport[];
}

export async function getReportsPageData(
  clientId: string,
  businessName: string
): Promise<ReportsPageData> {
  const [monthProgress, reports] = await Promise.all([
    getMonthProgress(clientId),
    getMonthlyReports(clientId),
  ]);

  return {
    businessName,
    monthProgress,
    reports,
  };
}
