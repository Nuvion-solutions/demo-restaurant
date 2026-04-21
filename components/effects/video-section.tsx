"use client";

import { useEffect, useRef, useState } from "react";

interface VideoSectionProps {
  videoSrc: string;
  overlayColor: string;
  fallbackColor: string;
  className?: string;
  children: React.ReactNode;
  minHeight?: string;
}

export default function VideoSection({
  videoSrc,
  overlayColor,
  fallbackColor,
  className = "",
  children,
  minHeight = "min-h-screen",
}: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.paused && !videoFailed) {
            video.play().catch(() => setVideoFailed(true));
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sectionRef.current!);

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [videoFailed]);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden ${minHeight} ${className}`}
    >
      {!videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
          src={videoSrc}
          onError={() => setVideoFailed(true)}
        />
      )}
      <div
        className={`absolute inset-0 ${videoFailed ? fallbackColor : overlayColor}`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </section>
  );
}
