import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions — FoundLoom",
  description:
    "The terms that apply to using the FoundLoom website, Recross and AI Inventory.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    heading: "1. Using FoundLoom",
    paragraphs: [
      "By accessing or using the FoundLoom website, Recross, or AI Inventory, you agree to these terms. If you do not agree, please do not use our services.",
    ],
  },
  {
    heading: "2. Acceptable use",
    paragraphs: [
      "You agree to use our website and tools only for lawful purposes. You must not attempt to disrupt, overload, scrape, or gain unauthorized access to our systems or other users' data.",
    ],
  },
  {
    heading: "3. Products and waitlists",
    paragraphs: [
      "FoundLoom is an early-stage software company. Features, availability, and access to Recross and AI Inventory may change over time. Joining a waitlist does not guarantee immediate access or specific launch dates.",
    ],
  },
  {
    heading: "4. Intellectual property",
    paragraphs: [
      "The FoundLoom, Recross, and AI Inventory names, designs, and original content belong to FoundLoom unless otherwise noted. You may not copy or redistribute our brand assets or software without permission.",
    ],
  },
  {
    heading: "5. Disclaimers and liability",
    paragraphs: [
      "Our website and tools are provided on an \"as is\" and \"as available\" basis without warranties of any kind. To the extent permitted by law, FoundLoom is not liable for indirect, incidental, or consequential damages arising from your use of the services.",
    ],
  },
  {
    heading: "6. Contact",
    paragraphs: [
      "If you have questions about these terms, reach out to us at foundloomlabs@gmail.com.",
    ],
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="December 2026"
      intro="These Terms and Conditions govern your access to and use of the FoundLoom website, Recross, and AI Inventory."
      sections={sections}
    />
  );
}
