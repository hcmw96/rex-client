"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlanCardGrid } from "@/components/settings/plan-card";
import { BusinessDetails } from "@/components/settings/business-details";
import type { BusinessDetailsData } from "@/components/settings/business-details";
import { SignOutButton } from "@/components/auth/SignOutButton";
import {
  formatPackagePrice,
  getPackageById,
  type PackageId,
} from "@/lib/packages";
import { getPackageColor, normalizePackageName } from "@/lib/dashboard/packages";
import { useToast } from "@/lib/use-toast";

interface SettingsViewProps {
  email: string;
  packageName: string;
  monthlyFee: number | null;
  startDate: string | null;
  currentPackageId: PackageId;
  business: BusinessDetailsData;
}

function formatStartDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function SettingsView({
  email,
  packageName,
  monthlyFee,
  startDate,
  currentPackageId,
  business,
}: SettingsViewProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [showPlanPicker, setShowPlanPicker] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PackageId>(currentPackageId);
  const [changingPlan, setChangingPlan] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);

  const pkg = getPackageById(currentPackageId);
  const displayPrice = monthlyFee ?? pkg.price;
  const color = getPackageColor(packageName);

  const handlePortal = async () => {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const body = await res.json();
      if (!res.ok || !body.url) {
        throw new Error(body.error || "Failed to open billing portal");
      }
      window.location.href = body.url;
    } catch (e) {
      toast(
        e instanceof Error ? e.message : "Something went wrong",
        "error"
      );
      setPortalLoading(false);
    }
  };

  const handleChangePlan = async () => {
    if (selectedPlan === currentPackageId) {
      setShowPlanPicker(false);
      return;
    }
    setChangingPlan(true);
    try {
      const res = await fetch("/api/billing/change-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ package: selectedPlan }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to change plan");
      }
      toast("Plan updated", "success");
      setShowPlanPicker(false);
      router.refresh();
    } catch (e) {
      toast(
        e instanceof Error ? e.message : "Something went wrong",
        "error"
      );
    } finally {
      setChangingPlan(false);
    }
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold text-primary tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Manage your plan, billing, and account
        </p>
      </header>

      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-sm font-medium uppercase tracking-widest text-secondary mb-6">
          Your plan
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div>
            <p
              className="text-xl font-semibold"
              style={{ color }}
            >
              {normalizePackageName(packageName)}
            </p>
            <p className="font-mono text-2xl font-semibold text-primary tabular-nums mt-1">
              {formatPackagePrice(displayPrice)}
              <span className="text-sm text-muted font-sans">/mo</span>
            </p>
            <p className="text-sm text-secondary mt-2">
              Active since {formatStartDate(startDate)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowPlanPicker(!showPlanPicker)}
              className="cursor-pointer border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors duration-150 text-sm"
            >
              Change plan
            </button>
            <button
              type="button"
              onClick={handlePortal}
              disabled={portalLoading}
              className="cursor-pointer border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors duration-150 text-sm disabled:opacity-50"
            >
              {portalLoading ? "Opening…" : "Manage billing →"}
            </button>
          </div>
        </div>

        {showPlanPicker && (
          <div className="mt-8 pt-8 border-t border-border space-y-6">
            <PlanCardGrid
              selectedId={selectedPlan}
              onSelect={setSelectedPlan}
              mode="change"
              currentPackageId={currentPackageId}
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleChangePlan}
                disabled={changingPlan}
                className="bg-accent-gold text-background font-medium px-6 py-2.5 rounded-lg hover:bg-accent-gold/90 transition-colors cursor-pointer disabled:opacity-50 text-sm"
              >
                {changingPlan ? "Updating…" : "Confirm plan change"}
              </button>
            </div>
          </div>
        )}
      </section>

      <BusinessDetails initial={business} />

      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-primary mb-6">Account</h2>
        <dl className="space-y-4 mb-8">
          <div>
            <dt className="text-xs text-muted uppercase tracking-widest mb-1">
              Email
            </dt>
            <dd className="text-sm text-primary">{email}</dd>
          </div>
        </dl>
        <SignOutButton />
      </section>
    </div>
  );
}
