# Handover

Everything you need to run Tapas UI without the person or agent who built it. Updated 2026-12-18.

## What it is

Free, MIT-licensed shadcn/Next.js landing sections: 60 sections (57 with a motion version), 6 page
templates and 3 fictional demo sites. Read `PRODUCT.md` (audience, what not to claim) and
`CONTRIBUTING.md` (section rules) first.

## Where things live

| Thing | Where |
| --- | --- |
| Code | github.com/tahmidbintaslim/tapas-ui, branch `main` (protected; changes go through PRs) |
| Website | https://tapasui.tahmid.space, deployed by Vercel from `main` (previews on every PR) |
| Registry | `https://tapasui.tahmid.space/r/<name>.json`, built by `shadcn build` from `registry.json` |
| npm | `@tapas-ui/cli` (`packages/tapasui`), latest 0.1.1 |
| Storybook | https://tapasui.tahmid.space/storybook, visual tests on Chromatic |
| Design | Figma file https://www.figma.com/design/gAmq9l9IOIKCbvxlWwGX4o |
| Launch | Product Hunt launch 1347435 (product `tapas-ui`), copy in `docs/launch-kit.md` |
| Plan | `docs/masterplan.md` (roadmap and status) |

## Design system

- Source of truth is code: the shadcn tokens in `src/app/globals.css` (light under `:root, .light`,
  dark under `.dark`), radius `--radius: 0.625rem`, fonts Geist and Geist Mono.
- Figma mirrors it on the **Design system** page: variable collection `Tapas / tokens` (37 colors
  with Light and Dark modes, `radius/sm|md|lg|xl`, each with its CSS `var()` as code syntax) and text
  styles `Tapas/Display` … `Tapas/Code`. **Site screens — Dec 2026** holds full-page captures of `main`
  (home desktop and mobile, docs, templates, Ledgerline demo). The pages **Tapas UI — Landing** and **Docs layouts** hold the
  site screens; Storybook stories link to them through `parameters.design`.
- Sections use shadcn tokens only. `brand`, `saffron`, `paprika` and `olive` are site-only.
- When a token changes in `globals.css`, update the Figma variable by hand (no sync is set up).

## Day-to-day

```bash
pnpm install
pnpm dev          # site on :3000
pnpm storybook    # stories on :6006, plus the Storybook MCP server at /mcp
pnpm lint && pnpm typecheck && pnpm test && pnpm build   # what CI runs
```

Add a section: plain file + optional `-motion.tsx`, entry in `registry.json` with every imported
package in `dependencies`, docs entry, stories. See `CONTRIBUTING.md`.

## CI and releases

| Workflow | What it does |
| --- | --- |
| `ci.yml` | lint, typecheck, tests, build on every PR |
| `chromatic.yml` | publishes Storybook to Chromatic (needs `CHROMATIC_PROJECT_TOKEN`) |
| `publish-tapasui.yml` | manual: publishes `@tapas-ui/cli` with provenance, tags `tapasui-vX.Y.Z` and makes a GitHub release; skips if the version exists (needs `NPM_TOKEN`) |
| `repo-settings.yml` | applies the About box, website and topics (needs `PAT`) |

To release the CLI: bump `packages/tapasui/package.json`, merge, then run **Publish tapasui** from the
Actions tab.

## Secrets and environment (names only)

- GitHub Actions secrets: `PAT`, `NPM_TOKEN`, `CHROMATIC_PROJECT_TOKEN`.
- Vercel env: `RESEND_API_KEY`, `RESEND_SEGMENT_ID` (demo waitlist route adds emails to a Resend
  segment), `NEXT_PUBLIC_SENTRY_DSN`, `NEXT_PUBLIC_CLARITY_PROJECT_ID` (both optional).
- Rotate any token that was ever shared in a chat or a ticket.

## Open items

1. Accept the Chromatic baselines once (Chromatic project setup page).
2. Stripe: the only links are **test** Payment Links on the fictional demo sites. Going live needs a
   real product and price first (masterplan phase 3, Pro kit). Never take live payments for the
   fictional demo products.
3. Dependabot alerts left open: glob, minimatch, css-what, elliptic (dev-only or no fix without a
   major transitive jump).
4. Not tested on real Safari or iPhone; the automated QA ran in Chromium (desktop 1366 px, mobile
   390 px, axe light and dark).

## Rules that keep it honest

No invented customers, star counts, prices or benchmarks; sample content stays fictional and labelled.
No secrets in the repo. Every section respects reduced motion and passes axe.
