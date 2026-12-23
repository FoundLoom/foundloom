"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  FolderSimple,
  QrCode,
  UserPlus,
} from "@phosphor-icons/react";
import { EASE_BASE } from "@/lib/motion";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

/* ---------------------------------------------------------------------------
 * REAL PRODUCT ARTWORK
 *
 * Four live Recross app screens browsed manually with previous/next arrows
 * and dots in the product hero. Setting SHOW_SCREENS to false falls back to
 * the coded mock further down.
 * ------------------------------------------------------------------------- */
const SHOW_SCREENS = true;

const HERO_SCREENS = [
  {
    id: "home",
    label: "Home hub",
    src: "/recross/recross-hero-home.jpg",
    width: 797,
    height: 1600,
    alt: "Recross Home hub showing the December 2026 calendar, Find Nearby, and My Recross Code QR card",
  },
  {
    id: "people",
    label: "People",
    src: "/recross/recross-hero-people.jpg",
    width: 801,
    height: 1600,
    alt: "Recross People tab showing connections organized by where you met them with Pocket filters",
  },
  {
    id: "pockets",
    label: "Pockets",
    src: "/recross/recross-hero-pockets.jpg",
    width: 801,
    height: 1600,
    alt: "Recross Pockets tab grouping contacts into General and Testers event folders",
  },
  {
    id: "chats",
    label: "Chats",
    src: "/recross/recross-hero-chats.jpg",
    width: 997,
    height: 2000,
    alt: "Recross Chats tab showing recent conversations and connections you have not messaged yet",
  },
] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -28 : 28,
    opacity: 0,
  }),
};

/** The full-width PocketPair UI, for the product page hero. */
export default function PocketPairVisual() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const motionAllowed = useMotionAllowed();

  if (SHOW_SCREENS) {
    const total = HERO_SCREENS.length;
    const screen = HERO_SCREENS[index];

    const goTo = (nextIndex: number) => {
      const wrapped = (nextIndex + total) % total;
      const dir =
        nextIndex > index || (index === total - 1 && nextIndex === 0) ? 1 : -1;
      setSlide([wrapped, dir]);
    };

    const step = (delta: number) => {
      setSlide([(index + delta + total) % total, delta]);
    };

    return (
      <div
        className="mx-auto flex w-full max-w-[460px] flex-col items-center"
        role="region"
        aria-roledescription="carousel"
        aria-label="Recross app screens"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous screen"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-all duration-300 ease-base hover:border-line-strong hover:bg-surface-sunken active:scale-95"
          >
            <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          </button>

          <div className="min-w-0 flex-1 max-w-[240px] overflow-hidden rounded-[28px] border border-white/15 bg-white shadow-[0_28px_64px_-12px_rgba(0,0,0,0.85)] sm:max-w-[295px]">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={screen.id}
                custom={direction}
                variants={motionAllowed ? slideVariants : undefined}
                initial={motionAllowed ? "enter" : false}
                animate="center"
                exit={motionAllowed ? "exit" : undefined}
                transition={{ duration: 0.28, ease: EASE_BASE }}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  priority={index === 0}
                  quality={95}
                  sizes="(max-width: 640px) 270px, 320px"
                  className="block h-auto w-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next screen"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-all duration-300 ease-base hover:border-line-strong hover:bg-surface-sunken active:scale-95"
          >
            <ArrowRight size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <span className="caption-4 text-ink-soft">{screen.label}</span>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a screen">
            {HERO_SCREENS.map((item, idx) => {
              const isSelected = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show ${item.label}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-[transform,background-color] duration-300 ease-base ${
                    isSelected
                      ? "scale-125 bg-accent"
                      : "bg-line-strong hover:bg-ink-faint"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_BASE, delay: 0.4 }}
      className="relative"
      role="img"
      aria-label="The Recross app: an event folder for the Bengaluru Tech Summit holding the people met there, with a scan confirmation alongside it."
    >
      {/* 16px outer radius with 8px padding gives inner panels 8px. */}
      <div className="card-flat border border-line bg-surface-sunken p-2">
        <div className="rounded-lg border border-line bg-card">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <div className="flex gap-1">
              <span className="block h-2 w-2 rounded-full bg-line-strong" />
              <span className="block h-2 w-2 rounded-full bg-line-strong" />
              <span className="block h-2 w-2 rounded-full bg-line-strong" />
            </div>
            <p className="caption-4 ml-2 text-ink-faint">Recross</p>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-2">
              <p className="caption-3 px-1 text-ink-faint">Events</p>
              {[
                { name: "Bengaluru Tech Summit", n: 23, on: true },
                { name: "Mumbai Product Meetup", n: 11, on: false },
                { name: "Delhi Campus Fest", n: 17, on: false },
              ].map((f) => (
                <div
                  key={f.name}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
                    f.on ? "bg-accent-soft" : "bg-surface-sunken"
                  }`}
                >
                  <FolderSimple
                    size={16}
                    weight={f.on ? "fill" : "regular"}
                    className={f.on ? "text-accent" : "text-ink-faint"}
                    aria-hidden="true"
                  />
                  <span
                    className={`body-6 flex-1 truncate ${
                      f.on ? "text-accent" : "text-ink-soft"
                    }`}
                  >
                    {f.name}
                  </span>
                  <span className="caption-5 font-mono text-ink-faint">
                    {f.n}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <p className="caption-3 px-1 text-ink-faint">
                Bengaluru Tech Summit · 14 Mar
              </p>
              {[
                { n: "Aarav Menon", r: "Backend, logistics platform" },
                { n: "Stephanie Okafor", r: "Design lead, fintech" },
                { n: "Rohit Deshmukh", r: "Founder, warehouse robotics" },
              ].map((p) => (
                <div
                  key={p.n}
                  className="flex items-center gap-3 rounded-lg border border-line px-3 py-2"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-sunken"
                    aria-hidden="true"
                  >
                    <span className="caption-3 text-ink-soft">
                      {p.n
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="body-5 block truncate text-ink">{p.n}</span>
                    <span className="caption-5 block truncate text-ink-faint">
                      {p.r}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_BASE, delay: 0.7 }}
        className="relative mt-4 flex items-center gap-3 card-flat border border-line bg-card p-3 sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft">
          <QrCode size={16} weight="bold" className="text-accent" aria-hidden="true" />
        </span>
        <span>
          <span className="body-4 block text-ink">Connection saved</span>
          <span className="caption-5 block text-ink-faint">
            Filed under Bengaluru Tech Summit
          </span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_BASE, delay: 0.85 }}
        className="absolute -top-4 right-6 hidden items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 md:flex"
      >
        <UserPlus size={16} weight="bold" className="text-accent" aria-hidden="true" />
        <span className="caption-4 text-ink">Priya Nair added you back</span>
      </motion.div>
    </motion.div>
  );
}
