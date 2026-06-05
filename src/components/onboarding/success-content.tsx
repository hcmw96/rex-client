"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface SuccessContentProps {
  status: "success" | "pending" | "error";
  businessName: string | null;
}

function AnimatedCheck() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-accent-green/10"
    >
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
        <motion.path
          d="M10 20 L17 27 L30 13"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
    </motion.div>
  );
}

export function SuccessContent({ status, businessName }: SuccessContentProps) {
  if (status === "pending") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-semibold text-primary mb-3">
          Complete your subscription
        </h1>
        <p className="text-secondary text-sm max-w-md mb-8 leading-relaxed">
          Your onboarding is saved. Finish checkout to activate your dashboard.
        </p>
        <Link
          href="/onboarding?step=8"
          className="inline-flex bg-accent-gold text-background font-medium px-6 py-3 rounded-xl hover:bg-accent-gold/90 transition-colors cursor-pointer"
        >
          Continue to checkout
        </Link>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <span className="h-2.5 w-2.5 rounded-full bg-red mb-6" aria-hidden />
        <h1 className="text-2xl font-semibold text-primary mb-3">
          We couldn&apos;t verify payment
        </h1>
        <p className="text-secondary text-sm max-w-md mb-8 leading-relaxed">
          If you were charged, contact us and we&apos;ll get you set up right
          away.
        </p>
        <a
          href="mailto:support@recommendable.ai"
          className="text-accent-green hover:underline text-sm mb-4"
        >
          Contact us
        </a>
        <Link
          href="/onboarding?step=8"
          className="inline-flex border border-border text-secondary hover:text-primary px-6 py-3 rounded-xl transition-colors cursor-pointer text-sm"
        >
          Try again
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <AnimatedCheck />
      <h1 className="text-3xl font-semibold text-primary mb-3">
        You&apos;re in.
      </h1>
      <p className="text-secondary text-base max-w-md mb-2 leading-relaxed">
        Your SEO command centre is ready.
      </p>
      {businessName && (
        <p className="text-secondary text-sm mb-10">
          REX is already working on{" "}
          <span className="text-primary font-medium">{businessName}</span>.
        </p>
      )}
      <Link
        href="/dashboard"
        className="inline-flex bg-accent-gold text-background font-medium px-8 py-3.5 rounded-xl hover:bg-accent-gold/90 transition-colors cursor-pointer"
      >
        Go to dashboard →
      </Link>
    </div>
  );
}
