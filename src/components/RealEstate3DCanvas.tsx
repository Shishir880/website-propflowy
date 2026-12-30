"use client";

import dynamic from "next/dynamic";

const RealEstate3DScene = dynamic(() => import("./RealEstate3DScene"), {
  ssr: false,
  loading: () => (
    <div className="surface-elevated w-full h-[400px] sm:h-[460px] lg:h-[500px] rounded-2xl bg-gradient-to-b from-[#F2FBF6] via-white to-[#ECFDF5]/60 flex flex-col items-center justify-center gap-3">
      <div className="h-8 w-8 rounded-lg border-2 border-emerald-600/30 border-t-emerald-600 animate-spin" />
      <span className="text-xs font-medium text-slate-500">
        Loading 3D Real Estate Twin...
      </span>
    </div>
  ),
});

export default function RealEstate3DCanvas() {
  return <RealEstate3DScene />;
}
