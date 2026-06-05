import type { Metadata } from "next";
import { Greeting } from "@/components/dashboard/greeting";

export const metadata: Metadata = {
  title: "Dashboard — REX",
};
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import {
  getActivityFeed,
  getClientForUser,
  getDashboardStats,
  requireUser,
} from "@/lib/dashboard/queries";
import type { ChangeDirection } from "@/lib/dashboard/types";

function changeDirection(delta: number | undefined): ChangeDirection | undefined {
  if (delta === undefined || delta === 0) return undefined;
  return delta > 0 ? "positive" : "negative";
}

export default async function DashboardHomePage() {
  const { user } = await requireUser();
  if (!user) return null;

  const client = await getClientForUser(user.id);
  if (!client) return null;

  const [stats, actions] = await Promise.all([
    getDashboardStats(client.id, client.keywords ?? []),
    getActivityFeed(client.id),
  ]);

  return (
    <div className="space-y-10">
      <Greeting client={client} />

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Keywords Ranking"
          value={stats.keywordsRanking}
          denominator={stats.totalKeywords || 0}
          change={stats.keywordsChange}
          changeDirection={changeDirection(stats.keywordsChange)}
        />
        <StatCard
          label="Top 10"
          value={stats.inTop10}
          change={stats.top10Change}
          changeDirection={changeDirection(stats.top10Change)}
        />
        <StatCard
          label="AI Visibility"
          value={null}
          suffix="/15"
          animateCount={false}
        />
        <StatCard
          label="Links This Month"
          value={stats.linksThisMonth}
          change={stats.linksChange}
          changeDirection={changeDirection(stats.linksChange)}
        />
      </section>

      <section>
        <h2 className="text-xs font-medium uppercase tracking-widest text-secondary mb-4">
          Recent activity
        </h2>
        <ActivityFeed actions={actions} />
      </section>
    </div>
  );
}
