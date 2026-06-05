"use client";

import {
  formatSentDate,
  reportTitle,
  truncateNarrative,
} from "@/lib/reports/format";
import type { MonthlyReport } from "@/lib/reports/types";

interface ReportCardProps {
  report: MonthlyReport;
  businessName: string;
  onView: (report: MonthlyReport) => void;
}

export function ReportCard({
  report,
  businessName,
  onView,
}: ReportCardProps) {
  const title = reportTitle(businessName, report.month);
  const preview = truncateNarrative(report.narrative, 200);

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="text-base font-medium text-primary mb-2">{title}</h3>
      <p className="text-sm text-secondary leading-relaxed mb-4">{preview}</p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {report.status === "sent" && report.sent_at ? (
          <p className="text-xs text-muted font-mono">
            Sent {formatSentDate(report.sent_at)}
          </p>
        ) : (
          <p className="text-xs font-mono text-accent-gold">
            Draft — not yet sent
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onView(report)}
            className="border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors text-sm"
          >
            View
          </button>
          {report.pdf_url && (
            <a
              href={report.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors text-sm"
            >
              PDF ↓
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
