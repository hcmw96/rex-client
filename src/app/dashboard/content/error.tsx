"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function ContentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-16">
      <ErrorCard message={error.message} retry={reset} />
    </div>
  );
}
