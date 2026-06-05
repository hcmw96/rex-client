import type { Metadata } from "next";
import { ContentView } from "@/components/content/content-view";

export const metadata: Metadata = {
  title: "Content — REX",
};
import {
  getClientForUser,
  requireUser,
} from "@/lib/dashboard/queries";
import {
  getBlogPosts,
  getGbpPosts,
  parseContentTab,
} from "@/lib/content/queries";

interface ContentPageProps {
  searchParams: { tab?: string };
}

export default async function ContentPage({ searchParams }: ContentPageProps) {
  const activeTab = parseContentTab(searchParams.tab);

  const { user } = await requireUser();
  if (!user) return null;

  const client = await getClientForUser(user.id);
  if (!client) return null;

  const [blogPosts, gbpPosts] = await Promise.all([
    getBlogPosts(client.id),
    getGbpPosts(client.id),
  ]);

  return (
    <ContentView
      activeTab={activeTab}
      initialBlogPosts={blogPosts}
      initialGbpPosts={gbpPosts}
    />
  );
}
