export type AiPlatform = "chatgpt" | "perplexity" | "google_ai";
export type PlatformFilter = "all" | AiPlatform;

export interface AiVisibilityRow {
  id: string;
  client_id: string;
  date: string;
  platform: AiPlatform;
  prompt: string;
  response: string;
  mentioned: boolean;
  position: number | null;
  competitor_mentions: Record<string, number> | null;
  created_at: string;
}

export interface PlatformScore {
  platform: AiPlatform;
  label: string;
  score: number;
  max: number;
  change: number | null;
}

export interface VisibilityPageData {
  businessName: string;
  selectedDate: string;
  availableDates: string[];
  totalScore: number;
  maxScore: number;
  totalChange: number | null;
  platformScores: PlatformScore[];
  prompts: AiVisibilityRow[];
}

export const PROMPTS_PER_PLATFORM = 5;
export const TOTAL_PROMPTS = 15;
