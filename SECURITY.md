# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through a GitHub security advisory:
https://github.com/tahmidbintaslim/tapas-ui/security/advisories/new

Only the maintainer can see the report. Include what you found, where (file, route or
section), and the steps to reproduce it. You will get a reply on the advisory.

## Scope

- The npm CLI [`@tapas-ui/cli`](https://www.npmjs.com/package/@tapas-ui/cli) (`packages/tapasui`).
- The sections and templates installed from the registry (`registry.json`, `src/components/**`).
- The site at https://tapas.tahmid.space, including the demo sites' waitlist routes
  (`src/app/examples/**/api/waitlist`).

Copied sections become your code: once installed, keeping them patched is up to your
project. Fixes land on `main` and in the registry, so re-running the install command picks
them up.

## Supported versions

Security fixes land on `main`. For the npm CLI, use the latest published version of `@tapas-ui/cli`.
