import type { PackageId } from "@/lib/packages";

export interface Client {
  id: string;
  email: string | null;
  first_name: string;
  business_name: string;
  business_url?: string;
  address?: string;
  phone?: string;
  gbp_url?: string;
  area_served?: string;
  service_description?: string;
  ideal_customer?: string;
  package_name: string;
  monthly_fee?: number | null;
  keywords: string[];
  onboarding_completed_at: string | null;
  active?: boolean;
  stripe_customer_id?: string | null;
  stripe_subscription_id?: string | null;
  subscription_status?: string | null;
  start_date?: string | null;
  selected_package?: PackageId;
}

export interface RexAction {
  id: string;
  description: string;
  created_at: string;
}

export type ChangeDirection = "positive" | "negative" | "neutral";

export interface StatCardData {
  label: string;
  value: string;
  numericValue?: number;
  change?: number;
  changeDirection?: ChangeDirection;
  displayAsFraction?: boolean;
  denominator?: number;
}

export interface DashboardStats {
  keywordsRanking: number;
  totalKeywords: number;
  inTop10: number;
  linksThisMonth: number;
  keywordsChange?: number;
  top10Change?: number;
  linksChange?: number;
}

export type ActivityGroup = "Today" | "Yesterday" | "This Week" | "Earlier";

export interface GroupedActivity {
  group: ActivityGroup;
  items: RexAction[];
}
