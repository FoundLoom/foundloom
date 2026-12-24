import Image from "next/image";
import { benefits } from "@/lib/content";
import Reveal from "./Reveal";

/* One clean Play Store phone render per benefit, in the same order as the benefits. */
const BENEFIT_POSTERS = [
  {
    src: "/recross/recross-phone-home.webp",
    alt: "Recross Home screen with the December 2026 calendar, Find Nearby, and My Recross Code",
  },
  {
    src: "/recross/recross-phone-pockets.webp",
    alt: "Recross Pockets screen with the General and Other event folders",
  },
  {
    src: "/recross/recross-phone-code.webp",
    alt: "Recross My Recross Code screen with a QR code to scan and connect",
  },
  {
    src: "/recross/recross-phone-people.webp",
    alt: "Recross People screen with connections sorted by where you met them",
  },
] as const;

export default function Benefits() {
  return (
    <section
      className="px-4 py-16 sm:px-6 md:py-24"
      aria-labelledby="benefits-heading"
    >
      <div className="mx-auto max-w-[1060px]">
        <Reveal className="text-center">
          <p className="eyebrow">{benefits.eyebrow}</p>
          <h2
            id="benefits-heading"
            className="heading-2 mx-auto mt-5 max-w-[680px] text-ink"
          >
            {benefits.heading}
          </h2>
          <p className="body-3 mx-auto mt-4 max-w-[540px] text-balance text-ink-soft">
            {benefits.subheading}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {benefits.items.map((item, i) => {
            const poster = BENEFIT_POSTERS[i];
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06} className="flex">
                <article className="group flex w-full flex-1 flex-col items-center rounded-2xl border border-black/10 bg-surface-sunken p-4 text-center transition-colors duration-300 ease-base hover:border-black/25 sm:p-5">
                  {poster && (
                    <div className="h-[270px] w-full overflow-hidden rounded-xl border border-black/5 bg-[#e3f4eb] sm:h-[290px]">
                      <div
                        className="flex h-full w-full items-start justify-center pt-5"
                        style={{
                          maskImage:
                            "linear-gradient(to bottom, #000 66%, transparent 98%)",
                          WebkitMaskImage:
                            "linear-gradient(to bottom, #000 66%, transparent 98%)",
                        }}
                      >
                        <div
                          className="w-[224px] overflow-hidden shadow-[0_20px_44px_-10px_rgba(14,42,28,0.28)] transition-transform duration-500 ease-base group-hover:-translate-y-1 sm:w-[244px]"
                          style={{ borderRadius: "13.9% / 6.7%" }}
                        >
                          <Image
                            src={poster.src}
                            alt={poster.alt}
                            width={600}
                            height={1241}
                            unoptimized
                            className="block h-auto w-full"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-start px-2 pb-3 pt-6 sm:px-4">
                    <h3 className="title-1 text-ink">{item.title}</h3>
                    <p className="body-6 mx-auto mt-2 max-w-[400px] text-ink-soft">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
