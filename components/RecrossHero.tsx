import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { pocketpair, pocketpairCta, pocketpairWaitlistUrl } from "@/lib/content";
import PageHero from "./PageHero";
import PocketPairVisual from "./PocketPairVisual";

/**
 * Recross hero. Built on PageHero, the same card, grid, eyebrow, headline and
 * entrance as every other sub-page, so Recross reads as part of the site. The
 * app sits under the copy and the two actions, as in the rest of the site.
 */
export default function RecrossHero({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <PageHero
      eyebrow={pocketpair.eyebrow}
      status={pocketpair.status}
      live
      centered
      headingLineOne="The people you meet"
      headingLineTwo="should not disappear."
      body={pocketpair.body}
      breadcrumbs={breadcrumbs}
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={pocketpairWaitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button-md btn btn-lime"
        >
          {pocketpairCta.cta}
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
        <a href="#how-it-works" className="button-md btn btn-outline">
          See how it works
          <ArrowDown size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
      <p className="caption-5 mt-3 text-center text-ink-faint">
        {pocketpair.waitlistReassurance}
      </p>

      <div className="mt-12 flex justify-center">
        <PocketPairVisual />
      </div>
    </PageHero>
  );
}
