"use client";

import dynamic from "next/dynamic";

const RealEstate3DScene = dynamic(() => import("./RealEstate3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] sm:h-[480px] lg:h-[520px] border border-white/15 bg-black flex flex-col items-center justify-center gap-3">
      <div className="h-8 w-8 border-2 border-white/25 border-t-white animate-spin rounded-full" />
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
        Initializing 3D Architectural Telemetry...
      </span>
    </div>
  ),
});

export default function RealEstate3DCanvas() {
  return <RealEstate3DScene />;
}
