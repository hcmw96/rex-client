"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, className = "", id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-secondary"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3.5 rounded-xl min-h-[120px] resize-y
            bg-surface border border-border
            text-primary text-base leading-relaxed min-h-[16px]
            transition-all duration-200
            placeholder:text-secondary/50
            ${className}
          `}
          {...props}
        />
        {hint && <p className="text-xs text-secondary/80">{hint}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
