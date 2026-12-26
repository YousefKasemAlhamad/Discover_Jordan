"use client";

import { useEffect, useRef, useState } from "react";

interface YouTubeEmbedProps {
  youtubeId: string;
  title: string;
}

/**
 * Mounts the official YouTube iframe only when the user scrolls near the video section,
 * keeping initial page navigation instant while preserving YouTube's native player UI.
 */
export default function YouTubeEmbed({ youtubeId, title }: YouTubeEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface"
    >
      {shouldLoad ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={`${title} video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-full w-full animate-pulse bg-surface"
        />
      )}
    </div>
  );
}
