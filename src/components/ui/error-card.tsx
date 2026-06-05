"use client";

interface ErrorCardProps {
  message?: string;
  retry?: () => void;
}

export function ErrorCard({ message, retry }: ErrorCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-10 max-w-md mx-auto">
      <div className="flex flex-col items-center text-center">
        <span
          className="h-2.5 w-2.5 rounded-full bg-red mb-6"
          aria-hidden
        />
        <h2 className="text-base font-medium text-primary mb-2">
          Something went wrong
        </h2>
        {message && (
          <p className="text-sm text-secondary mb-6 leading-relaxed">
            {message}
          </p>
        )}
        {retry && (
          <button
            type="button"
            onClick={retry}
            className="cursor-pointer border border-border text-secondary hover:text-primary hover:border-border-active px-4 py-2 rounded-lg transition-colors duration-150 text-sm"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
