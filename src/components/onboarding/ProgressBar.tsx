"use client";

import { motion } from "framer-motion";
import { ONBOARDING_STEPS } from "@/lib/types";

interface ProgressBarProps {
  currentStep: number;
}

export function ProgressBar({ currentStep }: ProgressBarProps) {
  const progress = (currentStep / ONBOARDING_STEPS) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-3xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium tracking-widest uppercase text-secondary">
            Setup
          </span>
          <span className="text-xs text-secondary tabular-nums">
            {currentStep} of {ONBOARDING_STEPS}
          </span>
        </div>
        <div className="h-0.5 bg-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent-green rounded-full"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>
    </div>
  );
}
