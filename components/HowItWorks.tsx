"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { howItWorks } from "@/lib/content";
import { useMotionAllowed } from "@/lib/useMotionAllowed";
import Icon from "./Icon";
import Reveal from "./Reveal";

/**
 * One picture per step, in step order. They are a set, cut from the Recross
 * posters at the same size (1620 x 1580) and on the same mint backdrop, which
 * is what keeps them distinct from the light card behind them.
 */
const STEP_ART = [
  {
    src: "/recross/recross-step-scan.png",
    alt: "My Recross code on a phone, with an incoming scan from Alex waiting to be accepted",
  },
  {
    src: "/recross/recross-step-filed.png",
    alt: "The Pockets screen, with a Third Wave Café Meetup Pocket holding eight contacts",
  },
  {
    src: "/recross/recross-step-reconnect.png",
    alt: "A saved contact with a voice memo, a private note and follow-up tags",
  },
] as const;

/**
 * The three steps as a timeline rather than three cards. A rule runs
 * through the step markers and fills as the section scrolls past, and each
 * step comes up to full strength as the fill reaches it, so the order of
 * the steps is something you watch happen.
 */
export default function HowItWorks() {
  const trackRef = useRef<HTMLOListElement>(null);
  const motionAllowed = useMotionAllowed();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 85%", "end 90%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const total = howItWorks.steps.length;

  return (
    <section
      id="how-it-works"
      data-theme="light"
      className="border-t border-black/10 px-4 py-16 sm:px-6 md:py-24"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="text-center">
          <p className="eyebrow !rounded-[0_16px_0_16px] !border-ink-soft !bg-transparent !px-4 !py-1.5 !text-base !font-normal !normal-case !tracking-[-0.03em] !text-ink">
            {howItWorks.eyebrow}
          </p>
          <h2 id="how-heading" className="heading-3 mx-auto mt-6 max-w-[680px]">
            {howItWorks.heading}
          </h2>
        </Reveal>

        <ol
          ref={trackRef}
          className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10"
        >
          {/* The rule: horizontal on desktop, vertical on a phone. */}
          <span
            className="absolute left-6 top-0 h-full w-px bg-ink/15 md:left-0 md:top-6 md:h-px md:w-full"
            aria-hidden="true"
          >
            <motion.span
              className="absolute inset-0 hidden origin-left bg-ink md:block"
              style={{ scaleX: motionAllowed ? progress : 1 }}
            />
            <motion.span
              className="absolute inset-0 origin-top bg-ink md:hidden"
              style={{ scaleY: motionAllowed ? progress : 1 }}
            />
          </span>

          {howItWorks.steps.map((step, i) => (
            <Step
              key={step.index}
              step={step}
              art={STEP_ART[i]}
              progress={progress}
              from={i / total}
              animated={motionAllowed}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({
  step,
  art,
  progress,
  from,
  animated,
}: {
  step: (typeof howItWorks.steps)[number];
  art: (typeof STEP_ART)[number] | undefined;
  progress: MotionValue<number>;
  /** Point along the rule, 0 to 1, where this step sits. */
  from: number;
  animated: boolean;
}) {
  const strength = useTransform(progress, [from - 0.05, from + 0.12], [0.5, 1]);
  const scale = useTransform(progress, [from - 0.05, from + 0.12], [0.86, 1]);

  return (
    <li className="relative flex flex-col pl-20 md:pl-0 md:pt-20">
      <motion.span
        className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-[8px_24px_8px_8px] border border-ink bg-accent-soft text-accent"
        style={animated ? { scale, opacity: strength } : undefined}
      >
        <Icon name={step.icon} size={20} />
      </motion.span>
      {/* Only the copy dims. A faded picture reads as one still loading. */}
      <motion.div style={animated ? { opacity: strength } : undefined}>
        <span className="caption-3 font-mono text-ink-faint">{step.index}</span>
        <h3 className="heading-5 mt-2 text-ink">{step.title}</h3>
        <p className="body-6 mt-3 max-w-[340px] text-ink-soft">{step.body}</p>
      </motion.div>
      {art && (
        /* mt-auto keeps the three images level when the copy above differs. */
        <div className="mt-auto pt-8">
          <Image
            src={art.src}
            alt={art.alt}
            width={1620}
            height={1580}
            sizes="(max-width: 768px) 80vw, 420px"
            className="w-full rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          />
        </div>
      )}
    </li>
  );
}
