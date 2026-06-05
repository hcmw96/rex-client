"use client";

import { trendLineColor } from "@/lib/rankings/parse";

interface SparklineProps {
  data: (number | null)[];
  width?: number;
  height?: number;
}

export function Sparkline({
  data,
  width = 80,
  height = 24,
}: SparklineProps) {
  const padding = 2;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;

  const points = data
    .map((value, index) => ({ value, index }))
    .filter((p): p is { value: number; index: number } => p.value !== null);

  if (points.length === 0) {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden
      />
    );
  }

  const positions = points.map((p) => p.value);
  const minPos = Math.min(...positions);
  const maxPos = Math.max(...positions);
  const range = maxPos - minPos || 1;

  const coords = points.map(({ value, index }) => {
    const x =
      data.length === 1
        ? padding + innerW / 2
        : padding + (index / (data.length - 1)) * innerW;
    const normalized = (value - minPos) / range;
    const y = padding + innerH - normalized * innerH;
    return { x, y };
  });

  const pathD = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(2)} ${c.y.toFixed(2)}`)
    .join(" ");

  const stroke = trendLineColor(data);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden
    >
      <path
        d={pathD}
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
