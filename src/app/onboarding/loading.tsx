import { Skeleton } from "@/components/ui/skeleton";

export default function OnboardingLoading() {
  return (
    <div className="min-h-screen flex flex-col pt-28 pb-32 px-6 max-w-3xl mx-auto w-full space-y-8">
      <Skeleton className="h-12 w-full max-w-md mx-auto" />
      <Skeleton className="h-6 w-64 mx-auto" />
      <Skeleton className="h-14 w-full max-w-md mx-auto rounded-xl" />
    </div>
  );
}
