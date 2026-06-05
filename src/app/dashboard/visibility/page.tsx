import type { Metadata } from "next";
import { Suspense } from "react";
import { VisibilityView } from "@/components/visibility/visibility-view";

export const metadata: Metadata = {
  title: "AI Visibility — REX",
};
import {
  getClientForUser,
  requireUser,
} from "@/lib/dashboard/queries";
import { getVisibilityPageData } from "@/lib/visibility/queries";

interface VisibilityPageProps {
  searchParams: { date?: string };
}

export default async function VisibilityPage({
  searchParams,
}: VisibilityPageProps) {
  const { user } = await requireUser();
  if (!user) return null;

  const client = await getClientForUser(user.id);
  if (!client) return null;

  const data = await getVisibilityPageData(
    client.id,
    client.business_name,
    searchParams.date
  );

  return (
    <Suspense fallback={<div className="text-secondary text-sm">Loading…</div>}>
      <VisibilityView data={data} />
    </Suspense>
  );
}
