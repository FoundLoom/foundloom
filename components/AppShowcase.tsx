import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

/**
 * Two cards, copy above and the app below. The two pictures are a pair, made
 * from the Recross posters at the same size (1280 x 1000), on the same mint
 * backdrop and with the phone at the same height. Keep to that when replacing
 * one, so the cards stay level.
 */
const CARDS = [
  {
    heading: "Point the camera, and that is the whole step.",
    points: [
      "Reads a QR code, an attendee badge or an event check in banner",
      "No switching modes while the other person waits",
      "The event is attached to the connection as it saves",
    ],
    src: "/recross/recross-showcase-scan.png",
    alt: "The Recross Instant Scanner, with the Connect via Code and business card photo cards beside it",
  },
  {
    heading: "Your network, in your control.",
    points: [
      "Choose what you share",
      "Choose who can find you",
      "Privacy and discovery settings sit in your profile",
    ],
    src: "/recross/recross-showcase-control.png",
    alt: "The Recross profile screen with its privacy and discovery settings, an incoming scan waiting to be accepted, and the line You choose who sees you",
  },
] as const;

export default function AppShowcase() {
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

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.src} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface-sunken transition-colors duration-300 ease-base hover:border-line-strong">
                <div className="p-6 md:p-8">
                  <h3 className="heading-6 text-ink">{card.heading}</h3>
                  <ul className="mt-6 flex flex-col gap-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-1 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="body-6 text-ink-soft">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* mt-auto keeps the two pictures level. */}
                <div className="mt-auto px-6 pb-6 md:px-8 md:pb-8">
                  <Tilt max={3} className="relative isolate">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-accent/15 opacity-60 blur-3xl transition-opacity duration-500 ease-base group-hover:opacity-100"
                    />
                    <div className="shot shot-stage">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        width={1280}
                        height={1000}
                        sizes="(max-width: 768px) 92vw, 640px"
                        className="w-full"
                      />
                    </div>
                  </Tilt>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
