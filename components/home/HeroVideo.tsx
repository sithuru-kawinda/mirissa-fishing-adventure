"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Silent looping background video. The poster shows until it plays, and for visitors who prefer reduced motion.
 * The file is only requested once the page has finished loading (so it never competes with the poster/LCP image),
 * and is skipped entirely when the visitor has Data Saver on.
 */
export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const onLoad = () => setReady(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(onLoad, 0);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !ready) return;
    // React does not reliably render the `muted` attribute on the server, and browsers only autoplay muted video.
    video.muted = true;
    video.play().catch(() => {});
  }, [ready]);

  return (
    <video
      ref={ref}
      src={ready ? src : undefined}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
    />
  );
}
