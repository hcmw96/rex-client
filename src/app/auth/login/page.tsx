"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/onboarding";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    const supabase = createClient();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    setStatus("sent");
    setMessage("Check your inbox for a secure sign-in link.");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <Link
            href="/"
            className="inline-block text-2xl font-semibold tracking-tight text-primary mb-2"
          >
            Rex
          </Link>
          <p className="text-secondary">Client portal</p>
        </div>

        <div className="rounded-2xl bg-surface border border-border p-8 sm:p-10">
          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-accent-green/10 text-accent-green flex items-center justify-center text-xl mx-auto">
                ✉
              </div>
              <h1 className="text-xl font-semibold text-primary">
                Link sent
              </h1>
              <p className="text-secondary text-sm leading-relaxed">
                {message}
              </p>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStatus("idle")}
              >
                Use a different email
              </Button>
            </motion.div>
          ) : (
            <>
              <h1 className="text-2xl font-semibold text-primary mb-2">
                Sign in
              </h1>
              <p className="text-secondary text-sm mb-8 leading-relaxed">
                We&apos;ll email you a magic link — no password required.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  autoFocus
                />
                {status === "error" && message && (
                  <p className="text-sm text-red-400">{message}</p>
                )}
                <Button
                  type="submit"
                  className="w-full"
                  isLoading={status === "loading"}
                  disabled={!email.trim()}
                >
                  Send magic link
                </Button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-secondary">
          Loading…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
