import type { AiPlatform } from "./types";

export const PLATFORM_META: Record<
  AiPlatform,
  { label: string; dotColor: string }
> = {
  chatgpt: { label: "ChatGPT", dotColor: "#4ade80" },
  perplexity: { label: "Perplexity", dotColor: "#60a5fa" },
  google_ai: { label: "Google AI", dotColor: "#fbbf24" },
};

export const PLATFORM_ORDER: AiPlatform[] = [
  "chatgpt",
  "perplexity",
  "google_ai",
];

export function progressBarColor(score: number): string {
  if (score >= 4) return "#4ade80";
  if (score >= 2) return "#fbbf24";
  return "#f87171";
}
