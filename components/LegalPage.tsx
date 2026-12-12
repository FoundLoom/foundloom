import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

/**
 * Shared layout for Privacy, Terms, and Cookies pages.
 */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-36">
      <Link
        href="/"
        className="body-6 inline-flex items-center gap-2 text-ink-soft transition-colors duration-300 ease-base hover:text-ink"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to home
      </Link>

      <h1 className="heading-3 mt-10 text-ink">{title}</h1>
      <p className="caption-4 mt-3 text-ink-faint">Last updated: {updated}</p>
      <p className="body-3 mt-6 text-ink-soft">{intro}</p>

      <div className="mt-10 space-y-8 border-t border-line pt-8">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="heading-6 text-ink">{section.heading}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="body-6 text-ink-soft">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
