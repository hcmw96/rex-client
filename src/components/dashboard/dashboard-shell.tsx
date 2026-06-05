"use client";

import type { ReactNode } from "react";
import { Sidebar, DashboardHeader } from "@/components/dashboard/sidebar";
import { DashboardPageTransition } from "@/components/dashboard/dashboard-page-transition";
import { ToastProvider } from "@/lib/use-toast";
import type { Client } from "@/lib/dashboard/types";

interface DashboardShellProps {
  client: Client;
  children: ReactNode;
}

export function DashboardShell({ client, children }: DashboardShellProps) {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-background">
        <Sidebar client={client} />
        <div className="md:pl-[240px] flex flex-col min-h-screen pb-20 md:pb-0">
          <DashboardHeader client={client} />
          <header className="hidden md:flex sticky top-0 z-30 items-center justify-end px-8 py-5 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center gap-3">
              <span className="text-sm text-primary font-medium">
                {client.business_name}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-elevated border border-border-active text-xs font-medium font-mono text-primary">
                {(client.business_name || "?")
                  .split(/\s+/)
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
            </div>
          </header>
          <main className="flex-1 px-6 py-8 md:px-8 md:py-10 max-w-6xl w-full mx-auto">
            <DashboardPageTransition>{children}</DashboardPageTransition>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
