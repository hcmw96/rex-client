"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const MAX_COMPETITORS = 5;

export function StepCompetitors() {
  const { data, updateData } = useOnboarding();

  const urls = data.competitorUrls;

  const updateUrl = (index: number, value: string) => {
    const next = [...urls];
    next[index] = value;
    updateData({ competitorUrls: next });
  };

  const addUrl = () => {
    if (urls.length < MAX_COMPETITORS) {
      updateData({ competitorUrls: [...urls, ""] });
    }
  };

  const removeUrl = (index: number) => {
    if (urls.length > 1) {
      updateData({
        competitorUrls: urls.filter((_, i) => i !== index),
      });
    }
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Competitors
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          Who else shows up when your customers search? Add up to{" "}
          {MAX_COMPETITORS} websites.
        </p>
      </header>
      <div className="space-y-4 max-w-lg">
        {urls.map((url, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex gap-3 items-start"
          >
            <div className="flex-1">
              <Input
                label={index === 0 ? "Competitor URL" : undefined}
                type="url"
                placeholder="https://competitor.com"
                value={url}
                onChange={(e) => updateUrl(index, e.target.value)}
              />
            </div>
            {urls.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                className="mt-8 px-3"
                onClick={() => removeUrl(index)}
                aria-label="Remove competitor"
              >
                ×
              </Button>
            )}
          </motion.div>
        ))}
        {urls.length < MAX_COMPETITORS && (
          <Button type="button" variant="secondary" onClick={addUrl}>
            + Add another
          </Button>
        )}
      </div>
    </div>
  );
}
