"use client";

import { useEffect, useRef, useState } from "react";

// 0% when `articleRef`'s top reaches the viewport top, 100% when its bottom
// reaches the viewport bottom. Passive scroll listener, rAF-throttled.
export function useReadingProgress(articleRef) {
  const [progress, setProgress] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    function compute() {
      const el = articleRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;

      if (total <= 0) {
        setProgress(rect.top <= 0 ? 100 : 0);
        return;
      }

      const scrolled = -rect.top;
      setProgress(Math.min(100, Math.max(0, (scrolled / total) * 100)));
    }

    function onScroll() {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        compute();
      });
    }

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [articleRef]);

  return progress;
}
