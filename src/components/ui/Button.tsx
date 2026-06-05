"use client";

import { motion } from "framer-motion";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost" | "oauth";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  isLoading?: boolean;
  children?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-green text-background font-medium hover:bg-accent-green/90 shadow-[0_0_24px_rgba(74,222,128,0.15)]",
  secondary:
    "bg-elevated text-primary border border-border hover:border-secondary/50 hover:bg-surface",
  ghost: "text-secondary hover:text-primary bg-transparent",
  oauth:
    "bg-surface text-primary border border-border hover:border-secondary/40 hover:bg-elevated w-full justify-start gap-3",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      isLoading = false,
      className = "",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const fullWidth = className.includes("w-full");

    return (
      <motion.div
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={fullWidth ? "flex w-full" : "inline-flex"}
      >
        <button
          ref={ref}
          className={`
            inline-flex items-center justify-center gap-2
            px-6 py-3 rounded-xl text-sm w-full cursor-pointer
            transition-colors duration-150
            disabled:opacity-50 disabled:cursor-not-allowed
            ${variants[variant]}
            ${className}
          `}
          disabled={disabled || isLoading}
          {...props}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
              {children}
            </span>
          ) : (
            children
          )}
        </button>
      </motion.div>
    );
  }
);

Button.displayName = "Button";
