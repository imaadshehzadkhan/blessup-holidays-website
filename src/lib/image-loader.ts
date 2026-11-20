"use client";

/**
 * next/image loader for the static export (there is no image-optimization server).
 * Self-hosted photos exist at 640, 1280 and 1920px (`/images/<id>-<width>.webp`);
 * pick the smallest one that covers the requested width. Other assets are served as-is.
 */
const widths = [640, 1280, 1920];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const match = src.match(/^\/images\/(.+)-\d+\.webp$/);
  if (!match) return src;
  const best = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `/images/${match[1]}-${best}.webp`;
}
