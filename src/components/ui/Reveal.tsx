"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight IntersectionObserver reveal wrapper.
 * Remains visible on SSR and when `prefers-reduced-motion: reduce` is enabled;
 * only animates elements that begin below the fold on mount.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hiddenUntilIntersect, setHiddenUntilIntersect] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setHiddenUntilIntersect(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHiddenUntilIntersect(false);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        hiddenUntilIntersect
          ? "translate-y-3 opacity-0"
          : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
