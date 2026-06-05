import { getGreetingPeriod } from "@/lib/dashboard/time";
import { getPackageColor, normalizePackageName } from "@/lib/dashboard/packages";
import type { Client } from "@/lib/dashboard/types";

interface GreetingProps {
  client: Client;
}

export function Greeting({ client }: GreetingProps) {
  const period = getGreetingPeriod();
  const firstName = client.first_name || "there";
  const packageName = normalizePackageName(client.package_name);
  const packageColor = getPackageColor(client.package_name);

  return (
    <header className="mb-10">
      <h1 className="text-2xl sm:text-3xl font-semibold text-primary tracking-tight">
        Good {period}, {firstName}.
      </h1>
      <p className="mt-2 text-base sm:text-lg text-secondary">
        {client.business_name}
        <span className="text-muted"> · </span>
        <span style={{ color: packageColor }}>{packageName}</span>
      </p>
    </header>
  );
}
