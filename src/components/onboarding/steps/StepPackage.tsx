"use client";

import { PlanCardGrid } from "@/components/settings/plan-card";
import { useOnboarding } from "@/context/OnboardingContext";

export function StepPackage() {
  const { data, updateData } = useOnboarding();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Choose your plan
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          Pick the level of support that fits how fast you want to grow.
        </p>
      </header>

      <PlanCardGrid
        selectedId={data.selectedPackage}
        onSelect={(id) => updateData({ selectedPackage: id })}
      />

      <p className="text-xs text-muted text-center">
        No long contracts. Cancel anytime.
      </p>
    </div>
  );
}
