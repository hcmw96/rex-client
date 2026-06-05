import { Skeleton } from "@/components/ui/skeleton";

export function ContentSkeleton() {
  return (
    <div className="space-y-8" aria-busy aria-label="Loading content">
      <div className="flex gap-8 border-b border-border pb-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-24" />
        ))}
      </div>

      <div className="flex justify-between">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-4 w-16" />
      </div>

      <div className="grid gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-surface p-4 md:p-6 space-y-4"
          >
            <div className="flex justify-between">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-6 w-3/4 max-w-md" />
            <Skeleton className="h-4 w-1/2 max-w-xs" />
            <Skeleton className="h-3 w-24" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-10 w-24 rounded-lg" />
              <Skeleton className="h-10 w-20 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
