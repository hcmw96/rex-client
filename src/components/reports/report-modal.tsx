"use client";

import { useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { X, Download } from "lucide-react";
import { looksLikeMarkdown } from "@/lib/content/format";
import {
  formatMonthYear,
  formatSentDate,
  reportTitle,
} from "@/lib/reports/format";
import type { MonthlyReport } from "@/lib/reports/types";

interface ReportModalProps {
  report: MonthlyReport | null;
  businessName: string;
  onClose: () => void;
}

function NarrativeBody({ text }: { text: string }) {
  if (looksLikeMarkdown(text)) {
    return (
      <div className="prose prose-invert prose-sm max-w-none prose-p:text-[#cccccc] prose-p:leading-relaxed prose-headings:text-primary prose-strong:text-primary">
        <ReactMarkdown>{text}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="text-sm text-[#cccccc] leading-relaxed whitespace-pre-wrap space-y-4">
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}

export function ReportModal({
  report,
  businessName,
  onClose,
}: ReportModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!report) return;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [report, handleEscape]);

  const title = report
    ? reportTitle(businessName, report.month)
    : "";

  return (
    <AnimatePresence>
      {report && (
        <div className="fixed inset-0 z-50 flex items-stretch md:items-center justify-center md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative flex flex-col w-full h-full md:h-auto md:max-h-[85vh] md:max-w-2xl md:rounded-2xl border-0 md:border border-border bg-surface shadow-2xl"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-8 pt-8 pb-4 border-b border-border">
              <div className="min-w-0">
                <h2 className="text-xl font-semibold text-primary pr-6">
                  {title}
                </h2>
                <p className="mt-1 text-sm text-secondary">
                  {formatMonthYear(report.month)}
                  {report.sent_at && (
                    <>
                      {" "}
                      · Sent {formatSentDate(report.sent_at)}
                    </>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex-shrink-0 p-2 rounded-lg text-secondary hover:text-primary hover:bg-elevated transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6">
              <NarrativeBody text={report.narrative} />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 px-8 py-6 border-t border-border">
              {report.pdf_url && (
                <a
                  href={report.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  <Download className="h-4 w-4" />
                  PDF
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors text-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
