# @tapas-ui/cli

Add [Tapas UI](https://tapas.tahmid.space) sections to a project that uses
[shadcn/ui](https://ui.shadcn.com). Tapas UI is a free set of launch-page
sections for Next.js: waitlist forms that store emails, pricing that takes a
checkout link, heroes, proof and more, each in a plain and a motion version.

```bash
npx @tapas-ui/cli add hero-waitlist pricing-table
npx @tapas-ui/cli add faq --motion
npx @tapas-ui/cli list
```

`add` runs `npx shadcn@4.24.1 add https://tapas.tahmid.space/r/<section>.json`
for each section, so the code lands in your repo as files you own and the
shadcn CLI installs what they need. Any other flag (`-y`, `--cwd`,
`--overwrite`) goes straight to shadcn.

| Command | What it does |
| --- | --- |
| `add <section...>` | Install one or more sections |
| `add <section...> --motion` | Install the motion version of each |
| `list` | Every section with a one-line description; `--json` for scripts |

Previews, props and accessibility notes for every section:
[tapas.tahmid.space/docs/sections](https://tapas.tahmid.space/docs/sections).
Pick colors with the [theme builder](https://tapas.tahmid.space/themes).

Needs Node.js 22 or later and a project already set up with shadcn/ui.

MIT licensed.
