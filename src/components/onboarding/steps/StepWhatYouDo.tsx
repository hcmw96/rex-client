"use client";

import { useOnboarding } from "@/context/OnboardingContext";
import { Textarea } from "@/components/ui/Textarea";
import { Input } from "@/components/ui/Input";

export function StepWhatYouDo() {
  const { data, updateData } = useOnboarding();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          What you do
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          Help us understand your offer and who you&apos;re trying to reach.
        </p>
      </header>
      <div className="space-y-6 max-w-lg">
        <Textarea
          label="Service description"
          placeholder="Describe your main services in a few sentences..."
          value={data.serviceDescription}
          onChange={(e) => updateData({ serviceDescription: e.target.value })}
        />
        <Textarea
          label="Ideal customer"
          placeholder="Who benefits most from what you offer?"
          value={data.idealCustomer}
          onChange={(e) => updateData({ idealCustomer: e.target.value })}
        />
        <Input
          label="Area served"
          placeholder="e.g. Greater Manchester, 15-mile radius"
          value={data.areaServed}
          onChange={(e) => updateData({ areaServed: e.target.value })}
        />
      </div>
    </div>
  );
}
