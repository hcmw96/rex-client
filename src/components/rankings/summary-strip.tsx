interface SummaryStripProps {
  keywordsTracked: number;
  inTop10: number;
  inTop3: number;
  inTop10Delta: number | null;
  inTop3Delta: number | null;
}

function deltaColor(delta: number | null): string {
  if (delta === null || delta === 0) return "text-primary";
  return delta > 0 ? "text-accent-green" : "text-red";
}

function StatItem({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: number;
  valueClassName?: string;
}) {
  return (
    <div className="flex-1 px-6 py-4 first:pl-0 last:pr-0">
      <p className="font-mono text-2xl font-semibold tabular-nums leading-none text-primary">
        <span className={valueClassName}>{value}</span>
      </p>
      <p className="mt-2 text-sm text-secondary">{label}</p>
    </div>
  );
}

export function SummaryStrip({
  keywordsTracked,
  inTop10,
  inTop3,
  inTop10Delta,
  inTop3Delta,
}: SummaryStripProps) {
  return (
    <div className="flex flex-col sm:flex-row rounded-xl border border-border bg-surface divide-y sm:divide-y-0 sm:divide-x divide-border">
      <StatItem
        label="keywords tracked"
        value={keywordsTracked}
      />
      <StatItem
        label="in top 10"
        value={inTop10}
        valueClassName={deltaColor(inTop10Delta)}
      />
      <StatItem
        label="in top 3"
        value={inTop3}
        valueClassName={deltaColor(inTop3Delta)}
      />
    </div>
  );
}
