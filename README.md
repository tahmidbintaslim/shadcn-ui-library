<div align="center">
  <a href="https://tapas.tahmid.space"><img src="src/app/icon.svg" alt="" width="72" height="72"></a>
  <h1>Tapas UI</h1>
  <p><strong>Launch pages that actually work.</strong></p>
  <p>
    <a href="https://tapas.tahmid.space">Website</a> ·
    <a href="https://tapas.tahmid.space/docs/sections">Sections</a> ·
    <a href="https://tapas.tahmid.space/templates">Templates</a> ·
    <a href="https://tapas.tahmid.space/themes">Theme builder</a> ·
    <a href="https://tapas.tahmid.space/storybook">Storybook</a> ·
    <a href="https://www.npmjs.com/package/@tapas-ui/cli">npm CLI</a>
  </p>
</div>

Free waitlist, pricing and checkout sections
for Next.js, wired up and ready to ship. Built with React, TypeScript and
Tailwind CSS on top of [shadcn/ui](https://ui.shadcn.com/). The forms store
emails, the pricing buttons take a checkout link, and every section is
accessible and uses your theme.

[![CI](https://github.com/tahmidbintaslim/tapas-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tahmidbintaslim/tapas-ui/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@tapas-ui/cli?label=%40tapas-ui%2Fcli&logo=npm)](https://www.npmjs.com/package/@tapas-ui/cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Website](https://img.shields.io/badge/site-tapas.tahmid.space-f5a524)](https://tapas.tahmid.space)
[![Storybook](https://img.shields.io/badge/Storybook-live-ff4785?logo=storybook&logoColor=white)](https://tapas.tahmid.space/storybook)
[![Chromatic](https://img.shields.io/badge/Chromatic-main-fc521f?logo=chromatic&logoColor=white)](https://main--6ae99ca63f1c63e2827218f8.chromatic.com)
![Next.js 16.4](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

60 copy-paste sections (heroes, pricing, proof, features, effects, product
story, navigation and cards), almost all with an optional motion version, plus
6 free page templates and 3 working demo sites.
Each one installs with the shadcn CLI and lands in your repo as code you own.

![Tapas UI home page in the dark theme: the headline "Launch pages that actually work.", an install command and a working waitlist form](docs/images/home-dark.png)

| Theme builder | A section's docs page |
| --- | --- |
| ![Theme builder: accent, neutrals and radius controls beside real Tapas sections in a blue theme, with contrast checks](docs/images/theme-builder-light.png) | ![Docs page for the pricing table: install command, copy buttons, theme swatches and a live preview of three pricing tiers](docs/images/section-docs-dark.png) |

## Quick start

In a project that already has [shadcn/ui](https://ui.shadcn.com/docs/installation):

```bash
npx shadcn@latest add https://tapas.tahmid.space/r/hero-waitlist.json
```

- **Short names:** add `"registries": { "@tapas": "https://tapas.tahmid.space/r/{name}.json" }`
  to `components.json`, then `npx shadcn@latest add @tapas/pricing-table`.
- **AI agents:** every section page has *Copy AI prompt* and *Copy MCP install*
  buttons for Claude Code, Cursor or any agent that runs the shadcn MCP server.
  See [CLI & AI agents](https://tapas.tahmid.space/docs/cli).
- **Your colors:** sections read your shadcn CSS variables. Pick an accent,
  neutrals and radius in the [theme builder](https://tapas.tahmid.space/themes)
  and paste the CSS into `globals.css`; [Colors](https://tapas.tahmid.space/docs/colors)
  lists every variable and where sections use it.
- **npm CLI:** [`@tapas-ui/cli`](https://www.npmjs.com/package/@tapas-ui/cli)
  wraps the shadcn CLI. In your shadcn project, run
  `npx @tapas-ui/cli add hero-waitlist pricing-table` (add `--motion` for
  motion versions), or `npx @tapas-ui/cli list` to browse the catalog.

## Status

- Live at https://tapas.tahmid.space, deployed on Vercel from `main`.
  Sections install from the site's shadcn registry, directly with shadcn or
  through [the Tapas npm CLI](https://www.npmjs.com/package/@tapas-ui/cli).
- CI runs lint, typecheck, unit tests and a production build on every push and
  pull request to `main`.
- Checked with axe on every Storybook story and on key site pages in light
  and dark, and on phones in Chromium and WebKit (Safari's engine). Not yet tested
  with screen readers or on real iOS devices.

## Accessibility

What every section aims for; the details per section are on its docs page and
in [Accessibility](https://tapas.tahmid.space/docs/accessibility).

- Semantic HTML first: real headings, lists, tables, `<details>` and forms
  that work without JavaScript.
- Text meets WCAG AA contrast in light and dark with the default theme, and
  the theme builder keeps it there for any accent you pick.
- Motion versions follow the visitor's reduced-motion setting, never hide
  content before it animates, and anything moving for more than five seconds
  has a visible pause button.
- Buttons and controls are 44px tall on touch screens; inline and footer
  links are at least 24px.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router, every page prerendered as static HTML) |
| UI | React 19, shadcn/ui primitives (new-york style), Radix UI Slot and Tabs |
| Styling | Tailwind CSS 4, `tailwind-merge`, `class-variance-authority`, `next-themes` |
| Icons and motion | lucide-react, [`motion`](https://motion.dev) (motion versions only) |
| Tests | Vitest 5, Testing Library, jsdom |
| Tooling | TypeScript 5 (strict), ESLint 9 with `eslint-config-next`, pnpm 10 |

## How it fits together

- `src/components/custom/<name>/` holds each section: the plain component (a
  server component, CSS only), an optional `<name>-motion.tsx` client version
  with the same props, tests and Storybook stories.
- `src/components/templates/<name>/` holds the page templates, built only from
  sections and driven by one `content` prop.
- `registry.json` lists every section and template for the shadcn CLI;
  `pnpm build` turns it into `public/r/`, served at `/r/<name>.json`.
- `src/app/docs/` is the docs site: guides plus one page per section with a
  live preview, the source, install commands, props and accessibility notes.
- `src/app/themes/` is the theme builder; its color math lives in
  `src/app/themes/_lib/theme.ts` and is tested for contrast and sRGB gamut.
- `src/app/examples/` holds the three fictional demo sites (Ledgerline,
  Patchnote, Stackwise), built only from Tapas sections.
- Colors come from the shadcn CSS variables in `src/app/globals.css`, plus
  `--success`. The site's own `--brand`, `--saffron`, `--paprika` and `--olive`
  never appear in sections.

## Architecture

![Tapas UI architecture](docs/architecture.svg)

The source is `docs/architecture.excalidraw` (open it at [excalidraw.com](https://excalidraw.com)).

## Getting started

### Prerequisites

- Node.js 22 (22.22.2 or later), 24 (24.15 or later), or 26 and later (CI
  uses Node 22). This is the `engines` range in `package.json`, set by jsdom 31.
  Vitest 5 does not run on Node 20, which reached end of life in April 2026, or
  on Node 23 and 25.
- pnpm 10.34.6. The version is pinned in `package.json`, and
  `corepack enable` installs it for you.

### Install and run

```bash
git clone https://github.com/tahmidbintaslim/tapas-ui.git
cd tapas-ui
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Then open the URL that `pnpm dev` prints (http://localhost:3000 by default).

The site needs no environment variables; `.env.example` lists the optional
ones. The demo sites' waitlist forms store emails only when `RESEND_API_KEY` and
`RESEND_SEGMENT_ID` are set (see [Deployment](#deployment)); without them they
run in demo mode. To opt
out of Next.js telemetry, set `NEXT_TELEMETRY_DISABLED=1`.

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server with Turbopack |
| `pnpm storybook` | Start Storybook on port 6006 |
| `pnpm build-storybook` | Build Storybook into `public/storybook/` |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run the TypeScript compiler without emitting files |
| `pnpm test` | Run the unit tests once with Vitest |
| `pnpm build` | Build the registry, Storybook and the site for production |
| `pnpm start` | Serve the production build |

CI runs `pnpm install --frozen-lockfile`, `lint`, `typecheck`, `test` and
`build`, in that order. Run the same before you open a pull request.

## Storybook

Every section has stories with light and dark themes, at
[tapas.tahmid.space/storybook](https://tapas.tahmid.space/storybook).

- **Design panel:** stories link to their frames in the
  [website Figma file](https://www.figma.com/design/gAmq9l9IOIKCbvxlWwGX4o)
  through `@storybook/addon-designs` (`parameters.design`).
- **Accessibility panel:** axe runs on every story and fails on violations.
- **Storybook MCP:** `pnpm storybook` also serves an MCP server at
  `http://localhost:6006/mcp` (`@storybook/addon-mcp`). It lists components,
  their docs and stories for AI agents; `.mcp.json` registers it for Claude Code.
- **Chromatic:** `.github/workflows/chromatic.yml` publishes Storybook to
  Chromatic on every push and pull request for visual review. The `main`
  Storybook stays at https://main--6ae99ca63f1c63e2827218f8.chromatic.com, and
  its MCP server (`/mcp` on the same host) is registered in `.mcp.json` as
  `storybook-chromatic`, so agents get component docs without a local Storybook.

## Use with AI tools

`.mcp.json` registers two Storybook MCP servers for Claude Code, so an agent can look up components, props and stories instead of guessing them:

- `storybook`: `http://localhost:6006/mcp`, while `pnpm storybook` runs.
- `storybook-chromatic`: the Storybook published from `main` on Chromatic, with no local server needed.

Every section page also has *Copy AI prompt* and *Copy MCP install* buttons for agents that run the shadcn MCP server. [CLAUDE.md](CLAUDE.md) lists the rules an agent follows in this repo.

## Heroes

Eleven heroes, each in a **plain** version (CSS only, renders as a server component,
no extra packages) and a **motion** version (a client component built on
[`motion`](https://motion.dev)). Preview them at
[tapas.tahmid.space/docs/sections](https://tapas.tahmid.space/docs/sections).

| Hero | What it does | Plain | Motion |
| --- | --- | --- | --- |
| `hero` | Centered headline, badge and two links | `npx shadcn@latest add https://tapas.tahmid.space/r/hero.json` | `…/r/hero-motion.json` |
| `hero-split` | Copy beside your product image or component | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-split.json` | `…/r/hero-split-motion.json` |
| `hero-command` | Built around one copyable command | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-command.json` | `…/r/hero-command-motion.json` |
| `hero-spotlight` | Grid canvas with a glow in your primary color | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-spotlight.json` | `…/r/hero-spotlight-motion.json` |
| `hero-showcase` | Headline over a framed live component | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-showcase.json` | `…/r/hero-showcase-motion.json` |
| `hero-waitlist` | Email signup that works without JavaScript | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-waitlist.json` | `…/r/hero-waitlist-motion.json` |
| `hero-marquee` | Headline over an endless logo row | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-marquee.json` | `…/r/hero-marquee-motion.json` |
| `hero-video` | Poster and video that never autoplays | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-video.json` | `…/r/hero-video-motion.json` |
| `hero-theme-cycle` | The whole hero cycles through color themes | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-theme-cycle.json` | `…/r/hero-theme-cycle-motion.json` |
| `hero-plates` | Sections stack into a page as you scroll | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-plates.json` | `…/r/hero-plates-motion.json` |
| `hero-shader` | WebGL gradient in your primary color, with a CSS fallback and a pause button | `npx shadcn@latest add https://tapas.tahmid.space/r/hero-shader.json` | `…/r/hero-shader-motion.json` |

### Plain and motion

- Both versions take the same props. Installing `<name>-motion` also installs
  `<name>` and the `motion` package.
- Motion versions follow the visitor's reduced-motion setting and render the
  plain layout when it is on.
- Nothing is hidden before it animates: server HTML shows every heading, line
  and button, so the page reads fine before JavaScript loads.
- Anything that moves on its own (the marquee, the theme cycle) has a visible
  pause button and stops on hover and keyboard focus.

## Sections

60 sections: 11 heroes (above), 43 landing blocks and 6 cards. 57 of them also come in a motion version.
Each installs with `npx shadcn@latest add https://tapas.tahmid.space/r/<name>.json`
(add `-motion` for the motion version). Live previews, props and notes are at
[tapas.tahmid.space/docs/sections](https://tapas.tahmid.space/docs/sections).

### Marketing

| Section | What it does | Motion |
| --- | --- | --- |
| `pricing-table` | Pricing tiers with a monthly/yearly switch that works without JavaScript. | yes |
| `comparison-table` | Feature-by-plan table with row headers that scrolls inside its own box on phones. | yes |
| `cta-banner` | Full-width call-to-action band with a heading, text and one button. | yes |
| `cta-split` | Call-to-action band with your product image or component beside the copy. | yes |
| `newsletter` | Newsletter signup band; a plain HTML form that works without JavaScript. | yes |

### Proof

| Section | What it does | Motion |
| --- | --- | --- |
| `logo-cloud` | A 'trusted by' strip of logos or company names. | yes |
| `testimonials-wall` | A masonry wall of short testimonials. | yes |
| `testimonial-highlight` | One large, centered quote for a single strong testimonial. | yes |
| `stats-band` | A band of big numbers with labels. | yes |
| `social-proof` | Avatar stack, optional star rating and one line of text. | yes |

### Features

| Section | What it does | Motion |
| --- | --- | --- |
| `feature-grid` | A grid of features with icons, in 2 to 4 columns. | yes |
| `feature-rows` | Feature rows with media on alternating sides. | yes |
| `bento-grid` | Feature grid with tiles of mixed sizes that stack on phones. | yes |
| `steps` | Numbered how-it-works steps as an ordered list. | yes |
| `integrations-grid` | A grid of integrations or tools, each optionally linking to its page. | yes |

### Company

| Section | What it does | Motion |
| --- | --- | --- |
| `team` | The people behind the product: photo or initials, role, bio and links. | yes |
| `blog-grid` | A grid of recent posts built from the blog card, with a view-all link. | yes |
| `changelog` | Dated release notes with versions, newest first. | yes |
| `faq` | Accordion-style FAQ built on native details and summary. | yes |
| `faq-two-column` | FAQ with an intro column and contact link beside the questions. | yes |
| `contact` | Contact form beside your contact details; works without JavaScript. | plain only |

### Navigation & utility

| Section | What it does | Motion |
| --- | --- | --- |
| `navbar` | Top navigation with a brand, links and an action; links fold into a no-JS menu on phones. | yes |
| `navbar-floating` | A pill-shaped navbar floating over the page; links fold into a no-JS menu on phones. | yes |
| `announcement-bar` | A slim, optionally dismissible bar above the navbar for one announcement. | yes |
| `footer` | Site footer with a brand name, link columns and a small-print line. | plain only |
| `footer-simple` | A one-row footer with brand, a few links and small print. | plain only |
| `not-found` | A friendly 404 section with a link home and optional helpful links. | yes |
| `coming-soon` | Pre-launch section: what's coming, the launch date if known, and a notify form. | yes |

### Proof and conversion

| Section | What it does | Motion |
| --- | --- | --- |
| `number-ticker` | A row of big numbers in one panel, with labels. | yes |
| `logo-velocity` | A wrapped row of logos or names. | yes |
| `testimonial-stack` | Testimonial quotes in a grid. | yes |
| `price-morph` | Pricing tiers with a monthly/yearly switch that works without JavaScript, and a save badge on yearly. | yes |
| `launch-countdown` | A pre-launch section with the launch date and a slot for your waitlist form. | yes |

### Effects

| Section | What it does | Motion |
| --- | --- | --- |
| `spotlight-cards` | A grid of feature cards with a gradient hairline border. | yes |
| `beam-border` | A call-to-action panel with a gradient hairline border. | yes |
| `text-reveal` | A large statement paragraph. | yes |
| `dot-field` | Hero on a dot grid drawn with one CSS gradient. | yes |
| `magnetic-cta` | A call-to-action band with one large pill button. | yes |

### Product story

| Section | What it does | Motion |
| --- | --- | --- |
| `sticky-showcase` | A product story in steps, each with its media beside it. | yes |
| `terminal-demo` | A terminal window with a transcript of commands and their output. | yes |
| `device-frame` | A browser window or phone frame around any content, with a soft layered shadow. | yes |
| `compare-slider` | Before and after, side by side and labelled; works without JavaScript. | yes |
| `flow-beams` | A how-it-works diagram: icon nodes joined by drawn connectors. | yes |

### Cards

| Card | What it does | Motion |
| --- | --- | --- |
| `interactive-card` | Title, description, optional badge, custom content and an action button. | yes |
| `pricing-card` | Plan name, price, included and excluded features, and a call to action. | yes |
| `statistics-card` | A metric with an optional icon and an up, down or flat percentage change. | yes |
| `testimonial-card` | A quote with author, role, company, optional avatar and a star rating. Uses next/image. | yes |
| `feature-card` | An icon, title, description, optional badge and call to action, vertical or horizontal. | yes |
| `blog-card` | Title, excerpt, author, date, read time, category and cover image in three layouts. Uses next/image. | yes |

```tsx
import { Faq } from "@/components/custom/faq";

<Faq items={[{ question: "Is there a free plan?", answer: "Yes, for one project." }]} />;
```

Plain sections render from server components. All of them follow your shadcn
theme, so they work in light and dark mode.

## Templates

6 free page templates built only from Tapas sections, each in a plain and
a motion version. Browse them at
[tapas.tahmid.space/templates](https://tapas.tahmid.space/templates).

| Template | Page | Plain | Motion |
| --- | --- | --- | --- |
| Template: SaaS landing page | A full SaaS landing page: split hero, logos, features, stats, testimonials, pricing, FAQ and CTA. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-saas.json` | `…/r/template-saas-motion.json` |
| Template: Waitlist page | A pre-launch page: floating navbar, waitlist hero, social proof, feature rows and FAQ. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-waitlist.json` | `…/r/template-waitlist-motion.json` |
| Template: AI product page | An AI product page: announcement bar, spotlight hero, steps, integrations, comparison and pricing. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-ai.json` | `…/r/template-ai-motion.json` |
| Template: Pricing page | A pricing page: short hero, pricing table, plan comparison, FAQ and CTA. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-pricing.json` | `…/r/template-pricing-motion.json` |
| Template: Changelog page | A changelog page: hero, dated release notes, recent blog posts and an email signup. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-changelog.json` | `…/r/template-changelog-motion.json` |
| Template: Mobile app page | A mobile app landing page: floating navbar, split hero with a phone shot, feature rows, testimonials and CTA. Plain sections, no animation library. | `npx shadcn@latest add https://tapas.tahmid.space/r/template-mobile-app.json` | `…/r/template-mobile-app-motion.json` |

A template installs into `components/templates/<name>/` along with every
section it uses. Pass your copy through one `content` prop; anything you leave
out keeps the sample text, which is fictional and labelled as such:

```tsx
import { SaasTemplate } from "@/components/templates/saas/saas";

export default function Page() {
  return <SaasTemplate content={{ brand: { name: "Your product" }, hero: { title: "Your headline" } }} />;
}
```

## Usage

Every section's props, examples and notes are on its docs page, for example
[pricing table](https://tapas.tahmid.space/docs/sections/pricing-table).
Two things worth knowing up front:

- Each section takes a `className` merged onto its root with `tailwind-merge`,
  and passes any other attribute (`id`, `aria-*`, `data-*`, `ref`) to the root.
- The testimonial and blog cards use `next/image`, so they need Next.js; their
  images must be in `public/` or allowed in `images.remotePatterns`.

## Deployment

The demo is deployed on Vercel (project `tapas-ui`) through Vercel's
GitHub integration: pushes to `main` update https://tapas.tahmid.space
and each pull request gets a preview URL (it needs a Vercel login with access
to the project). Vercel detects Next.js and runs
`pnpm install` and `pnpm build`. All environment variables are optional:

- `RESEND_API_KEY` and `RESEND_SEGMENT_ID`, used by the demo sites' waitlist
  route; without them the route still answers, it just stores nothing.
- `NEXT_PUBLIC_SENTRY_DSN`: Sentry (`@sentry/react`, browser only) error
  monitoring and 10% tracing for the docs site, production builds only
  (`src/instrumentation-client.ts`). Unset, Sentry never starts. Sections and
  templates in the registry never import it.
- `NEXT_PUBLIC_CLARITY_PROJECT_ID`: Microsoft Clarity, production builds only,
  loaded after the page finishes loading. Unset, no script loads.

To run the production build anywhere else:

```bash
pnpm build
pnpm start
```

## Project structure

```
.
├── .github/workflows/       # CI, Chromatic, npm publish for the CLI
├── .storybook/              # Storybook config (Next.js, a11y, themes)
├── docs/images/             # README screenshots
├── packages/tapasui/        # The npm CLI (@tapas-ui/cli; bin: tapasui)
├── public/demo/             # Sample images used by previews
├── registry.json            # shadcn registry: every section and template
├── src/
│   ├── app/
│   │   ├── _landing/        # Home page parts
│   │   ├── _site/           # Header, footer, links, section list
│   │   ├── docs/            # Docs pages and per-section content
│   │   ├── examples/        # Three fictional demo sites
│   │   ├── templates/       # Template previews
│   │   ├── themes/          # Theme builder and its color math
│   │   └── globals.css      # Theme variables and Tailwind setup
│   ├── components/
│   │   ├── custom/          # Sections, with tests and stories
│   │   ├── templates/       # Page templates built from sections
│   │   └── ui/              # shadcn/ui primitives
│   └── lib/utils.ts         # cn() class name helper
└── vitest.config.mts        # Test setup
```

## Handover

See [docs/handover.md](docs/handover.md) for accounts, CI, secrets, the Figma design system and open items.

## Roadmap

- Test the sections with VoiceOver and NVDA, and on real iOS devices.
- Tapas Pro: premium templates and sections (planned, not started).

## Contributing

If Tapas UI saves you time, a star on GitHub helps other people find it. Want to help? See the [good first issues](https://github.com/tahmidbintaslim/tapas-ui/labels/good%20first%20issue) and [help wanted](https://github.com/tahmidbintaslim/tapas-ui/labels/help%20wanted).

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md)
and the [Code of Conduct](CODE_OF_CONDUCT.md); report security issues privately
as described in [SECURITY.md](SECURITY.md).

## License

MIT, see [LICENSE](LICENSE). The shadcn/ui code in this repository is also MIT
licensed; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the primitives, theme variables and
  registry these sections are built on
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons
- [Next.js](https://nextjs.org/) for the framework
