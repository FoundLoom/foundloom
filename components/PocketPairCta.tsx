import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { pocketpair, pocketpairCta, pocketpairWaitlistUrl } from "@/lib/content";
import Reveal from "./Reveal";

/** Closes the PocketPair section. The page's one filled, primary action,
    which opens the waitlist hosted at pocketpairWaitlistUrl. */
export default function PocketPairCta() {
  return (
    <section
      id="pocketpair-waitlist"
      className="scroll-mt-24 px-4 pb-20 md:pb-24"
      aria-labelledby="pocketpair-cta-heading"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div
            data-theme="black"
            className="card overflow-hidden p-2 text-center"
          >
            <Image
              src="/recross/recross-header.png"
              alt="Recross: everyone you meet, one scan away. The networking app for people who meet in person."
              width={1600}
              height={400}
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="aspect-[3/1] w-full rounded-[8px_36px_8px_8px] object-cover md:aspect-[4/1]"
            />
            <div className="p-6 md:p-12">
              <h2 id="pocketpair-cta-heading" className="heading-4 text-ink">
                {pocketpairCta.heading}
              </h2>
              <p className="body-3 mx-auto mt-3 max-w-[680px] text-ink-soft">
                {pocketpairCta.body}
              </p>
              <div className="mt-8">
                <a
                  href={pocketpairWaitlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-md btn btn-lime inline-flex items-center"
                >
                  {pocketpairCta.cta}
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
                <p className="caption-5 mt-4 text-ink-faint">
                  {pocketpair.waitlistReassurance}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
