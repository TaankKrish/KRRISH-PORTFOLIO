import type {
  SequenceConfig,
  SequenceDescriptor,
  SequenceVariant,
} from "@/types/animation";

export const MOBILE_SEQUENCE_MEDIA_QUERY =
  "(max-width: 767px), (max-width: 1023px) and (orientation: portrait)";

/**
 * Verified metadata for the desktop 16:9 WebP frames in `public/sequence/`.
 */
export const SEQUENCE_CONFIG: SequenceConfig = {
  basePath: "/sequence",
  frameCount: 75,
  width: 800,
  height: 450,
  aspectRatio: 800 / 450,
  frameIntervalSeconds: 0.067,
  format: "webp",
};

/**
 * Verified metadata for the mobile 9:16 WebP frames in `public/sequence-mobile/`.
 */
export const MOBILE_SEQUENCE_CONFIG: SequenceConfig = {
  basePath: "/sequence-mobile",
  frameCount: 75,
  width: 800,
  height: 1422,
  aspectRatio: 800 / 1422,
  frameIntervalSeconds: 0.067,
  format: "webp",
};

export function getSequenceFrameFilename(
  index: number,
  frameCount = SEQUENCE_CONFIG.frameCount
): string {
  const clamped = Math.max(0, Math.min(index, frameCount - 1));
  const padded = String(clamped).padStart(2, "0");
  return `frame_${padded}_delay-0.067s.webp`;
}

export function getSequenceFrameUrl(
  index: number,
  config: SequenceConfig = SEQUENCE_CONFIG
): string {
  return `${config.basePath}/${getSequenceFrameFilename(index, config.frameCount)}`;
}

export function buildSequenceFrames(config: SequenceConfig): readonly string[] {
  return Array.from({ length: config.frameCount }, (_, index) =>
    getSequenceFrameUrl(index, config)
  );
}

export function selectSequenceVariant(
  width: number,
  height: number
): SequenceVariant {
  if (width <= 767) return "mobile";
  if (width <= 1023 && height > width) return "mobile";
  return "desktop";
}

export function mapProgressToFrameIndex(
  progress: number,
  frameCount: number
): number {
  if (frameCount <= 1) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(
    frameCount - 1,
    Math.max(0, Math.round(clamped * (frameCount - 1)))
  );
}

export const SEQUENCE_FRAMES: readonly string[] =
  buildSequenceFrames(SEQUENCE_CONFIG);

export const MOBILE_SEQUENCE_FRAMES: readonly string[] = buildSequenceFrames(
  MOBILE_SEQUENCE_CONFIG
);

export const HERO_POSTER_FRAME = getSequenceFrameUrl(0, SEQUENCE_CONFIG);
export const HERO_MOBILE_POSTER_FRAME = getSequenceFrameUrl(
  0,
  MOBILE_SEQUENCE_CONFIG
);

export const DESKTOP_SEQUENCE: SequenceDescriptor = {
  variant: "desktop",
  config: SEQUENCE_CONFIG,
  frames: SEQUENCE_FRAMES,
  posterSrc: HERO_POSTER_FRAME,
  focalPoint: { x: 0.68, y: 0.18 },
};

export const MOBILE_SEQUENCE: SequenceDescriptor = {
  variant: "mobile",
  config: MOBILE_SEQUENCE_CONFIG,
  frames: MOBILE_SEQUENCE_FRAMES,
  posterSrc: HERO_MOBILE_POSTER_FRAME,
  focalPoint: { x: 0.5, y: 0.22 },
};
