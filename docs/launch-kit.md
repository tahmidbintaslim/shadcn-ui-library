# Tapas UI launch kit

Ready-to-paste copy for launch day. Everything here is true of the repo today:
60 sections (57 with a motion version), 6 page templates, 3 demo sites, a theme
builder, MIT licensed. Do not add user counts, stars or benchmarks we do not have.

**Links:** site https://tapasui.tahmid.space · repo https://github.com/tahmidbintaslim/tapas-ui
· theme builder https://tapasui.tahmid.space/themes · sections https://tapasui.tahmid.space/docs/sections

**Install line (works today):**
`npx @tapas-ui/cli add hero-waitlist pricing-table` (npm, Node 22+), or with the
shadcn CLI directly: `npx shadcn@latest add https://tapasui.tahmid.space/r/hero-waitlist.json`.

---

## Before you post (checklist)

- [x] `@tapas-ui/cli` published and `npx @tapas-ui/cli list` works
- [x] GitHub About box: description, website, topics
- [x] Product Hunt launch 1347435 is scheduled for Saturday, Dec 19 at 3:01 PM Bangkok (8:01 AM UTC / 12:01 AM Pacific).
- [ ] Chromatic baselines accepted
- [ ] Quick look on a real iPhone
- [ ] At go-live, verify the live Product Hunt link. Follow the [current Product Hunt launch kit](marketing/product-hunt-launch-kit.md) for the shared Sorbet UI / Tapas UI run sheet and the 3:20 PM Bangkok Tapas promo slot.
- [ ] Block 2–3 hours to answer every comment; that matters more than the post

---

## Product Hunt

**Name:** Tapas UI
**Tagline (60 chars max):** Launch pages that actually work, free for shadcn/ui
**Topics:** Developer Tools, Open Source, Design Tools, Web App

**Description (260 chars max):**
Free, copy-paste landing sections for Next.js and shadcn/ui. The waitlist form
stores emails, the pricing buttons take a checkout link, every section works in
light and dark, follows reduced motion and installs as code you own.

**First comment (maker):**
Hi PH, I'm Tahmid. I kept rebuilding the same launch page: a waitlist that
actually saves emails, pricing that links to checkout, a FAQ, social proof.
Tapas UI is that work, done once: 60 sections (most with an optional motion
version), 6 page templates and 3 demo sites built only from the sections.
It installs with the shadcn CLI, uses your shadcn theme, and there's a theme
builder that keeps text contrast at WCAG AA for any accent you pick.
MIT licensed, no account. I'd love to hear which section you'd want next.

**Gallery:** use `docs/images/home-dark.png`, `theme-builder-light.png`,
`section-docs-dark.png`, plus a short screen recording of adding a section.

---

## Show HN

**Title:** Show HN: Tapas UI – free launch-page sections for shadcn/ui that actually work

**Text:**
I built a set of landing-page sections for Next.js and shadcn/ui where the
working parts are done: the waitlist form posts to your API route and works
without JavaScript, pricing buttons take a Stripe (or any) checkout link, and
each section is plain server-rendered HTML first, with an optional motion
version that follows reduced motion.

It's distributed as a shadcn registry, so `npx shadcn add <url>` copies the
code into your repo. There are 6 page templates, 3 fictional demo sites built
only from the sections, and a theme builder that maps OKLCH colors into sRGB and
adjusts lightness until text on the accent passes WCAG AA.

Site: https://tapasui.tahmid.space – Code (MIT): https://github.com/tahmidbintaslim/tapas-ui

Feedback on the API and on what's missing is very welcome.

---

## Reddit

**r/nextjs** (flair: Show & Tell) and **r/reactjs** (check the self-promotion rule; some weeks only allow it in the showoff thread):

**Title:** I made free shadcn/ui landing sections where the waitlist and pricing actually work

**Body:** Same as Show HN, shorter: what it is, one install line, the theme
builder, MIT. End with a question ("which section is missing for your launch?").

**r/shadcn**, **r/SideProject**, **r/webdev** (Showoff Saturday only).

---

## X / LinkedIn

**Post 1 (with home screenshot):**
Launch pages that actually work.
60 free sections for Next.js + shadcn/ui: the waitlist stores emails, pricing
takes a checkout link, every section is accessible and uses your theme.
MIT. Copy them in with the shadcn CLI.
https://tapasui.tahmid.space

**Post 2 (theme builder GIF):** Pick an accent, see real sections in your theme,
copy one globals.css. It adjusts lightness so text on your accent always passes
WCAG AA. https://tapasui.tahmid.space/themes

**Post 3 (code):** `npx shadcn@latest add https://tapasui.tahmid.space/r/pricing-table.json`
Monthly/yearly switch that works without JavaScript.

---

## Listings to submit (one-time, free)

Each is a pull request or form you submit; follow each list's own rules.

- shadcn's registry directory (community registries on ui.shadcn.com)
- awesome-shadcn-ui and similar curated lists on GitHub
- Tailwind / shadcn component directories that accept submissions
- Dev newsletters with "show us your project" sections (submit once, after PH)

---

## After launch

- Reply to every comment the same day; turn requests into GitHub issues.
- Add a "What's new" post to the changelog with whatever ships from feedback.
- Never claim numbers we don't have; post real ones (npm downloads, stars) only
  once they exist.
