import type { ReactNode } from "react";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Splits response text on case-insensitive business name matches
 * and wraps matches in highlight spans.
 */
export function highlightBusinessName(
  text: string,
  businessName: string
): ReactNode[] {
  const trimmed = businessName.trim();
  if (!trimmed) return [text];

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.toLowerCase() === trimmed.toLowerCase()) {
      return (
        <mark
          key={index}
          className="bg-accent-blue/20 text-accent-blue px-1 rounded not-italic"
        >
          {part}
        </mark>
      );
    }
    return part;
  });
}

export function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
