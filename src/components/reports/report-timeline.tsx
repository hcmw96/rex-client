"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ReportCard } from "@/components/reports/report-card";
import { ReportModal } from "@/components/reports/report-modal";
import { formatMonthYearShort } from "@/lib/reports/format";
import type { MonthlyReport } from "@/lib/reports/types";

interface ReportTimelineProps {
  reports: MonthlyReport[];
  businessName: string;
}

export function ReportTimeline({ reports, businessName }: ReportTimelineProps) {
  const [selected, setSelected] = useState<MonthlyReport | null>(null);

  if (reports.length === 0) return null;

  return (
    <>
      <div className="relative">
        <div
          className="absolute left-[11px] top-3 bottom-3 w-px bg-border"
          aria-hidden
        />
        <ul className="space-y-10">
          {reports.map((report, index) => {
            const dotColor =
              report.status === "sent" ? "bg-accent-green" : "bg-accent-gold";

            return (
              <motion.li
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="relative pl-10"
              >
                <span
                  className={`absolute left-1.5 top-1.5 z-10 h-3 w-3 rounded-full ${dotColor} ring-4 ring-background`}
                  aria-hidden
                />
                <p className="text-sm font-semibold text-primary mb-3">
                  {formatMonthYearShort(report.month)}
                </p>
                <ReportCard
                  report={report}
                  businessName={businessName}
                  onView={setSelected}
                />
              </motion.li>
            );
          })}
        </ul>
      </div>

      <ReportModal
        report={selected}
        businessName={businessName}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
