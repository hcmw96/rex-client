"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { Button } from "@/components/ui/Button";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function StepAccess() {
  const { data, updateData } = useOnboarding();

  const toggleSearch = () => {
    updateData({ googleSearchConnected: !data.googleSearchConnected });
  };

  const toggleBusiness = () => {
    updateData({
      googleBusinessConnected: !data.googleBusinessConnected,
    });
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight mb-3">
          Connect access
        </h1>
        <p className="text-lg text-secondary leading-relaxed">
          Link your Google accounts so we can manage performance on your
          behalf. Placeholder flows — connect when ready.
        </p>
      </header>
      <div className="space-y-4 max-w-lg">
        <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
          <Button
            type="button"
            variant="oauth"
            onClick={toggleSearch}
            className={
              data.googleSearchConnected
                ? "ring-2 ring-accent-green/50 border-accent-green/30"
                : ""
            }
          >
            <GoogleIcon />
            <span className="flex-1 text-left">
              Google Search Console
              {data.googleSearchConnected && (
                <span className="block text-xs text-accent-green mt-0.5">
                  Connected (placeholder)
                </span>
              )}
            </span>
            {data.googleSearchConnected ? (
              <span className="text-accent-green text-lg">✓</span>
            ) : (
              <span className="text-secondary text-sm">Connect</span>
            )}
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
          <Button
            type="button"
            variant="oauth"
            onClick={toggleBusiness}
            className={
              data.googleBusinessConnected
                ? "ring-2 ring-accent-green/50 border-accent-green/30"
                : ""
            }
          >
            <GoogleIcon />
            <span className="flex-1 text-left">
              Google Business Profile
              {data.googleBusinessConnected && (
                <span className="block text-xs text-accent-green mt-0.5">
                  Connected (placeholder)
                </span>
              )}
            </span>
            {data.googleBusinessConnected ? (
              <span className="text-accent-green text-lg">✓</span>
            ) : (
              <span className="text-secondary text-sm">Connect</span>
            )}
          </Button>
        </motion.div>
        <p className="text-sm text-secondary/80 pt-4">
          You can skip this step and connect later from your dashboard.
        </p>
      </div>
    </div>
  );
}
