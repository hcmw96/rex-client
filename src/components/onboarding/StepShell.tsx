"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
  }),
};

interface StepShellProps {
  children: ReactNode;
  direction: number;
  stepKey: string;
}

export function StepShell({ children, direction, stepKey }: StepShellProps) {
  return (
    <motion.div
      key={stepKey}
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
