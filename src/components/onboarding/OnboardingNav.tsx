"use client";

import { useState } from "react";
import { useOnboarding } from "@/context/OnboardingContext";
import { Button } from "@/components/ui/Button";

interface OnboardingNavProps {
  canContinue: boolean;
  isLastStep: boolean;
}

export function OnboardingNav({ canContinue, isLastStep }: OnboardingNavProps) {
  const { step, nextStep, prevStep, data } = useOnboarding();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!canContinue) return;

    if (!isLastStep) {
      nextStep();
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const saveRes = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!saveRes.ok) {
        const body = await saveRes.json().catch(() => ({}));
        throw new Error(body.error || "Failed to save onboarding data");
      }

      const checkoutRes = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ package: data.selectedPackage }),
      });

      if (!checkoutRes.ok) {
        const body = await checkoutRes.json().catch(() => ({}));
        throw new Error(body.error || "Failed to start checkout");
      }

      const { url } = await checkoutRes.json();
      if (!url) throw new Error("No checkout URL returned");

      window.location.href = url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
        {step > 1 ? (
          <Button type="button" variant="ghost" onClick={prevStep}>
            Back
          </Button>
        ) : (
          <div />
        )}
        <div className="flex flex-col items-end gap-2">
          {error && (
            <p className="text-xs text-red-400 max-w-xs text-right">{error}</p>
          )}
          <Button
            type="button"
            onClick={handleContinue}
            disabled={!canContinue}
            isLoading={isSubmitting}
          >
            {isLastStep ? "Subscribe & launch →" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
