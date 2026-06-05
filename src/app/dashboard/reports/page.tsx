import type { Metadata } from "next";
import { ReportsView } from "@/components/reports/reports-view";

export const metadata: Metadata = {
  title: "Reports — REX",
};
import {
  getClientForUser,
  requireUser,
} from "@/lib/dashboard/queries";
import { getReportsPageData } from "@/lib/reports/queries";

export default async function ReportsPage() {
  const { user } = await requireUser();
  if (!user) return null;

  const client = await getClientForUser(user.id);
  if (!client) return null;

  const data = await getReportsPageData(client.id, client.business_name);

  return <ReportsView data={data} />;
}
