"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FolderSimple, QrCode, UserPlus } from "@phosphor-icons/react";
import { EASE_BASE } from "@/lib/motion";
import Tilt from "./Tilt";

/* ---------------------------------------------------------------------------
 * REAL PRODUCT ARTWORK
 *
 * The Recross app with its cards fanned out behind it, from public/recross.
 * The file is a tall poster: the frame below crops to the phone and leaves out
 * the poster's own headline, because the page hero already has one. To swap it,
 * drop a new file in public/recross, change the path, the dimensions and the
 * alt text, then check the object-position. Setting SCREENSHOT to null falls
 * back to the coded mock further down.
 * ------------------------------------------------------------------------- */
const SCREENSHOT: string | null = "/recross/recross-everyone.png";
const SCREENSHOT_WIDTH = 1620;
const SCREENSHOT_HEIGHT = 2880;
const SCREENSHOT_ALT =
  "The Recross app open on its Instant Scanner, with cards fanned out behind it: a café meetup Pocket with eight contacts, Find Nearby Radar, privacy settings and an incoming scan from Alex";

/** The full-width PocketPair UI, for the product page hero. */
export default function PocketPairVisual() {
  if (SCREENSHOT) {
    return (
      <Tilt max={3.5} className="group relative isolate mx-auto max-w-[540px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-accent/15 opacity-75 blur-3xl transition-opacity duration-500 ease-base group-hover:opacity-100"
        />
        <div className="shot shot-stage shot-hero">
          <Image
            src={SCREENSHOT}
            alt={SCREENSHOT_ALT}
            width={SCREENSHOT_WIDTH}
            height={SCREENSHOT_HEIGHT}
            priority
            sizes="(max-width: 768px) 100vw, 540px"
            className="aspect-square w-full object-cover object-[50%_100%]"
          />
        </div>
      </Tilt>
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
