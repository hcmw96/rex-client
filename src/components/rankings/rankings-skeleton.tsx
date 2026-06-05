import { Skeleton } from "@/components/ui/skeleton";

export function RankingsSkeleton() {
  return (
    <div className="space-y-8" aria-busy aria-label="Loading rankings">
      <div className="flex justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-4 w-24" />
      </div>

      <div className="flex flex-col sm:flex-row rounded-xl border border-border bg-surface divide-y sm:divide-y-0 sm:divide-x divide-border">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex-1 p-6 space-y-2">
            <Skeleton className="h-8 w-12" />
            <Skeleton className="h-4 w-28" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 space-y-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6 max-w-xl" />
        <Skeleton className="h-4 w-4/6 max-w-lg" />
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="flex gap-4 px-6 py-4 border-b border-border">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-14" />
          <Skeleton className="h-3 w-16 hidden sm:block" />
        </div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex gap-4 px-6 py-4 border-b border-border last:border-b-0"
          >
            <Skeleton className="h-4 w-40 flex-1 max-w-xs" />
            <Skeleton className="h-8 w-10" />
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-6 w-20 hidden sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
