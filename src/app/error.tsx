"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[App Error Boundary]", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-kumi-bg px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-black/10 shadow-kumi-card text-center space-y-5">
        <div className="text-6xl">🐧</div>
        <h1 className="text-2xl font-black text-kumi-text">
          Oops! Something went wrong
        </h1>
        <p className="text-sm font-semibold text-kumi-muted">
          An unexpected error occurred. Please try again or return to the home
          page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={reset}
            className="px-6 py-3 rounded-2xl bg-kumi-blue text-white font-black shadow-kumi-sm hover:opacity-95 transition-opacity"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 rounded-2xl border-2 border-black/10 text-kumi-text font-black hover:bg-black/5 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
