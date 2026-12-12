"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/shadcn/button";
import { cn } from "@/lib/utils";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// The server can't know; assume reduced so nothing autoplays before hydration.
const reducedOnServer = () => true;

type Props = {
  src: string;
  poster: string;
  /** Describes the loop for screen readers. */
  label: string;
  /** Classes for the wrapper, which the video fills; it sets the size. */
  className?: string;
  /** CSS object-position, e.g. "bottom" to keep a footer in frame. */
  focus?: string;
  /** Extra classes for the pause button, e.g. to lift it above a card's stretched link. */
  controlClassName?: string;
  /**
   * Widths of smaller copies of the clip, named like `src` with their own size
   * (`…_1080x1800.mp4` → `…_540x900.mp4`). The player loads the smallest copy that is at
   * least as wide as it is drawn in screen pixels. Browsers shrink video roughly, so a clip
   * drawn at a third of its width looks soft; a copy resized in advance stays sharp.
   */
  copies?: number[];
  style?: CSSProperties;
};

/** The smaller copies every home page loop has: 3:5 phone loops and 16:9 website loops. */
export const PHONE_LOOP_COPIES = [540, 720];
export const WIDE_LOOP_COPIES = [960, 1280];

/** The smallest copy at least as wide as `drawn` screen pixels, or the full clip. */
function pickSource(src: string, copies: number[] | undefined, drawn: number) {
  const size = src.match(/_(\d+)x(\d+)\.mp4$/);
  if (!size || !copies?.length) return { src, width: Infinity };
  const [width, height] = [Number(size[1]), Number(size[2])];
  const fit = [...copies].sort((a, b) => a - b).find((copy) => copy >= drawn * 0.95);
  if (!fit || fit >= width) return { src, width };
  return { src: src.replace(size[0], `_${fit}x${Math.round((height * fit) / width)}.mp4`), width: fit };
}

/**
 * A silent looping clip (Docs/Design-System.md, Motion). It plays only while on screen,
 * every visitor can pause it (WCAG 2.2.2), and with reduced motion it shows the poster and
 * waits for a tap.
 */
export function LoopVideo({ src, poster, label, className, focus = "center", controlClassName, copies, style }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, reducedOnServer);
  const [pausedByVisitor, setPausedByVisitor] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Chosen once the player has a size, so only one file loads. Until then the poster shows.
  const [source, setSource] = useState<{ src: string; width: number } | null>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const drawn = entry.contentRect.width * window.devicePixelRatio;
      if (drawn === 0) return;
      const next = pickSource(src, copies, drawn);
      // Only ever step up: a smaller window keeps the sharper file it already has.
      setSource((current) => (current && current.width >= next.width ? current : next));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [src, copies]);

  useEffect(() => {
    const el = video.current;
    if (!el || !source) return;
    if (onScreen && !pausedByVisitor && !reduced) {
      el.play().catch(() => {
        // Autoplay can be refused (data saver, some browsers); the poster stays and the button still works.
      });
    } else if (!onScreen || pausedByVisitor) {
      el.pause();
    }
  }, [onScreen, pausedByVisitor, reduced, source]);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (playing) {
      setPausedByVisitor(true);
      el.pause();
    } else {
      setPausedByVisitor(false);
      el.play().catch(() => {});
    }
  };

  return (
    <div ref={box} className={cn("relative", className)} style={style}>
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: focus }}
        src={source?.src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <Button
        type="button"
        variant="secondary"
        size="icon"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        // A solid fill, not a blur: a blur over a playing video is redrawn on every frame,
        // which makes scrolling stutter.
        className={cn("absolute right-g10 bottom-g10 bg-raised/90", controlClassName)}
      >
        {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
      </Button>
    </div>
  );
}
