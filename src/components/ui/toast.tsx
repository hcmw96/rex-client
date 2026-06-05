"use client";

import { AnimatePresence, motion } from "framer-motion";

export interface ToastItem {
  id: number;
  message: string;
  type: "success" | "error";
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="fixed z-[100] flex flex-col gap-2 pointer-events-none
        bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm
        md:bottom-6 md:left-auto md:right-6 md:translate-x-0 md:w-auto"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex rounded-lg border border-border bg-surface px-4 py-3 text-sm text-primary shadow-lg overflow-hidden"
          >
            <span
              className={`w-1 flex-shrink-0 rounded-full mr-3 ${
                t.type === "success" ? "bg-accent-green" : "bg-red"
              }`}
              aria-hidden
            />
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              className="ml-2 text-muted hover:text-primary cursor-pointer text-xs"
              aria-label="Dismiss"
            >
              ×
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
