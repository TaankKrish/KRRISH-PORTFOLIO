import type { RefObject } from "react";

export type ScrollAnimationStatus = "idle" | "loading" | "ready" | "error";

export type ScrollAnimationPreloadStrategy =
  | "eager"
  | "progressive"
  | "visible-first";

export type SequenceVariant = "desktop" | "mobile";

export interface ScrollAnimationState {
  status: ScrollAnimationStatus;
  variant: SequenceVariant;
  loadedCount: number;
  totalCount: number;
  currentFrameIndex: number;
  progress: number;
  error: Error | null;
}

export interface SequenceConfig {
  readonly basePath: string;
  readonly frameCount: number;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
  readonly frameIntervalSeconds: number;
  readonly format: "webp";
}

export interface SequenceDescriptor {
  readonly variant: SequenceVariant;
  readonly config: SequenceConfig;
  readonly frames: readonly string[];
  readonly posterSrc: string;
  readonly focalPoint: {
    readonly x: number;
    readonly y: number;
  };
}

export interface ScrollAnimationProps {
  desktopSequence: SequenceDescriptor;
  mobileSequence: SequenceDescriptor;
  mobileMediaQuery?: string;
  posterAlt?: string;
  scrollTargetRef?: RefObject<HTMLElement | null>;
  preloadStrategy?: ScrollAnimationPreloadStrategy;
  reverseSupported?: boolean;
  className?: string;
  onStateChange?: (state: ScrollAnimationState) => void;
  onFrameChange?: (
    frameIndex: number,
    progress: number,
    totalFrames: number,
    variant: SequenceVariant
  ) => void;
  onError?: (error: Error) => void;
}
