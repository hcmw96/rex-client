import { redirect } from "next/navigation";
import { getPostAuthPath } from "@/lib/auth/redirects";
import { requireUser } from "@/lib/dashboard/queries";

export default async function HomePage() {
  const { user } = await requireUser();

  if (!user) {
    redirect("/auth/login");
  }

  const path = await getPostAuthPath(user.id);
  redirect(path);
}
