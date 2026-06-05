export function formatMonthYear(monthIso: string): string {
  const d = new Date(monthIso + "T12:00:00");
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export function formatMonthYearShort(monthIso: string): string {
  const d = new Date(monthIso + "T12:00:00");
  const month = d.toLocaleDateString("en-GB", { month: "long" });
  const year = d.getFullYear();
  return `${month} ${year}`;
}

export function formatSentDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function reportTitle(businessName: string, monthIso: string): string {
  return `${businessName} — ${formatMonthYear(monthIso)} Performance Report`;
}

export function truncateNarrative(text: string, max = 200): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "…";
}

export function currentMonthBounds() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return {
    start: start.toISOString(),
    end: end.toISOString(),
    label: start.toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    }),
    monthIso: start.toISOString().split("T")[0],
    year: now.getFullYear(),
    month: now.getMonth(),
  };
}
