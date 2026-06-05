"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  FileText,
  Home,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Client } from "@/lib/dashboard/types";

const NAV_ITEMS: { href: string; label: string; mobileLabel: string; icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Home", mobileLabel: "Home", icon: Home },
  { href: "/dashboard/rankings", label: "Rankings", mobileLabel: "Rankings", icon: BarChart3 },
  { href: "/dashboard/content", label: "Content", mobileLabel: "Content", icon: FileText },
  {
    href: "/dashboard/visibility",
    label: "AI Visibility",
    mobileLabel: "Visibility",
    icon: Sparkles,
  },
  { href: "/dashboard/reports", label: "Reports", mobileLabel: "Reports", icon: ClipboardList },
  { href: "/dashboard/settings", label: "Settings", mobileLabel: "Settings", icon: Settings },
];

function NavLink({
  href,
  label,
  icon: Icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium
        cursor-pointer transition-all duration-150
        ${
          isActive
            ? "bg-elevated text-primary border-l-2 border-accent-gold pl-[14px]"
            : "text-secondary hover:text-primary hover:bg-elevated/60 border-l-2 border-transparent pl-4"
        }
      `}
    >
      <Icon
        className={`h-[18px] w-[18px] flex-shrink-0 ${isActive ? "text-primary" : "text-secondary"}`}
        strokeWidth={1.75}
      />
      {label}
    </Link>
  );
}

function ClientAvatar({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-elevated border border-border-active text-xs font-medium text-primary font-mono">
      {initials || "?"}
    </span>
  );
}

interface SidebarProps {
  client: Client;
}

function isNavActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  if (href === "/dashboard/visibility") {
    return (
      pathname === "/dashboard/visibility" ||
      pathname === "/dashboard/ai-visibility"
    );
  }
  return pathname.startsWith(href);
}

export function Sidebar({ client }: SidebarProps) {
  const pathname = usePathname();
  const displayName = client.business_name || "Your business";

  return (
    <>
      <aside className="hidden md:flex fixed left-0 top-0 z-40 h-screen w-[240px] flex-col bg-background border-r border-border">
        <div className="px-6 pt-8 pb-6">
          <Link
            href="/dashboard"
            className="text-lg font-semibold tracking-[0.2em] text-primary uppercase cursor-pointer"
          >
            Rex
          </Link>
        </div>

        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              isActive={isNavActive(pathname, item.href)}
            />
          ))}
        </nav>

        <div className="px-4 py-5 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <ClientAvatar name={displayName} />
            <span className="text-sm text-primary truncate font-medium">
              {displayName}
            </span>
          </div>
        </div>
      </aside>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 bg-background border-t border-border safe-area-pb"
        aria-label="Main navigation"
      >
        <ul className="flex h-full items-center justify-around px-1">
          {NAV_ITEMS.map(({ href, mobileLabel, icon: Icon }) => {
            const active = isNavActive(pathname, href);
            return (
              <li key={href} className="flex-1 flex justify-center">
                <Link
                  href={href}
                  className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] py-1 cursor-pointer transition-colors duration-150 ${
                    active ? "text-accent-gold" : "text-muted"
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={active ? 2 : 1.75}
                  />
                  <span className="text-[10px] font-medium leading-none">
                    {mobileLabel}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export function DashboardHeader({ client }: SidebarProps) {
  const displayName = client.business_name || "Your business";
  const initials = displayName
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-background/90 backdrop-blur-md border-b border-border">
      <span className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">
        Rex
      </span>
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-sm text-primary truncate font-medium max-w-[160px]">
          {displayName}
        </span>
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-elevated border border-border-active text-xs font-medium font-mono text-primary">
          {initials || "?"}
        </span>
      </div>
    </header>
  );
}
