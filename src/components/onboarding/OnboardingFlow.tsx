"use client";

import type { ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { OnboardingProvider, useOnboarding } from "@/context/OnboardingContext";
import { ProgressBar } from "@/components/onboarding/ProgressBar";
import { StepShell } from "@/components/onboarding/StepShell";
import { OnboardingNav } from "@/components/onboarding/OnboardingNav";
import { StepWelcome } from "@/components/onboarding/steps/StepWelcome";
import { StepBusinessBasics } from "@/components/onboarding/steps/StepBusinessBasics";
import { StepWhatYouDo } from "@/components/onboarding/steps/StepWhatYouDo";
import { StepCompetitors } from "@/components/onboarding/steps/StepCompetitors";
import { StepKeywords } from "@/components/onboarding/steps/StepKeywords";
import { StepAccess } from "@/components/onboarding/steps/StepAccess";
import { StepPackage } from "@/components/onboarding/steps/StepPackage";
import { StepConfirmation } from "@/components/onboarding/steps/StepConfirmation";

function getCanContinue(step: number, data: ReturnType<typeof useOnboarding>["data"]) {
  switch (step) {
    case 1:
      return data.businessName.trim().length > 0;
    case 2:
      return (
        data.businessName.trim().length > 0 &&
        data.businessUrl.trim().length > 0
      );
    case 3:
      return (
        data.serviceDescription.trim().length > 0 &&
        data.areaServed.trim().length > 0
      );
    case 4:
    case 5:
    case 6:
      return true;
    case 7:
      return Boolean(data.selectedPackage);
    case 8:
      return Boolean(data.selectedPackage);
    default:
      return false;
  }
}

function OnboardingSteps() {
  const { step, direction, data } = useOnboarding();
  const canContinue = getCanContinue(step, data);
  const isLastStep = step === 8;

  const steps: Record<number, ReactNode> = {
    1: <StepWelcome />,
    2: <StepBusinessBasics />,
    3: <StepWhatYouDo />,
    4: <StepCompetitors />,
    5: <StepKeywords />,
    6: <StepAccess />,
    7: <StepPackage />,
    8: <StepConfirmation />,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={step} />
      <main className="flex-1 pt-28 pb-32 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <StepShell direction={direction} stepKey={`step-${step}`}>
              {steps[step]}
            </StepShell>
          </AnimatePresence>
        </div>
      </main>
      <OnboardingNav canContinue={canContinue} isLastStep={isLastStep} />
    </div>
  );
}

export function OnboardingFlow() {
  return (
    <OnboardingProvider>
      <OnboardingSteps />
    </OnboardingProvider>
  );
}
