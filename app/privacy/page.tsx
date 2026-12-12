import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy — FoundLoom",
  description:
    "How FoundLoom handles personal data across its website, Recross and AI Inventory.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    heading: "1. Information we collect",
    paragraphs: [
      "When you submit a contact form or join a waitlist, we collect the details you provide, such as your name, email address, and message.",
      "Our hosting infrastructure may also record standard technical logs (such as IP address, browser type, and pages visited) to keep the site reliable and secure.",
    ],
  },
  {
    heading: "2. How we use your information",
    paragraphs: [
      "We use your information to reply to your messages, notify you when Recross or other early-access features open if you joined a waitlist, and maintain and improve FoundLoom's products.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    heading: "3. Third-party services",
    paragraphs: [
      "We rely on trusted infrastructure providers to host our website and process form submissions. These providers only process data as needed to deliver their service to FoundLoom.",
    ],
  },
  {
    heading: "4. Data retention and your choices",
    paragraphs: [
      "We keep personal information only for as long as needed to provide our services, respond to inquiries, or meet legal obligations.",
      "You can ask us to update or delete your information at any time by emailing foundloomlabs@gmail.com.",
    ],
  },
  {
    heading: "5. Changes to this policy",
    paragraphs: [
      "As FoundLoom grows and launches new features, we may update this policy. Any changes will be posted on this page with an updated date.",
    ],
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      intro="This Privacy Policy explains how FoundLoom collects, uses, and protects information when you visit our website or use Recross and AI Inventory."
      sections={sections}
    />
  );
}
