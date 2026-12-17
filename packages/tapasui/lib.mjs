// Pure helpers for the tapasui CLI, kept apart from bin.mjs so they can be tested.

export const REGISTRY = "https://tapas.tahmid.space";
export const SHADCN_CLI = "shadcn@4.24.1";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Reads argv (without node and the script path).
 * @returns {{ command: "add", names: string[], motion: boolean, passthrough: string[] } | { command: "list", json: boolean } | { command: "help" | "version" }}
 */
export function parseArgs(argv) {
  const [command, ...rest] = argv;
  if (!command || command === "help" || command === "--help" || command === "-h") return { command: "help" };
  if (command === "--version" || command === "-v") return { command: "version" };
  if (command === "list") return { command: "list", json: rest.includes("--json") };
  if (command !== "add") throw new Error(`Unknown command "${command}". Run "npx @tapas-ui/cli help".`);

  const names = [];
  const passthrough = [];
  let motion = false;
  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];
    if (arg === "--motion") motion = true;
    else if (arg.startsWith("-")) {
      passthrough.push(arg);
      // Flags shadcn reads a value for.
      if (["--cwd", "-c", "--path", "-p"].includes(arg) && rest[i + 1] !== undefined) passthrough.push(rest[++i]);
    } else if (SLUG.test(arg)) names.push(arg);
    else throw new Error(`Not a section name: "${arg}". Names look like "hero-waitlist"; run "npx @tapas-ui/cli list".`);
  }
  if (names.length === 0) throw new Error('Name at least one section, e.g. "npx @tapas-ui/cli add hero-waitlist".');
  return { command: "add", names, motion, passthrough };
}

/** Arguments for `npx`, so the real install is done by the shadcn CLI. */
export function shadcnArgs({ names, motion, passthrough }) {
  const urls = names.map((n) => `${REGISTRY}/r/${motion && !n.endsWith("-motion") ? `${n}-motion` : n}.json`);
  return [SHADCN_CLI, "add", ...urls, ...passthrough];
}

// Registry items other sections install for themselves; not useful to add on their own.
const INTERNAL = new Set(["motion-lift"]);

/** One line per section; motion versions fold into their plain section. */
export function formatList(items) {
  const names = new Set(items.map((i) => i.name));
  const plain = items.filter((i) => !INTERNAL.has(i.name) && !(i.name.endsWith("-motion") && names.has(i.name.slice(0, -7))));
  const width = Math.max(...plain.map((i) => i.name.length));
  return plain
    .map((i) => `${i.name.padEnd(width)}  ${i.description ?? ""}${names.has(`${i.name}-motion`) ? " (+motion)" : ""}`)
    .join("\n");
}

export const HELP = `@tapas-ui/cli: add Tapas UI sections to your shadcn/ui project.

Usage
  npx @tapas-ui/cli add <section...> [--motion] [shadcn flags]
  npx @tapas-ui/cli list [--json]

Examples
  npx @tapas-ui/cli add hero-waitlist pricing-table
  npx @tapas-ui/cli add faq --motion -y

Sections and live previews: ${REGISTRY}/docs/sections
It runs "npx ${SHADCN_CLI} add ${REGISTRY}/r/<section>.json", so the code lands
in your repo as files you own.`;
