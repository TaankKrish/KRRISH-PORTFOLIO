"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ScrollAnimation } from "@/components/animation/ScrollAnimation";
import { SITE_IDENTITY } from "@/data/portfolio";
import {
  DESKTOP_SEQUENCE,
  MOBILE_SEQUENCE,
  SEQUENCE_CONFIG,
} from "@/lib/sequence";
import type { ScrollAnimationState, ScrollAnimationStatus } from "@/types/animation";

const HEADLINE_WORDS = SITE_IDENTITY.headline.split(" ");

function getStageFactor(
  progress: number,
  start: number,
  end: number,
  reducedMotion: boolean
): number {
  if (reducedMotion) return 1;
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

function getRevealStyle(factor: number, offsetPx = 12, maxBlurPx = 3) {
  const inverse = 1 - factor;
  return {
    opacity: factor,
    transform: `translate3d(0, ${(inverse * offsetPx).toFixed(2)}px, 0)`,
    filter: inverse > 0.02 ? `blur(${(inverse * maxBlurPx).toFixed(2)}px)` : "none",
  };
}

export function HeroSection() {
  const heroStageRef = useRef<HTMLElement>(null);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [totalFrames, setTotalFrames] = useState(SEQUENCE_CONFIG.frameCount);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sequenceStatus, setSequenceStatus] =
    useState<ScrollAnimationStatus>("idle");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  const handleFrameChange = useCallback(
    (frameIndex: number, progress: number, frameCount: number) => {
      setActiveFrameIndex((prev) => (prev === frameIndex ? prev : frameIndex));
      setTotalFrames((prev) => (prev === frameCount ? prev : frameCount));
      const quantized = Math.round(progress * 200) / 200;
      setScrollProgress((prev) => (prev === quantized ? prev : quantized));
    },
    []
  );

  const handleStateChange = useCallback((state: ScrollAnimationState) => {
    setSequenceStatus((prev) => (prev === state.status ? prev : state.status));
    setTotalFrames((prev) =>
      prev === state.totalCount ? prev : state.totalCount
    );
  }, []);

  const stage2Factor = getStageFactor(
    scrollProgress,
    0.06,
    0.22,
    prefersReducedMotion
  );
  const stage4Factor = getStageFactor(
    scrollProgress,
    0.5,
    0.72,
    prefersReducedMotion
  );
  const ctasFactor = getStageFactor(
    scrollProgress,
    0.68,
    0.85,
    prefersReducedMotion
  );
  const scrollIndicatorFactor = getStageFactor(
    scrollProgress,
    0.8,
    0.95,
    prefersReducedMotion
  );
  const initialCueOpacity = prefersReducedMotion
    ? 0
    : Math.max(0, 1 - getStageFactor(scrollProgress, 0.04, 0.16, false));

  const formattedCurrent = String(activeFrameIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalFrames).padStart(2, "0");

  const statusLabel =
    sequenceStatus === "error"
      ? "Static Mode"
      : sequenceStatus === "loading"
        ? "Loading"
        : "Sequence";

  return (
    <section
      ref={heroStageRef}
      id="hero"
      data-scroll-stage="hero-sequence"
      data-scroll-progress={scrollProgress.toFixed(3)}
      aria-label="Introduction"
      className="relative h-[225svh] min-h-[100svh] w-full border-b border-white/[0.08] bg-[#070709] sm:h-[250svh] motion-reduce:h-auto motion-reduce:min-h-[100svh]"
    >
      <div className="sticky top-0 min-h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <ScrollAnimation
            desktopSequence={DESKTOP_SEQUENCE}
            mobileSequence={MOBILE_SEQUENCE}
            posterAlt="Portrait of Krish"
            scrollTargetRef={heroStageRef}
            preloadStrategy="progressive"
            reverseSupported={true}
            onFrameChange={handleFrameChange}
            onStateChange={handleStateChange}
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[90rem] flex-col justify-between px-6 pt-20 pb-6 sm:px-10 sm:pt-28 sm:pb-10 lg:px-16 lg:pt-32 lg:pb-12 xl:px-20">
          <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
            <span className="font-mono-label tracking-[0.2em] text-zinc-400 uppercase">
              Portfolio
            </span>
            <span className="font-mono-label tracking-[0.16em] text-zinc-400 uppercase">
              {SITE_IDENTITY.educationShort}
            </span>
          </div>

          {/* Wider editorial text column balanced against the right-framed portrait */}
          <div className="my-auto w-full max-w-3xl py-6 sm:py-10 lg:w-[62%] xl:max-w-4xl">
            {/* Stage 1: Identity */}
            <h1 className="font-display text-4xl font-semibold tracking-[0.12em] text-zinc-50 uppercase sm:text-6xl lg:text-[4.5rem]">
              {SITE_IDENTITY.name}
            </h1>

            {/* Stage 2: Professional Identity */}
            <p
              data-reveal-stage="2"
              style={getRevealStyle(stage2Factor, 10, 3)}
              className="font-mono-label mt-3 text-xs tracking-[0.22em] text-zinc-300 uppercase will-change-[opacity,transform] sm:mt-4 sm:text-sm"
            >
              Android Developer &middot; AI Enthusiast
            </p>

            {/* Stage 3: Main Headline (word-by-word entrance) */}
            <p
              data-reveal-stage="3"
              className="font-display mt-6 text-3xl leading-[1.08] font-medium tracking-tight text-zinc-50 sm:mt-8 sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem]"
            >
              {HEADLINE_WORDS.map((word, index) => {
                const start = 0.18 + index * 0.055;
                const end = start + 0.16;
                const wordFactor = getStageFactor(
                  scrollProgress,
                  start,
                  end,
                  prefersReducedMotion
                );
                return (
                  <span
                    key={`${word}-${index}`}
                    style={getRevealStyle(wordFactor, 14, 4)}
                    className="mr-[0.26em] inline-block will-change-[opacity,transform] last:mr-0"
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            {/* Stage 4: Supporting Introduction */}
            <p
              data-reveal-stage="4"
              style={getRevealStyle(stage4Factor, 12, 3)}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 will-change-[opacity,transform] sm:mt-6 sm:text-base lg:text-lg"
            >
              Computer Science &amp; Technology student at MAIT focused on
              Android development, software engineering, and emerging
              intelligent systems.
            </p>

            {/* Stage 5a: Action CTAs */}
            <div
              data-reveal-stage="5"
              aria-hidden={ctasFactor < 0.05}
              style={getRevealStyle(ctasFactor, 12, 2)}
              className={`mt-8 flex flex-wrap items-center gap-4 will-change-[opacity,transform] sm:mt-10 sm:gap-6 ${
                ctasFactor < 0.05 ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              <a
                href="#projects"
                tabIndex={ctasFactor < 0.05 ? -1 : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-300 sm:px-6 sm:py-3"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                tabIndex={ctasFactor < 0.05 ? -1 : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-[#070709]/45 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.35] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-300 sm:px-6 sm:py-3"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5 sm:pt-6">
            <div className="relative flex items-center">
              {initialCueOpacity > 0.02 ? (
                <span
                  aria-hidden="true"
                  style={{ opacity: initialCueOpacity }}
                  className="font-mono-label pointer-events-none inline-flex items-center gap-2.5 text-xs tracking-[0.18em] text-zinc-400 uppercase"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.12]">
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Scroll to discover</span>
                </span>
              ) : null}

              {/* Stage 5b: Scroll Indicator revealed last */}
              <a
                href="#about"
                data-reveal-stage="5-indicator"
                aria-hidden={scrollIndicatorFactor < 0.05}
                tabIndex={scrollIndicatorFactor < 0.05 ? -1 : undefined}
                style={getRevealStyle(scrollIndicatorFactor, 8, 2)}
                className={`group inline-flex items-center gap-3 text-xs tracking-[0.18em] text-zinc-300 uppercase transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-300 ${
                  initialCueOpacity > 0.02 ? "absolute left-0" : ""
                } ${
                  scrollIndicatorFactor < 0.05
                    ? "pointer-events-none"
                    : "pointer-events-auto"
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.16] transition-colors group-hover:border-white/[0.35]">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-mono-label whitespace-nowrap">
                  Scroll to explore
                </span>
              </a>
            </div>

            <div
              aria-live="off"
              className="font-mono-label flex shrink-0 items-center gap-2 text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
            >
              <span className="hidden text-zinc-400 sm:inline">{statusLabel}</span>
              <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">
                /
              </span>
              <span className="tabular-nums text-zinc-300">
                {formattedCurrent} / {formattedTotal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
