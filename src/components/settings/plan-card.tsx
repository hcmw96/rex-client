"use client";

import { motion } from "framer-motion";
import {
  formatPackagePrice,
  PACKAGE_ORDER,
  PACKAGE_CONFIG,
  type PackageId,
} from "@/lib/packages";

interface PlanCardProps {
  packageId: PackageId;
  selected: boolean;
  onSelect: (id: PackageId) => void;
  index?: number;
  mode?: "select" | "change";
  currentPackageId?: PackageId;
}

export function PlanCard({
  packageId,
  selected,
  onSelect,
  index = 0,
  mode = "select",
  currentPackageId,
}: PlanCardProps) {
  const config = PACKAGE_CONFIG[packageId];
  const isCurrent = mode === "change" && currentPackageId === packageId;
  const currentIdx = currentPackageId
    ? PACKAGE_ORDER.indexOf(currentPackageId)
    : -1;
  const thisIdx = PACKAGE_ORDER.indexOf(packageId);

  let actionLabel = "Select";
  if (mode === "change") {
    if (isCurrent) actionLabel = "Current";
    else if (thisIdx > currentIdx) actionLabel = "Upgrade";
    else actionLabel = "Downgrade";
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.35 }}
      className={`
        relative flex flex-col rounded-xl border bg-surface p-6 transition-all duration-150
        ${
          selected
            ? "border-accent-gold shadow-[0_0_20px_rgba(251,191,36,0.08)]"
            : "border-border hover:border-border-active"
        }
      `}
    >
      {config.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-accent-gold/10 text-accent-gold border border-accent-gold/20">
          Popular
        </span>
      )}

      <h3
        className="text-lg font-semibold mb-4"
        style={{ color: config.color }}
      >
        {config.name}
      </h3>

      <p className="mb-6">
        <span className="font-mono text-3xl font-bold text-primary tabular-nums">
          {formatPackagePrice(config.price)}
        </span>
        <span className="text-sm text-muted">/mo</span>
      </p>

      <ul className="space-y-2.5 mb-8 flex-1">
        {config.features.map((feature) => (
          <li
            key={feature}
            className="flex gap-2 text-sm text-secondary leading-snug"
          >
            <span style={{ color: config.color }} aria-hidden>
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(packageId)}
        disabled={isCurrent && mode === "change"}
        className={`
          w-full py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors duration-150
          ${
            selected
              ? "bg-accent-gold text-background hover:bg-accent-gold/90"
              : "border border-border text-secondary hover:text-primary hover:border-border-active"
          }
          ${isCurrent && mode === "change" ? "opacity-60 cursor-default" : ""}
        `}
      >
        {selected && mode === "select" ? "Selected" : actionLabel}
      </button>
    </motion.article>
  );
}

export function PlanCardGrid({
  selectedId,
  onSelect,
  mode = "select",
  currentPackageId,
}: {
  selectedId: PackageId;
  onSelect: (id: PackageId) => void;
  mode?: "select" | "change";
  currentPackageId?: PackageId;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {PACKAGE_ORDER.map((id, index) => (
        <PlanCard
          key={id}
          packageId={id}
          selected={selectedId === id}
          onSelect={onSelect}
          index={index}
          mode={mode}
          currentPackageId={currentPackageId}
        />
      ))}
    </div>
  );
}
