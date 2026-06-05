import { redirect } from "next/navigation";

export default function AiVisibilityRedirect({
  searchParams,
}: {
  searchParams: { date?: string };
}) {
  const query = searchParams.date ? `?date=${searchParams.date}` : "";
  redirect(`/dashboard/visibility${query}`);
}
