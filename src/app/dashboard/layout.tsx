import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  getClientForUser,
  hasActiveSubscription,
  isOnboardingComplete,
  requireUser,
} from "@/lib/dashboard/queries";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requireUser();

  if (!user) {
    redirect("/auth/login?next=/dashboard");
  }

  const complete = await isOnboardingComplete(user.id);
  if (!complete) {
    redirect("/onboarding");
  }

  const active = await hasActiveSubscription(user.id);
  if (!active) {
    redirect("/onboarding/success?pending=1");
  }

  const client = await getClientForUser(user.id);

  if (!client) {
    redirect("/onboarding");
  }

  return <DashboardShell client={client}>{children}</DashboardShell>;
}
