"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import {
  formatPackagePrice,
  getPackageById,
} from "@/lib/packages";

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 py-3 border-b border-border last:border-0">
      <span className="text-secondary text-sm">{label}</span>
      <span className="text-primary text-sm text-right font-medium max-w-[60%] truncate">
        {value}
      </span>
    </div>
  );
}

export function StepConfirmation() {
  const { data } = useOnboarding();
  const pkg = getPackageById(data.selectedPackage);

  const filledCompetitors = data.competitorUrls.filter(Boolean).length;
  const filledKeywords = data.keywords.filter(Boolean).length;

  const formattedDate = data.startDate
    ? new Date(data.startDate + "T12:00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="space-y-10">
      <header className="text-center sm:text-left">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-gold/10 text-accent-gold text-2xl mb-6"
        >
          ✓
        </motion.div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Ready to launch
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          Review your details, then subscribe to activate your REX dashboard.
        </p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl bg-surface border border-border p-6 sm:p-8 max-w-lg"
      >
        <div className="mb-6 pb-6 border-b border-border">
          <p className="text-xs uppercase tracking-widest text-secondary mb-2">
            Package
          </p>
          <p
            className="text-2xl font-semibold"
            style={{ color: pkg.color }}
          >
            {pkg.name}
          </p>
          <p className="font-mono text-lg text-primary mt-1 tabular-nums">
            {formatPackagePrice(pkg.price)}
            <span className="text-sm text-muted font-sans">/mo</span>
          </p>
          <p className="text-sm text-secondary mt-2">
            Start date:{" "}
            <span className="text-primary">{formattedDate}</span>
          </p>
        </div>
        <SummaryRow label="Business" value={data.businessName} />
        <SummaryRow label="Website" value={data.businessUrl} />
        <SummaryRow label="Area served" value={data.areaServed} />
        <SummaryRow
          label="Competitors tracked"
          value={
            filledCompetitors > 0 ? String(filledCompetitors) : undefined
          }
        />
        <SummaryRow
          label="Keywords"
          value={filledKeywords > 0 ? String(filledKeywords) : undefined}
        />
        <SummaryRow
          label="Google connected"
          value={
            data.googleSearchConnected || data.googleBusinessConnected
              ? [
                  data.googleSearchConnected && "Search Console",
                  data.googleBusinessConnected && "Business Profile",
                ]
                  .filter(Boolean)
                  .join(", ")
              : "Skipped for now"
          }
        />
      </motion.div>
    </div>
  );
}
