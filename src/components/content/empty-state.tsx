import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[320px] py-16 text-center">
      <Icon className="h-12 w-12 text-muted mb-6" strokeWidth={1.25} />
      <p className="text-lg text-secondary">{title}</p>
      <p className="mt-2 text-sm text-muted max-w-sm">{description}</p>
    </div>
  );
}
