"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";

interface ScoreHeroProps {
  score: number;
  maxScore: number;
  change: number | null;
}

function AnimatedScore({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (ref.current) ref.current.textContent = String(Math.round(latest));
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [motionValue, value]);

  return <span ref={ref}>0</span>;
}

export function ScoreHero({ score, maxScore, change }: ScoreHeroProps) {
  const showChange = change !== null && change !== 0;
  const changeClass =
    change !== null && change > 0
      ? "text-accent-green"
      : change !== null && change < 0
        ? "text-red"
        : "";

  return (
    <section className="flex flex-col items-center py-10 text-center">
      <div className="flex items-baseline justify-center gap-2">
        <span className="font-mono text-6xl font-bold text-accent-blue tabular-nums leading-none">
          <AnimatedScore value={score} />
        </span>
        <span className="font-mono text-2xl text-muted tabular-nums">
          of {maxScore}
        </span>
      </div>
      <p className="mt-4 text-sm text-secondary uppercase tracking-widest">
        AI Visibility Score
      </p>
      {showChange && change !== null && (
        <p className={`mt-2 font-mono text-sm tabular-nums ${changeClass}`}>
          {change > 0 ? "↑" : "↓"}
          {Math.abs(change)} this month
        </p>
      )}
    </section>
  );
}
