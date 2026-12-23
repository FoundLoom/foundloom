import Image from "next/image";
import { benefits, folders } from "@/lib/content";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

/** The app's week view and Nearby Radar, cropped from the Scan & Connect poster. */
function CalendarArt() {
  return (
    <Tilt max={3} className="relative isolate">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-accent/15 opacity-60 blur-2xl transition-opacity duration-500 ease-base group-hover:opacity-100"
      />
      <div className="shot shot-stage">
        <Image
          src="/recross/recross-week.png"
          alt="The Recross week calendar, with Find Nearby Radar below it to discover past connections in the room"
          width={800}
          height={520}
          sizes="(max-width: 1024px) 90vw, 400px"
          className="w-full"
        />
      </div>
    </Tilt>
  );
}

/** Sample events as bars, sized by the number of people met at each. */
function NetworkArt() {
  const most = Math.max(...folders.events.map((event) => event.people));
  return (
    <div className="rounded-xl border border-line bg-card p-5" aria-hidden="true">
      <ul className="flex flex-col gap-4">
        {folders.events.map((event) => (
          <li key={event.name}>
            <p className="caption-5 flex justify-between gap-3 text-ink-soft">
              <span className="truncate">{event.name}</span>
              <span className="font-mono text-ink-faint">{event.people}</span>
            </p>
            <span className="mt-2 block h-2 rounded-full bg-line">
              <span
                className={`block h-2 rounded-full ${
                  event.accent ? "bg-accent" : "bg-ink-faint"
                }`}
                style={{ width: `${(event.people / most) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="caption-5 mt-5 text-ink-faint">Sample data</p>
    </div>
  );
}

export default function Benefits() {
  return (
    <section
      className="border-t border-line px-4 py-20 md:py-24"
      aria-labelledby="benefits-heading"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="text-center">
          <p className="eyebrow">
            {benefits.eyebrow}
          </p>
          <h2
            id="benefits-heading"
            className="heading-3 mx-auto mt-6 max-w-[680px]"
          >
            {benefits.heading}
          </h2>
          <p className="body-3 mx-auto mt-6 max-w-[560px] text-balance text-ink-soft">
            {benefits.subheading}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item, i) => {
            /* Wide, narrow / narrow, wide: a bento rather than a grid. The
               wide cards carry a picture beside the copy. */
            const wide = i % 4 === 0 || i % 4 === 3;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.06}
                className={wide ? "md:col-span-2" : undefined}
              >
                <article
                  className={`group h-full card border border-line bg-surface-sunken p-6 hover:-translate-y-1 md:p-8 ${
                    wide ? "grid items-center gap-8 md:grid-cols-2" : ""
                  }`}
                >
                  <div className="self-start">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-card text-accent">
                      <Icon name={item.icon} size={24} />
                    </span>
                    <h3 className="heading-6 mt-8 text-ink">{item.title}</h3>
                    <p className="body-6 mt-3 text-ink-soft">{item.body}</p>
                  </div>
                  {i === 0 && <CalendarArt />}
                  {i === 3 && <NetworkArt />}
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
