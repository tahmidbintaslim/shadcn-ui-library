# Tapas UI launch kit

> Product Hunt launch kit: plan, social posts and marketing copy. Copied on Dec 15, 2026 from the working doc (https://claude.ai/artifact/2BSDntX3Sm2LvvVtNPPd2q), which may be newer. Drafts only: nothing here has been posted.
> This repo also has `docs/launch-kit.md` with earlier launch copy; this kit is the Product Hunt plan for December.

Schedule verified Dec 16, 2026 · Product Hunt launch: Saturday, Dec 19 at 3:01 PM Bangkok (8:01 AM UTC / 12:01 AM Pacific). The Product Hunt day ends Sunday, Dec 20 at 2:59 PM Bangkok.

Nothing here has been posted or sent. Every post below is a draft for you to edit.

## Fix before launch

- **Website stats:** the numbers block on tapasui.tahmid.space reads "6060" and "66" when fetched, which looks like 60 and 6 shown twice. Checked Dec 14 in the code: each number is written once for screen readers and once as the animated digits, so the page looks right and nothing needs fixing.
- **X handle:** the Product Hunt listing has no X handle. Add one if you have an account.
- **Video (optional):** a 30 second recording of building a waitlist page from three sections would show the product best.

## Launch-day plan (Bangkok time)

### Friday, Dec 18

- Prepare the Tapas UI drafts and assets. Sorbet UI and Tapas UI go live together on Saturday; don't reuse an earlier Sorbet thank-you or teaser as a handoff.
- Reuse your Sorbet contact list, and add people who build landing pages or side projects.

### Saturday, Dec 19

- **2:45 PM:** be ready with posts open.
- **3:01 PM, live:** Check both Tapas UI and Sorbet UI on Product Hunt. Verify the maker comments and links, then paste each product's own live link into its drafts.
- **3:20 PM:** Post Tapas UI on LinkedIn and X after the Sorbet UI posts at 3:05 PM. Send Tapas-specific personal messages only where relevant.
- **3:30 PM to 6 PM:** Sweep Product Hunt comments for both launches together.
- **8 PM to 9 PM:** Post the Tapas X follow-up at 8:20 PM, then do one shared comment sweep. Choose at most one optional launch-day community post for Tapas.
- **Before signing off:** Check both Product Hunt pages for unanswered comments.

### Sunday, Dec 20

- **7 AM to 9 AM:** catch up on comments.
- **Evening:** Post the Tapas UI thank-you after the Product Hunt day closes at 2:59 PM. UML Studio goes live at 3:01 PM.

### The week after

- Add the Product Hunt badge to the README and site.
- If using r/webdev Showoff Saturday, choose Tapas UI for the Dec 19 slot; don't post both Tapas and Sorbet there.
- Since Tapas UI installs through the shadcn MCP server, mention it in shadcn community spaces where self-promotion is allowed.

## Social posts

### LinkedIn launch post (Saturday, Dec 19 at 3:20 PM)

Tapas UI is live on Product Hunt today.

Every time I shipped a side project, I rebuilt the same launch page: a waitlist that actually saves emails, pricing that links to checkout, a FAQ, some proof. Tapas UI is that work, done once.

• 60 copy-paste sections for Next.js and shadcn/ui, most with an optional motion version that respects reduced motion • 6 page templates, from waitlist to pricing to changelog • A theme builder that keeps text on your accent color readable (WCAG AA) • Installs with the shadcn CLI, so the code lands in your repo and uses your theme

Free, MIT licensed, no account. Which section is missing for your next launch? \[Product Hunt link\]

\#nextjs #shadcn #opensource #producthunt

Image: a full waitlist page built only from Tapas sections.

### X thread (Saturday, Dec 19 at 3:20 PM)

1. Tapas UI is live on Product Hunt: 60 launch-page sections for Next.js and shadcn/ui. \[Product Hunt link\] (attach a page screenshot)
2. I kept rebuilding the same page for every side project: waitlist, pricing, FAQ, proof. So I built it once.
3. 60 sections, 6 page templates and 3 demo sites built only from those sections. Most sections have a motion version that respects reduced motion.
4. One command and the source is in your repo, styled by the theme you already use: npx shadcn@latest add, or npx @tapas-ui/cli add hero-waitlist.
5. Free, MIT, no account. Tell me which section you need next.

### X follow-up (Saturday, Dec 19 at 8:20 PM)

Shipping something in January? Tapas UI gives you a working launch page for Next.js and shadcn/ui, waitlist included. It's on Product Hunt today. \[Product Hunt link\]

### Personal message

Hey \[name\], I'm launching Tapas UI on Product Hunt today: free launch-page sections for Next.js and shadcn/ui. If you build side projects, I'd love your honest take in the comments: \[Product Hunt link\]. Thanks either way.

### Reddit, r/nextjs (optional)

Check the subreddit's self-promotion rules first, and link GitHub.

Title: I open-sourced 60 launch-page sections for Next.js and shadcn/ui

Body: I got tired of rebuilding waitlists, pricing tables and FAQs for each side project, so I made them once. Tapas UI has 60 sections and 6 page templates that install with the shadcn CLI, so the code lives in your repo and follows your theme. Most sections have a motion version that respects reduced motion. MIT, no account. What section would you add? GitHub: github.com/tahmidbintaslim/tapas-ui

### Thank-you post (Sunday, Dec 20 evening)

Tapas UI's Product Hunt day is done. Thank you to everyone who tried a section or told me what's missing. \[Top request from comments\] is next on my list.

### Replies you may need on Product Hunt

- **How is it different from shadcn/ui blocks?** Tapas UI is focused on launch pages: waitlists that save emails, pricing that links to checkout, FAQ and proof sections, plus full page templates.
- **Does it work with my theme?** Yes. Sections install into your repo with the shadcn CLI and use the theme you already have.
- **Do I need an account?** No, it's free and MIT.

## Marketing kit

### One-liner

Launch-page sections for Next.js and shadcn/ui.

### Short description (under 260 characters)

Tapas UI gives you 60 copy-paste launch-page sections and 6 page templates for Next.js and shadcn/ui. Preview in the browser, add with the shadcn CLI, and style with your own theme. Free and MIT.

### Long description

Tapas UI gives you 60 copy-paste sections and six page templates for Next.js and shadcn/ui. Start with a waitlist, a pricing table or a hero. Preview it in the browser, then use the shadcn CLI to add the source to your project and style it with the theme you already use.

Most sections have an optional motion version that follows the reduced-motion setting. A theme builder keeps text on your accent color at WCAG AA contrast. Three fictional demo sites are built only from the sections, so you can see whole pages before you start. Tapas UI is MIT licensed and needs no account.

### Key features

- 60 sections, most with an optional motion version
- 6 page templates: SaaS, Waitlist, AI, Pricing, Changelog, Mobile app
- 3 demo sites built only from the sections
- Theme builder with WCAG AA text contrast
- Installs with the shadcn CLI or the shadcn MCP server

### Who it's for

Indie makers and developers on Next.js and shadcn/ui who need a working launch page fast.

### Install

npx @tapas-ui/cli add hero-waitlist (or the shadcn CLI command shown on each section)

### Links

- Website: tapasui.tahmid.space
- GitHub: github.com/tahmidbintaslim/tapas-ui
- npm: npmjs.com/package/@tapas-ui/cli
- Product Hunt: add the page link once it's live

### Visuals

- **Have:** Product Hunt thumbnail and 3 gallery images (1270 by 760).
- **Make:** one full waitlist page screenshot, square for LinkedIn and wide for X.
- **Make:** short GIF of the CLI adding a section and the page updating.
