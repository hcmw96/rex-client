import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium tracking-widest uppercase text-secondary mb-4">
        404
      </p>
      <h1 className="text-2xl font-semibold text-primary mb-3">
        Page not found
      </h1>
      <p className="text-sm text-secondary mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center bg-accent-green text-background font-medium px-6 py-3 rounded-xl hover:bg-accent-green/90 transition-colors duration-150 text-sm cursor-pointer"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
