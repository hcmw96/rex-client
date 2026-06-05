import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SettingsView } from "@/components/settings/settings-view";
import {
  getClientSettings,
  requireUser,
} from "@/lib/dashboard/queries";
import { packageIdFromName } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Settings — REX",
};

export default async function SettingsPage() {
  const { user } = await requireUser();
  if (!user) redirect("/auth/login");

  const client = await getClientSettings(user.id);
  if (!client) redirect("/onboarding");

  return (
    <SettingsView
      email={user.email ?? client.email ?? ""}
      packageName={client.package_name}
      monthlyFee={client.monthly_fee}
      startDate={client.start_date}
      currentPackageId={packageIdFromName(client.package_name)}
      business={{
        business_name: client.business_name ?? "",
        business_url: client.business_url ?? "",
        address: client.address ?? "",
        phone: client.phone ?? "",
        gbp_url: client.gbp_url ?? "",
        area_served: client.area_served ?? "",
      }}
    />
  );
}
