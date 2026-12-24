import type { Metadata } from "next";
import AppShowcase from "@/components/AppShowcase";
import Benefits from "@/components/Benefits";
import Breadcrumbs from "@/components/Breadcrumbs";
import EventFolders from "@/components/EventFolders";
import Faq from "@/components/Faq";
import HowItWorks from "@/components/HowItWorks";
import PocketPairCta from "@/components/PocketPairCta";
import Problem from "@/components/Problem";
import RecrossHero from "@/components/RecrossHero";
import { pocketpair, routes, site } from "@/lib/content";
import { breadcrumbSchema, jsonLd, metadataFor } from "@/lib/seo";

export const metadata: Metadata = metadataFor("pocketpair");

const trail = [
  { name: "Home", path: routes.home },
  { name: "Products", path: routes.products },
  { name: "Recross", path: routes.pocketpair },
];

/* Same page frame as every other route: each top-level section is a rounded
   card on the site's dark page, alternating with the light cards. */
export default function RecrossPage() {
  const product = {
    "@type": "SoftwareApplication",
    "@id": `${site.url}${routes.pocketpair}#product`,
    name: pocketpair.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: pocketpair.eyebrow,
    operatingSystem: "Web",
    description: pocketpair.body,
    url: `${site.url}${routes.pocketpair}`,
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([product, breadcrumbSchema(trail)]),
        }}
      />

      <RecrossHero breadcrumbs={<Breadcrumbs trail={trail} />} />
      <Benefits />
      <HowItWorks />
      <AppShowcase />
      <Problem />
      <EventFolders />
      <Faq only="Recross" />
      <PocketPairCta />
    </>
  );
}
