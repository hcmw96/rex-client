"use client";

import { useOnboarding } from "@/context/OnboardingContext";
import { Input } from "@/components/ui/Input";

export function StepBusinessBasics() {
  const { data, updateData } = useOnboarding();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Business basics
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          The essentials we need to represent you accurately online.
        </p>
      </header>
      <div className="space-y-6 max-w-lg">
        <Input
          label="Business name"
          value={data.businessName}
          onChange={(e) => updateData({ businessName: e.target.value })}
        />
        <Input
          label="Website URL"
          type="url"
          placeholder="https://"
          value={data.businessUrl}
          onChange={(e) => updateData({ businessUrl: e.target.value })}
        />
        <Input
          label="Address"
          placeholder="Street, city, postcode"
          value={data.address}
          onChange={(e) => updateData({ address: e.target.value })}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+44 ..."
          value={data.phone}
          onChange={(e) => updateData({ phone: e.target.value })}
        />
        <Input
          label="Google Business Profile URL"
          type="url"
          placeholder="https://maps.google.com/..."
          hint="Optional — helps us sync your listing faster"
          value={data.gbpUrl}
          onChange={(e) => updateData({ gbpUrl: e.target.value })}
        />
      </div>
    </div>
  );
}
