import type { Metadata } from "next";
import { KeywordTable } from "@/components/rankings/keyword-table";

export const metadata: Metadata = {
  title: "Rankings — REX",
};
import { SummaryStrip } from "@/components/rankings/summary-strip";
import {
  getClientForUser,
  requireUser,
} from "@/lib/dashboard/queries";
import { getRankingsPageData } from "@/lib/rankings/queries";

export default async function RankingsPage() {
  const { user } = await requireUser();
  if (!user) return null;

  const client = await getClientForUser(user.id);
  if (!client) return null;

  const data = await getRankingsPageData(
    client.id,
    client.keywords ?? []
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary tracking-tight">
            Rankings
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Updated daily at 6:00 AM
          </p>
        </div>
        {data.latestDate && (
          <p className="font-mono text-sm text-secondary tabular-nums sm:pt-1">
            {data.latestDateLabel}
          </p>
        )}
      </header>

      <SummaryStrip
        keywordsTracked={data.keywordsTracked}
        inTop10={data.inTop10}
        inTop3={data.inTop3}
        inTop10Delta={data.inTop10Delta}
        inTop3Delta={data.inTop3Delta}
      />

      {data.analysis ? (
        <section className="rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent-gold"
              aria-hidden
            />
            <span className="text-xs font-medium uppercase tracking-widest text-secondary">
              Rex Analysis
            </span>
          </div>
          <p className="text-sm leading-relaxed text-secondary">
            {data.analysis}
          </p>
        </section>
      ) : null}

      <section>
        <KeywordTable
          rows={data.rows}
          showPageColumn={data.showPageColumn}
        />
      </section>
    </div>
  );
}
