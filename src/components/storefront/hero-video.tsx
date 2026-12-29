"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loopStart = 2;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      void video.play().catch(() => {});
    };
    const startFromLoopPoint = () => {
      video.currentTime = Math.min(loopStart, Math.max(0, video.duration - 0.1));
      syncPlayback();
    };

    video.addEventListener("loadedmetadata", startFromLoopPoint);
    video.addEventListener("ended", startFromLoopPoint);
    motionPreference.addEventListener("change", syncPlayback);
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      startFromLoopPoint();
    }

    return () => {
      video.removeEventListener("loadedmetadata", startFromLoopPoint);
      video.removeEventListener("ended", startFromLoopPoint);
      motionPreference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="metadata"
      poster="/images/hero-courier-mobile.jpg"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 h-full w-full origin-center object-cover object-[70%_center] sm:origin-top-right sm:scale-[1.1] sm:object-center lg:scale-[1.4]"
    >
      <source src="/videos/medicart-hero.mp4" type="video/mp4" />
    </video>
  );
}
