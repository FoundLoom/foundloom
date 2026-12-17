# FoundLoom website: changes so far

This file records the changes made in the working tree, from the footer
redesign to the most recent AI Inventory and contact requests. The first
commit (`39c7648` on `main`) was made after the footer, links, contact form,
CSS, and AI Inventory copy changes. The later items are working-tree changes
on top of it.

## Status

Four requests from the most recent round are **not** in the files on disk
right now. The files changed after those edits, and the changes look like a
revert. They are listed under "Needs confirmation" below.

## Footer (`components/Footer.tsx`, `app/globals.css`)

- Redesigned as a dark slab in the same tone as the site's dark cards
  (`#101010`), replacing the lime gradient.
- Lime is used only for interaction (hover and focus). The footer wordmark
  is one colour for both halves of "FoundLoom".
- Same links, copy, and client components (Reduce motion, Back to top).
- Legal column spans the full row on phones.
- Bottom bar has a hairline divider and stacks on mobile.

## Header wordmark (`components/Logo.tsx`)

- "Found" and "Loom" are one colour, matching the footer.

## Links and contact

- **PocketPair waitlist:** `https://foundloom.framer.ai/`, defined once as
  `pocketpairWaitlistUrl` in `lib/content.ts`. Used by the hero's "Join the
  waitlist" button, the About card, the floating "Join PocketPair" button,
  and the PocketPair page's waitlist section (`components/PocketPairCta.tsx`).
- **AI Inventory:** "Visit AI Inventory" points to
  `https://ai-inventory-blond.vercel.app/`.
- **Contact email:** `foundloomlabs@gmail.com`, shown as a `mailto:` link on
  the contact page and in the FAQ answer.
- **Reply time:** "1 to 2 hours" on the contact page. The placeholder chips
  for these values were removed.
- **Contact form** (`components/ContactForm.tsx`): "Send message" validates
  the fields, then opens a mail draft to `foundloomlabs@gmail.com`. The old
  endpoint code is gone, so `NEXT_PUBLIC_CONTACT_ENDPOINT` is no longer used.
- **Removed** `components/WaitlistForm.tsx`, which nothing imported, and its
  entry in `README.md`.

## CSS clean-up

- Removed unused rules `.btn-light` and `.field-group`.
- Removed utilities that could never take effect, because the custom class
  already wins the cascade (`globals.css` is not in a Tailwind layer). The
  rendered result is unchanged:
  - `tracking-widest` on `caption-3` labels (five files)
  - `gap-2` on `.btn` elements (four places)
  - `tracking-tight` on the large logo, now applied only to the small logo
- Type-scale classes were kept on purpose, because they are the documented
  design scale.

## AI Inventory copy

- "Live, login required" is now "Available now" everywhere it appeared
  (overview card, products page, About status list, comparison table, AI
  Inventory page header).
- The AI Inventory status pill no longer uses the pulsing "live" dot.
- Removed the "AI Inventory currently requires a login" note and the FAQ
  "Do I need an account to use it?".
- The comparison row "How you get in" now reads "Open the website, no
  waitlist" for AI Inventory. This wording was my choice.
- Removed "Access and login" from the AI Inventory contact-reason card.

## Build and checks

- `tsc --noEmit` passes.
- `next build` passes, with all 16 pages generated and no warnings.
- `next lint` was not run, because the project has no ESLint configuration.
- Chrome was not available for visual checks. Nothing has been verified in a
  browser.

## Git

- Initial commit `39c7648` on `main`, pushed to
  `https://github.com/FoundLoom/foundloom.git`.
- Line-ending warnings (LF to CRLF) are expected on Windows and are not
  errors.

## Needs confirmation (requested, but not in the files now)

1. **Home kicker** ("PocketPair waitlist is now open", `lib/content.ts`,
   `hero.kicker`): requested to link to the PocketPair waitlist. Currently
   `href: routes.pocketpair`.
2. **Contact page** (`app/contact/page.tsx`): requested to remove "We have not
   published a phone number or office address…". Currently present.
3. **Floating dock** (`components/FloatingDock.tsx`): requested to hide on
   `/ai-inventory`. The early return is currently absent, so the dock shows.
4. **AI Inventory hero** (`app/ai-inventory/page.tsx`): requested to show
   Products, Join PocketPair, and Contact in the hero. Currently absent.

Open question: the header nav and the footer still show Products, PocketPair,
and Contact links on `/ai-inventory`. Those were left in place, pending a
decision.
