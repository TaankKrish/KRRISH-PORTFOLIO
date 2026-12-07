"use client";

import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  MOBILE_SEQUENCE_MEDIA_QUERY,
  mapProgressToFrameIndex,
} from "@/lib/sequence";
import type {
  ScrollAnimationProps,
  ScrollAnimationState,
  ScrollAnimationStatus,
  SequenceVariant,
} from "@/types/animation";

const MAX_CONCURRENT_LOADS = 4;
const KEYFRAME_STRIDE = 6;
const MAX_DEVICE_PIXEL_RATIO = 2;

function buildProgressiveQueue(total: number, priorityIndex: number): number[] {
  if (total <= 0) return [];
  const seen = new Set<number>();
  const queue: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      queue.push(idx);
    }
  };

  push(priorityIndex);
  push(0);
  for (let i = KEYFRAME_STRIDE; i < total; i += KEYFRAME_STRIDE) {
    push(i);
  }
  push(total - 1);
  for (let i = 1; i < total; i += 1) {
    push(i);
  }
  return queue;
}

function findNearestLoadedFrame(
  targetIndex: number,
  loadedMap: Map<number, HTMLImageElement>,
  total: number
): HTMLImageElement | null {
  const exact = loadedMap.get(targetIndex);
  if (exact) return exact;

  for (let offset = 1; offset < total; offset += 1) {
    const prev = targetIndex - offset;
    if (prev >= 0) {
      const prevImg = loadedMap.get(prev);
      if (prevImg) return prevImg;
    }
    const next = targetIndex + offset;
    if (next < total) {
      const nextImg = loadedMap.get(next);
      if (nextImg) return nextImg;
    }
  }
  return null;
}

export function ScrollAnimation({
  desktopSequence,
  mobileSequence,
  mobileMediaQuery = MOBILE_SEQUENCE_MEDIA_QUERY,
  posterAlt = "Portrait of Krish",
  scrollTargetRef,
  preloadStrategy = "progressive",
  reverseSupported = true,
  className = "",
  onStateChange,
  onFrameChange,
  onError,
}: ScrollAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const failedFramesRef = useRef<Set<number>>(new Set());
  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const lastProgressRef = useRef(0);
  const lastEmittedProgressRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);
  const statusRef = useRef<ScrollAnimationStatus>("idle");

  const [activeVariant, setActiveVariant] = useState<SequenceVariant | null>(
    null
  );
  const [canvasReady, setCanvasReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const onStateChangeRef = useRef(onStateChange);
  const onFrameChangeRef = useRef(onFrameChange);
  const onErrorRef = useRef(onError);
  onStateChangeRef.current = onStateChange;
  onFrameChangeRef.current = onFrameChange;
  onErrorRef.current = onError;

  const activeSequence =
    activeVariant === "mobile" ? mobileSequence : desktopSequence;

  const emitState = useCallback(
    (
      nextStatus: ScrollAnimationStatus,
      variant: SequenceVariant,
      loadedCount: number,
      totalCount: number,
      currentFrameIndex: number,
      progress: number,
      error: Error | null = null
    ) => {
      statusRef.current = nextStatus;
      const payload: ScrollAnimationState = {
        status: nextStatus,
        variant,
        loadedCount,
        totalCount,
        currentFrameIndex,
        progress,
        error,
      };
      onStateChangeRef.current?.(payload);
    },
    []
  );

  const drawActiveFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const canvasW = canvas.width;
    const canvasH = canvas.height;
    if (canvasW === 0 || canvasH === 0) return;

    const framesLength = activeSequence.frames.length;
    const img = findNearestLoadedFrame(
      targetFrameRef.current,
      loadedImagesRef.current,
      framesLength
    );
    if (!img) return;

    const imgW = img.naturalWidth || activeSequence.config.width;
    const imgH = img.naturalHeight || activeSequence.config.height;
    const imgRatio = imgW / imgH;
    const boxRatio = canvasW / canvasH;

    let drawW: number;
    let drawH: number;
    if (boxRatio > imgRatio) {
      drawW = canvasW;
      drawH = canvasW / imgRatio;
    } else {
      drawH = canvasH;
      drawW = canvasH * imgRatio;
    }

    const offsetX = (canvasW - drawW) * activeSequence.focalPoint.x;
    const offsetY = (canvasH - drawH) * activeSequence.focalPoint.y;

    ctx.fillStyle = "#0a0a0d";
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    lastDrawnFrameRef.current = targetFrameRef.current;
    setCanvasReady(true);
  }, [activeSequence]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);

    const sequenceQuery = window.matchMedia(mobileMediaQuery);
    const updateVariant = () => {
      const nextVariant: SequenceVariant = sequenceQuery.matches
        ? "mobile"
        : "desktop";
      setActiveVariant((prev) => (prev === nextVariant ? prev : nextVariant));
    };
    updateVariant();
    sequenceQuery.addEventListener("change", updateVariant);

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      sequenceQuery.removeEventListener("change", updateVariant);
    };
  }, [mobileMediaQuery]);

  useEffect(() => {
    if (!activeVariant) return;

    const frames = activeSequence.frames;
    const totalFrames = frames.length;

    if (prefersReducedMotion || totalFrames === 0) {
      targetFrameRef.current = 0;
      lastProgressRef.current = 0;
      lastEmittedProgressRef.current = 0;
      setCanvasReady(false);
      emitState(
        "ready",
        activeVariant,
        totalFrames > 0 ? 1 : 0,
        totalFrames,
        0,
        0,
        null
      );
      onFrameChangeRef.current?.(0, 0, totalFrames, activeVariant);
      return;
    }

    let cancelled = false;
    const loadedMap = loadedImagesRef.current;
    const failedSet = failedFramesRef.current;
    loadedMap.clear();
    failedSet.clear();
    lastDrawnFrameRef.current = -1;
    setCanvasReady(false);

    const mappedIndex = mapProgressToFrameIndex(
      lastProgressRef.current,
      totalFrames
    );
    targetFrameRef.current = mappedIndex;
    onFrameChangeRef.current?.(
      mappedIndex,
      lastProgressRef.current,
      totalFrames,
      activeVariant
    );

    emitState(
      "loading",
      activeVariant,
      0,
      totalFrames,
      targetFrameRef.current,
      lastProgressRef.current,
      null
    );

    const queue =
      preloadStrategy === "eager"
        ? frames.map((_, i) => i)
        : buildProgressiveQueue(totalFrames, targetFrameRef.current);

    let queueCursor = 0;
    let activeWorkers = 0;
    let milestoneCounter = 0;

    const handleFrameSettled = () => {
      if (cancelled) return;
      const loadedCount = loadedMap.size;
      const failedCount = failedSet.size;

      if (loadedCount === 1 || loadedCount - milestoneCounter >= 15) {
        milestoneCounter = loadedCount;
        emitState(
          loadedCount === totalFrames ? "ready" : "loading",
          activeVariant,
          loadedCount,
          totalFrames,
          targetFrameRef.current,
          lastProgressRef.current,
          null
        );
      }

      if (loadedCount + failedCount === totalFrames) {
        if (loadedCount === 0) {
          const err = new Error(
            `Unable to load ${activeVariant} sequence frames.`
          );
          emitState("error", activeVariant, 0, totalFrames, 0, 0, err);
          onErrorRef.current?.(err);
        } else {
          emitState(
            "ready",
            activeVariant,
            loadedCount,
            totalFrames,
            targetFrameRef.current,
            lastProgressRef.current,
            null
          );
        }
      }
    };

    const pumpQueue = () => {
      while (activeWorkers < MAX_CONCURRENT_LOADS && queueCursor < queue.length) {
        const frameIndex = queue[queueCursor];
        queueCursor += 1;
        activeWorkers += 1;

        const img = new window.Image();
        img.decoding = "async";

        img.onload = () => {
          activeWorkers -= 1;
          if (cancelled) return;
          loadedMap.set(frameIndex, img);
          if (
            frameIndex === 0 ||
            frameIndex === targetFrameRef.current ||
            lastDrawnFrameRef.current === -1
          ) {
            drawActiveFrame();
          }
          handleFrameSettled();
          pumpQueue();
        };

        img.onerror = () => {
          activeWorkers -= 1;
          if (cancelled) return;
          failedSet.add(frameIndex);
          handleFrameSettled();
          pumpQueue();
        };

        img.src = frames[frameIndex];
      }
    };

    pumpQueue();

    return () => {
      cancelled = true;
      loadedMap.clear();
      failedSet.clear();
    };
  }, [
    activeSequence,
    activeVariant,
    drawActiveFrame,
    emitState,
    prefersReducedMotion,
    preloadStrategy,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || prefersReducedMotion) return;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        drawActiveFrame();
      }
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [drawActiveFrame, prefersReducedMotion]);

  useEffect(() => {
    if (!activeVariant) return;
    const totalFrames = activeSequence.frames.length;
    if (prefersReducedMotion || totalFrames <= 1) return;

    const computeAndSchedule = () => {
      const target = scrollTargetRef?.current ?? containerRef.current;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const scrollableDistance = target.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const rawProgress = -rect.top / scrollableDistance;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      const effectiveProgress = reverseSupported
        ? clampedProgress
        : Math.max(lastProgressRef.current, clampedProgress);

      const nextIndex = mapProgressToFrameIndex(effectiveProgress, totalFrames);

      lastProgressRef.current = effectiveProgress;

      const frameChanged =
        nextIndex !== targetFrameRef.current ||
        lastDrawnFrameRef.current !== nextIndex;
      const progressChanged =
        Math.abs(effectiveProgress - lastEmittedProgressRef.current) >= 0.005 ||
        (effectiveProgress === 0 && lastEmittedProgressRef.current !== 0) ||
        (effectiveProgress === 1 && lastEmittedProgressRef.current !== 1);

      if (frameChanged || progressChanged) {
        targetFrameRef.current = nextIndex;
        lastEmittedProgressRef.current = effectiveProgress;
        onFrameChangeRef.current?.(
          nextIndex,
          effectiveProgress,
          totalFrames,
          activeVariant
        );
      }

      if (frameChanged) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
        }
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          drawActiveFrame();
        });
      }
    };

    computeAndSchedule();
    window.addEventListener("scroll", computeAndSchedule, { passive: true });
    window.addEventListener("resize", computeAndSchedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", computeAndSchedule);
      window.removeEventListener("resize", computeAndSchedule);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [
    activeSequence.frames.length,
    activeVariant,
    drawActiveFrame,
    prefersReducedMotion,
    reverseSupported,
    scrollTargetRef,
  ]);

  const { props: desktopPosterProps } = getImageProps({
    src: desktopSequence.posterSrc,
    alt: posterAlt,
    width: desktopSequence.config.width,
    height: desktopSequence.config.height,
    unoptimized: true,
  });

  const { props: mobilePosterProps } = getImageProps({
    src: mobileSequence.posterSrc,
    alt: posterAlt,
    width: mobileSequence.config.width,
    height: mobileSequence.config.height,
    unoptimized: true,
  });

  return (
    <div
      ref={containerRef}
      data-animation-boundary="scroll-sequence"
      data-animation-status={statusRef.current}
      data-sequence-variant={activeVariant ?? "desktop"}
      data-frame-count={activeSequence.frames.length}
      data-frame-dimensions={`${activeSequence.config.width}x${activeSequence.config.height}`}
      data-preload-strategy={preloadStrategy}
      data-reverse-supported={String(reverseSupported)}
      className={`relative h-full w-full overflow-hidden bg-[#0a0a0d] ${className}`}
    >
      <picture>
        <source media={mobileMediaQuery} srcSet={mobilePosterProps.src} />
        <img
          {...desktopPosterProps}
          alt={posterAlt}
          className={`h-full w-full object-cover object-[50%_22%] grayscale-[15%] contrast-[1.04] transition-opacity duration-300 lg:object-[68%_18%] ${
            canvasReady && !prefersReducedMotion ? "opacity-0" : "opacity-80"
          }`}
        />
      </picture>

      {!prefersReducedMotion ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full grayscale-[15%] contrast-[1.04] transition-opacity duration-300 ${
            canvasReady ? "opacity-80" : "opacity-0"
          }`}
        />
      ) : null}

      {/* Editorial vignette & scrims tuned for both portrait (mobile/tablet) and landscape (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/55 lg:bg-gradient-to-r lg:from-[#070709] lg:via-[#070709]/70 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_20%,#070709_90%)] lg:bg-[radial-gradient(circle_at_70%_35%,transparent_15%,#070709_88%)]"
      />
    </div>
  );
}
