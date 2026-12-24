"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { EASE_BASE } from "@/lib/motion";
import { useMotionAllowed } from "@/lib/useMotionAllowed";
import Tilt from "./Tilt";

const HERO_SCREENS = [
  {
    id: "home",
    label: "Home",
    src: "/recross/Recross_PlayStore_01_home.webp",
    alt: "Recross Scan & Connect poster showing the Home hub, December 2026 calendar, Find Nearby, and My Recross Code QR card",
  },
  {
    id: "people",
    label: "People",
    src: "/recross/Recross_PlayStore_02_people.webp",
    alt: "Recross Your People poster showing connections organized by where you met them with Pocket filters",
  },
  {
    id: "pockets",
    label: "Pockets",
    src: "/recross/Recross_PlayStore_03_pockets.webp",
    alt: "Recross Pockets for every event poster grouping contacts into General and Testers event folders",
  },
  {
    id: "chats",
    label: "Chats",
    src: "/recross/Recross_PlayStore_04_chats.webp",
    alt: "Recross Chat & Follow up poster showing recent conversations and connections you have not messaged yet",
  },
] as const;

type BreakpointMode = "mobile" | "tablet" | "desktop";

/**
 * Non-overlapping 3-up Play Store poster stage under the Recross hero copy.
 * All four lightweight WebP screens stay mounted and glide cleanly between
 * left, center, and right slots when clicking side cards or the controls.
 */
export default function PocketPairVisual() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<BreakpointMode>("desktop");
  const motionAllowed = useMotionAllowed();
  const total = HERO_SCREENS.length;

  useEffect(() => {
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const mdQuery = window.matchMedia("(min-width: 768px)");
    const update = () => {
      if (lgQuery.matches) setMode("desktop");
      else if (mdQuery.matches) setMode("tablet");
      else setMode("mobile");
    };
    update();
    lgQuery.addEventListener("change", update);
    mdQuery.addEventListener("change", update);
    return () => {
      lgQuery.removeEventListener("change", update);
      mdQuery.removeEventListener("change", update);
    };
  }, []);

  const step = (delta: number) => {
    setIndex((prev) => (prev + delta + total) % total);
  };

  const spread = mode === "desktop" ? 314 : mode === "tablet" ? 236 : 44;

  return (
    <div
      className="mx-auto flex w-full max-w-[960px] flex-col items-center"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recross app screens"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="relative flex w-full items-center justify-center py-2">
        {/* Aspect spacer keeps stage height matched to the center card */}
        <div
          aria-hidden="true"
          className="pointer-events-none invisible w-[260px] md:w-[224px] lg:w-[288px]"
        >
          <div className="aspect-[9/16] w-full" />
        </div>

        {HERO_SCREENS.map((screen, idx) => {
          const offset = (idx - index + total) % total;
          const isCenter = offset === 0;
          const isRight = offset === 1;
          const isLeft = offset === 3;
          const isSide = isLeft || isRight;

          const showSide = mode !== "mobile";
          const target = isCenter
            ? { x: 0, y: 0, scale: 1, opacity: 1 }
            : isRight
              ? {
                  x: spread,
                  y: 0,
                  scale: showSide ? 0.86 : 0.94,
                  opacity: showSide ? 0.85 : 0,
                }
              : isLeft
                ? {
                    x: -spread,
                    y: 0,
                    scale: showSide ? 0.86 : 0.94,
                    opacity: showSide ? 0.85 : 0,
                  }
                : { x: 0, y: 12, scale: 0.78, opacity: 0 };

          return (
            <motion.div
              key={screen.id}
              initial={false}
              animate={target}
              transition={
                motionAllowed
                  ? { duration: 0.5, ease: EASE_BASE }
                  : { duration: 0 }
              }
              style={{
                zIndex: isCenter ? 30 : isSide ? 20 : 10,
                pointerEvents: isCenter || (isSide && showSide) ? "auto" : "none",
              }}
              className="absolute w-[260px] md:w-[224px] lg:w-[288px]"
            >
              {isCenter ? (
                <Tilt max={2.5} className="w-full">
                  <div className="overflow-hidden rounded-[26px] border border-white/20 shadow-[0_32px_72px_-12px_rgba(0,0,0,0.9)]">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      width={810}
                      height={1440}
                      priority={idx === 0}
                      loading="eager"
                      unoptimized
                      className="block h-auto w-full"
                    />
                  </div>
                </Tilt>
              ) : (
                <button
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show ${screen.label} screen`}
                  className="group block w-full cursor-pointer overflow-hidden rounded-[24px] border border-white/15 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-base hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Image
                    src={screen.src}
                    alt=""
                    width={810}
                    height={1440}
                    loading="eager"
                    unoptimized
                    className="block h-auto w-full transition-opacity duration-300 ease-base group-hover:opacity-100"
                  />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Unified glassmorphic step controls */}
      <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-card/90 px-2.5 py-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous screen"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-sunken text-ink transition-colors duration-300 ease-base hover:border-line-strong hover:bg-ink hover:text-on-ink active:scale-95"
        >
          <ArrowLeft size={15} weight="bold" aria-hidden="true" />
        </button>

        <span className="caption-4 min-w-[104px] text-center font-mono text-ink-soft">
          0{index + 1} / 0{total} · {HERO_SCREENS[index].label}
        </span>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next screen"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-sunken text-ink transition-colors duration-300 ease-base hover:border-line-strong hover:bg-ink hover:text-on-ink active:scale-95"
        >
          <ArrowRight size={15} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
