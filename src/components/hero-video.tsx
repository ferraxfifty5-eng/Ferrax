"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      void video.play().then(
        () => setPlaybackError(false),
        () => setPlaybackError(true),
      );
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <>
      <video
        aria-label="Animated preview of FERRAX image and video annotation operations"
        className="hero-video"
        loop
        muted
        playsInline
        preload="metadata"
        ref={videoRef}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      {playbackError && (
        <span className="hero-video-error" role="status">
          Video preview could not start.
        </span>
      )}
    </>
  );
}
