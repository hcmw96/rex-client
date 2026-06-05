"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import type { ChangeDirection } from "@/lib/dashboard/types";

interface StatCardProps {
  label: string;
  value: number | null;
  suffix?: string;
  denominator?: number;
  change?: number;
  changeDirection?: ChangeDirection;
  animateCount?: boolean;
}

function getChangeColor(direction?: ChangeDirection) {
  if (direction === "positive") return "text-accent-green";
  if (direction === "negative") return "text-red";
  return "text-primary";
}

function inferDirection(change: number): ChangeDirection {
  if (change === 0) return "neutral";
  return change > 0 ? "positive" : "negative";
}

function AnimatedNumber({
  value,
  enabled,
}: {
  value: number;
  enabled: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (ref.current) {
      ref.current.textContent = String(Math.round(latest));
    }
  });

  useEffect(() => {
    if (!enabled) {
      if (ref.current) ref.current.textContent = String(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration: 1,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [motionValue, value, enabled]);

  return <span ref={ref}>0</span>;
}

export function StatCard({
  label,
  value,
  suffix,
  denominator,
  change,
  changeDirection,
  animateCount = true,
}: StatCardProps) {
  const isPlaceholder = value === null;
  const direction =
    changeDirection ??
    (change !== undefined ? inferDirection(change) : "neutral");

  return (
    <div className="flex-1 min-w-0 rounded-xl bg-surface border border-border p-6">
      <p className="text-xs text-secondary uppercase tracking-widest mb-4">
        {label}
      </p>
      <div className="flex items-end justify-between gap-3">
        <p
          className={`font-mono text-3xl font-semibold tabular-nums leading-none ${getChangeColor(isPlaceholder ? "neutral" : direction)}`}
        >
          {isPlaceholder ? (
            <>
              <span className="text-muted">—</span>
              {suffix && (
                <span className="text-secondary text-xl font-normal">
                  {suffix}
                </span>
              )}
            </>
          ) : denominator !== undefined ? (
            <>
              <AnimatedNumber value={value} enabled={animateCount} />
              <span className="text-secondary text-xl font-normal">
                {" "}
                of {denominator}
              </span>
            </>
          ) : (
            <>
              <AnimatedNumber value={value} enabled={animateCount} />
              {suffix && (
                <span className="text-secondary text-xl font-normal">
                  {suffix}
                </span>
              )}
            </>
          )}
        </p>
        {change !== undefined && change !== 0 && !isPlaceholder && (
          <span
            className={`font-mono text-xs font-medium mb-1 ${
              direction === "positive"
                ? "text-accent-green"
                : direction === "negative"
                  ? "text-red"
                  : "text-muted"
            }`}
          >
            {change > 0 ? "+" : ""}
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
