"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Check, QrCode, ShieldCheck } from "@phosphor-icons/react";
import { EASE_BASE, EASE_ENTRY, viewportOnce } from "@/lib/motion";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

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
    src: "/recross/recross-phone-code.webp",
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
    src: "/recross/recross-phone-privacy.webp",
    alt: "The Recross Privacy and discovery screen with toggles for Visible in Nearby, Share my email, Share my phone, and crash reports",
  },
] as const;

export default function AppShowcase() {
  return (
    <section
      className="border-t border-line px-4 py-16 sm:px-6 md:py-24"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-[1060px]">
        <Reveal className="text-center">
          <p className="eyebrow">Inside the app</p>
          <h2 id="showcase-heading" className="heading-2 mx-auto mt-5 max-w-[680px] text-ink">
            Quick to scan, and private by design
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.src} delay={i * 0.08} className="flex">
              <article className="group flex w-full flex-1 flex-col rounded-2xl border border-black/10 bg-surface-sunken p-6 transition-colors duration-300 ease-base hover:border-black/25 sm:p-8">
                {/* Full Android phone render centered inside a full-width mint stage */}
                <div className="relative flex items-center justify-center rounded-xl border border-black/5 bg-[#e3f4eb] px-4 py-6">
                  <Tilt max={2.5} className="w-full max-w-[250px]">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.6, ease: EASE_BASE, delay: 0.1 }}
                      className="overflow-hidden shadow-[0_22px_48px_-12px_rgba(14,42,28,0.28)] transition-transform duration-500 ease-base group-hover:-translate-y-1"
                      style={{ borderRadius: "13.9% / 6.7%" }}
                    >
                      <Image
                        src={card.src}
                        alt={card.alt}
                        width={600}
                        height={1241}
                        unoptimized
                        className="block h-auto w-full"
                      />
                    </motion.div>
                  </Tilt>
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      {card.icon === "scan" ? (
                        <QrCode size={16} weight="bold" aria-hidden="true" />
                      ) : (
                        <ShieldCheck size={16} weight="bold" aria-hidden="true" />
                      )}
                    </span>
                    <span className="caption-4 text-ink-soft">{card.badge}</span>
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.45, ease: EASE_ENTRY }}
                    className="title-1 mt-4 text-ink"
                  >
                    {card.heading}
                  </motion.h3>

                  <ul className="mt-auto flex flex-col gap-2 pt-5">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-xl border border-black/10 bg-card px-3.5 py-2.5"
                      >
                        <Check
                          size={14}
                          weight="bold"
                          className="mt-1 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="body-6 text-ink-soft">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
