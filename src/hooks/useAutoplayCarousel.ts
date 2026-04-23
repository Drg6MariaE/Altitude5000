import { useCallback, useEffect, useState } from "react";

// Autoplay index + goTo; skips timer if reduced motion.
export function useAutoplayCarousel(length: number, intervalMs: number) {
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (i: number) => {
      if (length <= 0) return;
      setIndex(((i % length) + length) % length);
    },
    [length],
  );

  useEffect(() => {
    if (length <= 1) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const id = window.setInterval(() => {
      setIndex((j) => (j + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [length, intervalMs]);

  return [index, goTo] as const;
}
