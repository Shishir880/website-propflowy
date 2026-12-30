"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("PropFlowy Error Boundary:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="glass-panel-strong rounded-3xl p-8 sm:p-10 max-w-md flex flex-col items-center">
        <div className="h-16 w-16 rounded-2xl bg-white/10 border border-white/25 flex items-center justify-center mb-6">
          <ShieldAlert className="h-7 w-7 text-white" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white mb-3">
          Something went wrong.
        </h2>

        <p className="text-neutral-300 mb-8 leading-relaxed text-sm sm:text-base">
          An unexpected rendering error occurred. You can retry loading this
          view safely below.
        </p>

        <Button
          onClick={() => reset()}
          className="h-10 px-6 bg-white hover:bg-neutral-200 text-black font-semibold rounded-lg"
        >
          Try Again
        </Button>
      </div>
    </div>
  );
}
