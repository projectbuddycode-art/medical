"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video?.pause();
        return;
      }

      void video?.play().catch(() => {});
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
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
