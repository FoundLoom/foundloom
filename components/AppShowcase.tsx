import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";

/**
 * Two Recross store panels from public/recross, set side by side and
 * staggered. Each already carries its own backdrop and phone frame, so it is
 * shown bare, with only rounded corners and a shadow, and no extra card.
 */
const POINTS = [
  "Reads a QR code, an attendee badge or an event check in banner",
  "No switching modes while the other person waits",
  "The event is attached to the connection as it saves",
];

export default function AppShowcase() {
  return (
    <section
      className="border-t border-line px-4 py-20 md:py-24"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 md:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="eyebrow">
            Inside the app
          </p>
          <h2 id="showcase-heading" className="heading-3 mt-6 max-w-[680px]">
            Point the camera, and that is the whole step.
          </h2>

          <ul className="mt-8 flex flex-col gap-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check
                  size={16}
                  weight="bold"
                  className="mt-1 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="body-3 text-ink-soft">{point}</span>
              </li>
            ))}
          </ul>

          <p className="caption-5 mt-8 text-ink-faint">
            Screens from the Recross app.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="device-glow mx-auto grid w-full max-w-[520px] grid-cols-2 gap-4">
            <div className="decor-float overflow-hidden rounded-[20px] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <Image
                src="/recross/recross-scan-connect.png"
                alt="Recross home screen under the headline Scan and Connect: a greeting, the week's calendar, Find Nearby Radar and your networking QR code"
                width={1620}
                height={2880}
                sizes="(max-width: 768px) 45vw, 250px"
                className="block w-full"
              />
            </div>
            <div
              className="decor-float mt-12 overflow-hidden rounded-[20px] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
              style={{ animationDelay: "-3s" }}
            >
              <Image
                src="/recross/recross-pockets.png"
                alt="Recross Pockets: everyone you meet, organised by café and event, with a Third Wave Café Meetup pocket holding eight contacts"
                width={1620}
                height={2880}
                sizes="(max-width: 768px) 45vw, 250px"
                className="block w-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
