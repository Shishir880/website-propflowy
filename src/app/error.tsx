"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] bg-black text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-lg w-full border border-white/15 border-t-2 border-t-white bg-black/90 p-8 md:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center border border-white/25 bg-white/10 text-white mb-6">
          <AlertTriangle className="w-5 h-5" />
        </div>

        <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500 mb-2">
          SYSTEM EXCEPTION
        </div>

        <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white mb-3">
          RUNTIME INTERRUPTED
        </h2>

        <p className="text-sm text-zinc-400 leading-relaxed mb-8">
          An unexpected view exception occurred. Reset the module or return to the primary console.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="spacex-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.2em]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> RETRY VIEW
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-white/25 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 hover:border-white hover:text-white transition-colors"
          >
            HOME
          </Link>
        </div>
      </div>
    </div>
  );
}
