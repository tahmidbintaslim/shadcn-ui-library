import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { getStarCount } from "./github-stars";
import { StarButton } from "./star-button";
import { CONTRIBUTING_URL, GITHUB_URL, GOOD_FIRST_ISSUES_URL } from "./links";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Sections", href: "/docs/sections" },
      { label: "Templates", href: "/templates" },
      { label: "Theme builder", href: "/themes" },
      { label: "Hero", href: "/docs/sections/hero" },
      { label: "Pricing card", href: "/docs/sections/pricing-card" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Introduction", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Theming", href: "/docs/theming" },
      { label: "Storybook", href: "/storybook/index.html" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/docs/faq" },
      { label: "Support", href: "/docs/support" },
      { label: "Changelog", href: "/docs/changelog" },
      { label: "Privacy", href: "/docs/privacy" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: GITHUB_URL },
      { label: "Contributing", href: CONTRIBUTING_URL },
      { label: "Good first issues", href: GOOD_FIRST_ISSUES_URL },
    ],
  },
];

const linkClass =
  "[@media(pointer:coarse)]:inline-block [@media(pointer:coarse)]:py-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export async function SiteFooter() {
  const stars = await getStarCount();
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-14 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <div className="max-w-xs space-y-3">
          <p className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <BrandMark />
            Tapas UI
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Launch pages that actually work. MIT licensed. Built by Tahmid Bin Taslim.
          </p>
          <StarButton count={stars} />
        </div>
        <nav aria-label="Site footer" className="grid grid-cols-2 gap-10 sm:gap-x-16 lg:grid-cols-4 lg:gap-12">
          {COLUMNS.map((column) => (
            <div key={column.title} className="space-y-3">
              <h2 className="text-[13px] font-semibold">{column.title}</h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {/* Storybook and GitHub are not Next routes, so they get a plain link. */}
                    {link.href.startsWith("/docs") || link.href.startsWith("/templates") || link.href === "/themes" ? (
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
