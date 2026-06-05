"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const MAX_KEYWORDS = 10;

export function StepKeywords() {
  const { data, updateData } = useOnboarding();
  const keywords = data.keywords;

  const updateKeyword = (index: number, value: string) => {
    const next = [...keywords];
    next[index] = value;
    updateData({ keywords: next });
  };

  const addKeyword = () => {
    if (keywords.length < MAX_KEYWORDS) {
      updateData({ keywords: [...keywords, ""] });
    }
  };

  const removeKeyword = (index: number) => {
    if (keywords.length > 1) {
      updateData({
        keywords: keywords.filter((_, i) => i !== index),
      });
    }
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Keywords
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          What should people type to find you? Up to {MAX_KEYWORDS} target
          phrases.
        </p>
      </header>
      <div className="space-y-4 max-w-lg">
        {keywords.map((keyword, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="flex gap-3 items-start"
          >
            <div className="flex-1">
              <Input
                label={index === 0 ? "Target keyword" : undefined}
                placeholder="e.g. emergency plumber Manchester"
                value={keyword}
                onChange={(e) => updateKeyword(index, e.target.value)}
              />
            </div>
            {keywords.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                className="mt-8 px-3"
                onClick={() => removeKeyword(index)}
                aria-label="Remove keyword"
              >
                ×
              </Button>
            )}
          </motion.div>
        ))}
        {keywords.length < MAX_KEYWORDS && (
          <Button type="button" variant="secondary" onClick={addKeyword}>
            + Add keyword
          </Button>
        )}
      </div>
    </div>
  );
}
