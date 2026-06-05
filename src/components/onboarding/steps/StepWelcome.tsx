"use client";

import { useOnboarding } from "@/context/OnboardingContext";
import { Input } from "@/components/ui/Input";

export function StepWelcome() {
  const { data, updateData } = useOnboarding();

  return (
    <div className="flex flex-col items-center text-center min-h-[50vh] justify-center">
      <p className="text-sm font-medium tracking-widest uppercase text-accent-green mb-8">
        Welcome to Rex
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-primary text-balance leading-[1.1] tracking-tight mb-6">
        Let&apos;s grow{" "}
        <span className="text-accent-gold">
          {data.businessName || "your business"}
        </span>
      </h1>
      <p className="text-lg text-secondary max-w-md mb-16 leading-relaxed">
        A few minutes of setup. We&apos;ll tailor everything to how you
        actually operate.
      </p>
      <div className="w-full max-w-md text-left">
        <Input
          label="What's your business called?"
          placeholder="e.g. Riverside Dental"
          value={data.businessName}
          onChange={(e) => updateData({ businessName: e.target.value })}
          autoFocus
          className="text-center text-xl py-4"
        />
      </div>
    </div>
  );
}
