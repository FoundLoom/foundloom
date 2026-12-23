"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Check, QrCode, ShieldCheck } from "@phosphor-icons/react";
import { EASE_BASE, EASE_ENTRY, viewportOnce } from "@/lib/motion";
import { useMotionAllowed } from "@/lib/useMotionAllowed";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

/**
 * Two alternating feature panels: structured copy on one side and a recessed
 * phone stage on the other. Both screenshots are portrait app captures
 * locked to the same 1:2 frame so the two panels stay balanced.
 */
const CARDS = [
  {
    icon: "scan",
    badge: "Instant capture",
    heading: "Point the camera, and that is the whole step.",
    points: [
      "Reads a QR code, an attendee badge or an event check in banner",
      "No switching modes while the other person waits",
      "The event is attached to the connection as it saves",
    ],
    src: "/recross/recross-app-code.jpg",
    width: 785,
    height: 1600,
    alt: "The My Recross Code screen showing a networking profile card, QR code to scan and connect, and Copy and Share buttons",
  },
  {
    icon: "control",
    badge: "Privacy and discovery",
    heading: "Your network, in your control.",
    points: [
      "Choose what you share",
      "Choose who can find you",
      "Privacy and discovery settings sit in your profile",
    ],
    src: "/recross/recross-app-privacy.jpg",
    width: 799,
    height: 1600,
    alt: "The Recross Privacy and discovery screen with toggles for Visible in Nearby, Share my email, Share my phone, and crash reports",
  },
] as const;

export default function AppShowcase() {
  const motionAllowed = useMotionAllowed();

  return (
    <section
      className="border-t border-line px-4 py-20 md:py-24"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <p className="eyebrow">Inside the app</p>
          <h2 id="showcase-heading" className="heading-3 mt-6 max-w-[680px]">
            Quick to scan, and private by design
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 xl:grid-cols-2">
          {CARDS.map((card, i) => {
            const flipped = i % 2 === 1;
            return (
              <Reveal key={card.src} delay={i * 0.08}>
                <article
                  className={`group grid h-full items-stretch gap-2 overflow-hidden rounded-3xl border border-line bg-surface-sunken p-2 transition-colors duration-300 ease-base hover:border-line-strong xl:grid-cols-[1fr_304px] ${
                    flipped
                      ? "md:grid-cols-[340px_1fr]"
                      : "md:grid-cols-[1fr_340px]"
                  }`}
                >
                  <div
                    className={`flex flex-col justify-center p-4 sm:p-6 xl:p-6 ${
                      flipped ? "md:order-2 xl:order-1" : ""
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.5, ease: EASE_ENTRY }}
                      className="flex items-center gap-3"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-accent transition-transform duration-500 ease-base group-hover:scale-105 group-hover:-rotate-3">
                        {card.icon === "scan" ? (
                          <QrCode size={20} weight="bold" aria-hidden="true" />
                        ) : (
                          <ShieldCheck
                            size={20}
                            weight="bold"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="caption-4 rounded-lg border border-line bg-card px-3 py-1 text-ink-soft">
                        {card.badge}
                      </span>
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{
                        duration: 0.55,
                        ease: EASE_ENTRY,
                        delay: 0.06,
                      }}
                      className="heading-5 mt-5 text-ink"
                    >
                      {card.heading}
                    </motion.h3>

                    <ul className="mt-6 flex w-full flex-col gap-2.5">
                      {card.points.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={viewportOnce}
                          transition={{
                            duration: 0.5,
                            ease: EASE_BASE,
                            delay: 0.12 + idx * 0.07,
                          }}
                          className="group/item flex items-start gap-3 rounded-xl border border-line bg-card px-3.5 py-3 transition-transform duration-300 ease-base hover:translate-x-1 hover:border-line-strong"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent transition-transform duration-300 ease-base group-hover/item:scale-110">
                            <Check
                              size={12}
                              weight="bold"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="body-6 text-ink-soft">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Outer card is rounded-3xl (24px) with p-2 (8px), so the
                      inner stage lands on rounded-2xl (16px). */}
                  <div
                    className={`relative isolate flex items-center justify-center overflow-hidden rounded-2xl border border-line bg-card p-3 ${
                      flipped ? "md:order-1 xl:order-2" : ""
                    }`}
                  >
                    <Tilt max={2.5} className="w-full max-w-[300px] xl:max-w-none">
                      <motion.div
                        initial={{ opacity: 0, y: 36 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportOnce}
                        transition={{
                          duration: 0.75,
                          ease: EASE_BASE,
                          delay: 0.16,
                        }}
                      >
                        <div className="transition-transform duration-500 ease-base group-hover:-translate-y-1.5">
                          <motion.div
                            animate={
                              motionAllowed ? { y: [0, -5, 0] } : undefined
                            }
                            transition={
                              motionAllowed
                                ? {
                                    duration: 5,
                                    repeat: Infinity,
                                    repeatType: "mirror",
                                    ease: EASE_BASE,
                                    delay: i * 0.9,
                                  }
                                : undefined
                            }
                            className="overflow-hidden rounded-[24px] border border-white/15 bg-white shadow-[0_24px_56px_-12px_rgba(0,0,0,0.7)]"
                          >
                            <Image
                              src={card.src}
                              alt={card.alt}
                              width={card.width}
                              height={card.height}
                              quality={95}
                              sizes="(max-width: 768px) 85vw, 340px"
                              className="block h-auto w-full"
                            />
                          </motion.div>
                        </div>
                      </motion.div>
                    </Tilt>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
