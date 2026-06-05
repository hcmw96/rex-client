import {
  getPackageById,
  PACKAGE_CONFIG,
  packageIdFromName,
  type PackageId,
} from "@/lib/packages";

export type PackageName = "Get Found" | "Get Chosen" | "Get Ahead";

const PACKAGE_COLORS: Record<PackageName, string> = {
  "Get Found": "#4ade80",
  "Get Chosen": "#60a5fa",
  "Get Ahead": "#fbbf24",
};

export function normalizePackageName(
  name: string | null | undefined
): PackageName {
  if (!name) return "Get Found";
  if (name in PACKAGE_COLORS) return name as PackageName;
  const id = packageIdFromName(name);
  return getPackageById(id).name as PackageName;
}

export function getPackageColor(name: string | null | undefined): string {
  const normalized = normalizePackageName(name);
  return PACKAGE_COLORS[normalized];
}

export { PACKAGE_CONFIG, type PackageId };
