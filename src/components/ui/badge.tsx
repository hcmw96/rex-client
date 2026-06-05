
export type BadgeVariant =
  | "draft"
  | "approved"
  | "published"
  | "pending"
  | "posted"
  | "secured"
  | "rejected";

const VARIANT_STYLES: Record<
  BadgeVariant,
  { text: string; bg: string; border: string }
> = {
  draft: {
    text: "text-accent-gold",
    bg: "bg-accent-gold/10",
    border: "border-accent-gold/20",
  },
  pending: {
    text: "text-accent-gold",
    bg: "bg-accent-gold/10",
    border: "border-accent-gold/20",
  },
  approved: {
    text: "text-accent-blue",
    bg: "bg-accent-blue/10",
    border: "border-accent-blue/20",
  },
  published: {
    text: "text-accent-green",
    bg: "bg-accent-green/10",
    border: "border-accent-green/20",
  },
  posted: {
    text: "text-accent-green",
    bg: "bg-accent-green/10",
    border: "border-accent-green/20",
  },
  secured: {
    text: "text-accent-green",
    bg: "bg-accent-green/10",
    border: "border-accent-green/20",
  },
  rejected: {
    text: "text-red",
    bg: "bg-red/10",
    border: "border-red/20",
  },
};

interface BadgeProps {
  variant: BadgeVariant;
  label: string;
  className?: string;
}

export function Badge({ variant, label, className = "" }: BadgeProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <span
      className={`
        inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border
        ${styles.text} ${styles.bg} ${styles.border} ${className}
      `}
    >
      {label}
    </span>
  );
}

export function PostTypeBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center text-[10px] font-medium uppercase tracking-wide px-2 py-0.5 rounded-full bg-border-active text-secondary">
      {label}
    </span>
  );
}

export function statusToBadgeVariant(
  status: string
): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    draft: "draft",
    pending: "pending",
    approved: "approved",
    published: "published",
    posted: "posted",
    secured: "secured",
    rejected: "rejected",
  };
  return map[status] ?? "draft";
}

export function capitalizeLabel(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
