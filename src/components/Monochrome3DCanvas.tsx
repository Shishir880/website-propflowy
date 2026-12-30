"use client";

import dynamic from "next/dynamic";

const Monochrome3DScene = dynamic(() => import("./Monochrome3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] sm:h-[460px] lg:h-[500px] border border-white/15 bg-black flex flex-col items-center justify-center gap-3">
      <div className="h-7 w-7 border-2 border-white/25 border-t-white rounded-full animate-spin" />
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
        Loading 3D Real Estate System...
      </span>
    </div>
  ),
});

export default function Monochrome3DCanvas() {
  return <Monochrome3DScene />;
}
