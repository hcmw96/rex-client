export type PackageId = "get_found" | "get_chosen" | "get_ahead";

export interface PackageConfig {
  id: PackageId;
  name: string;
  price: number;
  color: string;
  stripe_price_env: string;
  popular?: boolean;
  features: string[];
}

export const PACKAGE_CONFIG: Record<PackageId, PackageConfig> = {
  get_found: {
    id: "get_found",
    name: "Get Found",
    price: 495,
    color: "#4ade80",
    stripe_price_env: "STRIPE_PRICE_GET_FOUND",
    features: [
      "Weekly ranking tracking",
      "2 blog posts per month",
      "Google Business Profile posts",
      "AI visibility monitoring",
      "Monthly performance report",
    ],
  },
  get_chosen: {
    id: "get_chosen",
    name: "Get Chosen",
    price: 895,
    color: "#60a5fa",
    popular: true,
    stripe_price_env: "STRIPE_PRICE_GET_CHOSEN",
    features: [
      "Everything in Get Found",
      "4 blog posts per month",
      "Active link building",
      "Competitor monitoring",
      "Monthly strategy call",
    ],
  },
  get_ahead: {
    id: "get_ahead",
    name: "Get Ahead",
    price: 1495,
    color: "#fbbf24",
    stripe_price_env: "STRIPE_PRICE_GET_AHEAD",
    features: [
      "Everything in Get Chosen",
      "8 blog posts per month",
      "Priority link building",
      "Landing page optimisation",
      "Dedicated strategist",
    ],
  },
};

export const PACKAGE_ORDER: PackageId[] = [
  "get_found",
  "get_chosen",
  "get_ahead",
];

export function getStripePriceId(packageId: PackageId): string {
  const envKey = PACKAGE_CONFIG[packageId].stripe_price_env;
  const priceId = process.env[envKey];
  if (!priceId) {
    throw new Error(`Missing environment variable: ${envKey}`);
  }
  return priceId;
}

export function packageIdFromName(name: string | null | undefined): PackageId {
  if (!name) return "get_found";
  const lower = name.toLowerCase().replace(/\s+/g, "_");
  if (lower === "get_found") return "get_found";
  if (lower === "get_chosen") return "get_chosen";
  if (lower === "get_ahead") return "get_ahead";
  if (lower.includes("chosen")) return "get_chosen";
  if (lower.includes("ahead")) return "get_ahead";
  if (lower.includes("found")) return "get_found";
  return "get_found";
}

export function getPackageById(id: PackageId): PackageConfig {
  return PACKAGE_CONFIG[id];
}

export function formatPackagePrice(price: number): string {
  return `£${price.toLocaleString("en-GB")}`;
}
