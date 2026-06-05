"use client";

import { ClipboardList } from "lucide-react";
import { MonthProgressCard } from "@/components/reports/month-progress";
import { ReportTimeline } from "@/components/reports/report-timeline";
import { EmptyState } from "@/components/content/empty-state";
import type { ReportsPageData } from "@/lib/reports/types";

interface ReportsViewProps {
  data: ReportsPageData;
}

export function ReportsView({ data }: ReportsViewProps) {
  const hasReports = data.reports.length > 0;

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold text-primary tracking-tight">
          Reports
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Monthly performance summaries from REX
        </p>
      </header>

      <MonthProgressCard progress={data.monthProgress} />

      {hasReports ? (
        <section>
          <ReportTimeline
            reports={data.reports}
            businessName={data.businessName}
          />
        </section>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title="Your first report is on its way"
          description="REX generates a performance report at the end of each month."
        />
      )}
    </div>
  );
}
