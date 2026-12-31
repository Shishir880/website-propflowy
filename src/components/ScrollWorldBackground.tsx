"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollWorldBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video) return;

    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let unlocked = false;

    const updateScrollTarget = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      targetProgress =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const unlockVideo = async () => {
      if (unlocked) return;
      unlocked = true;
      try {
        await video.play();
        video.pause();
      } catch {
        // Fallback when autoplay unlock isn't needed
      }
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.min(0.05, video.duration * 0.01);
      }
      setIsReady(true);
    };

    const handleLoadedMetadata = () => {
      void unlockVideo();
      setIsReady(true);
    };

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.14;
      currentPointerX += (targetPointerX - currentPointerX) * 0.08;
      currentPointerY += (targetPointerY - currentPointerY) * 0.08;

      if (
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        !video.seeking
      ) {
        const maxTime = Math.max(0, video.duration - 0.04);
        const targetTime = Math.min(
          maxTime,
          Math.max(0, currentProgress * maxTime)
        );
        if (Math.abs(video.currentTime - targetTime) > 0.02) {
          video.currentTime = targetTime;
        }
      }

      if (container) {
        const tx = -currentPointerX * 10;
        const ty = -currentPointerY * 8;
        const scale = 1.06 + currentProgress * 0.05;
        container.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    updateScrollTarget();
    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("canplay", handleLoadedMetadata);
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("canplay", handleLoadedMetadata);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-black"
    >
      <div
        ref={containerRef}
        className="absolute inset-0 will-change-transform transition-opacity duration-700"
        style={{
          opacity: isReady ? 1 : 0,
          transform: "scale(1.06)",
        }}
      >
        <video
          ref={videoRef}
          src="/bg-3d.mp4"
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover grayscale contrast-105 brightness-110"
        />
      </div>

      {/* Subtle left-side text-readability scrim so architecture & LiDAR stay clearly visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
    </div>
  );
}
