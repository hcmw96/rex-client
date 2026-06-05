"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_ONBOARDING_DATA,
  type OnboardingData,
} from "@/lib/types";

interface OnboardingContextValue {
  data: OnboardingData;
  step: number;
  direction: number;
  setStep: (step: number) => void;
  updateData: (partial: Partial<OnboardingData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(INITIAL_ONBOARDING_DATA);
  const [step, setStepState] = useState(1);
  const [direction, setDirection] = useState(1);

  const setStep = useCallback((newStep: number) => {
    setStepState((prev) => {
      setDirection(newStep > prev ? 1 : -1);
      return newStep;
    });
  }, []);

  const updateData = useCallback((partial: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  }, []);

  const nextStep = useCallback(() => {
    setDirection(1);
    setStepState((s) => Math.min(s + 1, 7));
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setStepState((s) => Math.max(s - 1, 1));
  }, []);

  const value = useMemo(
    () => ({
      data,
      step,
      direction,
      setStep,
      updateData,
      nextStep,
      prevStep,
    }),
    [data, step, direction, setStep, updateData, nextStep, prevStep]
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return ctx;
}
