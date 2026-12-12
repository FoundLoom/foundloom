import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookies — FoundLoom",
  description:
    "How the FoundLoom website uses cookies and similar technologies.",
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    heading: "1. What cookies and local storage are",
    paragraphs: [
      "Cookies and browser local storage are small pieces of data stored on your device when you visit a website. They help websites remember your preferences and keep core features working.",
    ],
  },
  {
    heading: "2. How FoundLoom uses them",
    paragraphs: [
      "We keep storage minimal. FoundLoom uses essential browser storage to remember interface preferences (such as your motion preference toggle) and to keep the site functioning properly.",
      "We do not use third-party advertising cookies or cross-site ad tracking on this website.",
    ],
  },
  {
    heading: "3. Managing your preferences",
    paragraphs: [
      "You can clear or block cookies and local storage at any time through your browser settings. Note that blocking essential storage may reset preferences like your reduced-motion setting.",
    ],
  },
  {
    heading: "4. Contact",
    paragraphs: [
      "Questions about how we use cookies or local storage can be sent to foundloomlabs@gmail.com.",
    ],
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Cookies"
      updated="December 2026"
      intro="This Cookie Policy explains how FoundLoom uses cookies and similar browser storage on our website."
      sections={sections}
    />
  );
}
