"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { pocketpair, pocketpairCta, pocketpairWaitlistUrl } from "@/lib/content";
import { EASE_BASE } from "@/lib/motion";
import PocketPairVisual from "./PocketPairVisual";
import SplitText from "./SplitText";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: EASE_BASE, delay },
});

/**
 * Hero for the Recross page. Same card, type and entrance as PageHero, but
 * with the app beside the copy rather than under it, so the headline, the
 * waitlist button and the product all sit on the first screen.
 */
export default function RecrossHero({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <section data-theme="black" className="page-hero-card isolate">
      <div className="hero-grid" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          {breadcrumbs}

          <motion.div
            {...rise(0)}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <p className="eyebrow">{pocketpair.eyebrow}</p>
            <span className="caption-5 inline-flex items-center gap-2 rounded-lg bg-accent-soft px-3 py-1 text-accent">
              <span
                className="block h-2 w-2 animate-pulse-dot rounded-full bg-accent"
                aria-hidden="true"
              />
              {pocketpair.status}
            </span>
          </motion.div>

          {/* Scales with the column so the second line holds together. */}
          <h1
            className="heading-2 mt-8"
            style={{ fontSize: "clamp(1.875rem, 1rem + 3.3vw, 4rem)" }}
          >
            <SplitText text="The people you meet" className="block" />
            <SplitText
              text="should not disappear."
              delay={0.1}
              className="block text-accent"
            />
          </h1>

          <motion.p
            {...rise(0.18)}
            className="body-2 mt-6 max-w-[580px] text-ink-soft"
            style={{ textWrap: "balance" }}
          >
            {pocketpair.body}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8">
            <div className="flex flex-wrap gap-3">
              <a
                href={pocketpairWaitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime"
              >
                {pocketpairCta.cta}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a href="#how-it-works" className="btn btn-outline">
                See how it works
                <ArrowDown size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
            <p className="caption-5 mt-4 text-ink-faint">
              {pocketpair.waitlistReassurance}
            </p>
          </motion.div>
        </div>

        <motion.div {...rise(0.24)}>
          <PocketPairVisual />
        </motion.div>
      </div>
    </section>
  );
}
