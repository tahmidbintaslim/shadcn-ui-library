import { pageMeta } from "@/app/_site/meta";
import { GITHUB_URL } from "../../_site/links";
import { A, DocsHeader, DocsPage, H2, P } from "../_ui";

export const metadata = pageMeta(
  "Privacy | Tapas UI",
  "What the Tapas UI website collects: cookie-free page views, error reports, session analytics, and demo waitlist emails.",
  "/docs/privacy",
);

// Each entry mirrors code in this repo: keep it in step when a service is added or removed.
const SERVICES: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "page-views",
    title: "Page views (Cloudflare Web Analytics)",
    body: (
      <P>
        Counts page views and page speed (Core Web Vitals). It sets no cookies and does not identify you. See{" "}
        <A href="https://www.cloudflare.com/web-analytics/">Cloudflare Web Analytics</A>.
      </P>
    ),
  },
  {
    id: "errors",
    title: "Error reports (Sentry)",
    body: (
      <P>
        When a page throws an error, Sentry receives the error, the page address and your browser type, plus timing for
        one in ten page loads. It is set not to collect cookies, request headers, query strings or user details. See the{" "}
        <A href="https://sentry.io/privacy/">Sentry privacy policy</A>.
      </P>
    ),
  },
  {
    id: "sessions",
    title: "Session analytics (Microsoft Clarity)",
    body: (
      <P>
        When it is turned on, Clarity records clicks, scrolling and page layout to show where the site is hard to use. It
        masks text you type. See the <A href="https://privacy.microsoft.com/privacystatement">Microsoft privacy statement</A>.
      </P>
    ),
  },
  {
    id: "waitlist",
    title: "Demo waitlist forms",
    body: (
      <P>
        The example sites have a waitlist form. If you submit an email there, it is stored in a mailing list at{" "}
        <A href="https://resend.com/legal/privacy-policy">Resend</A> so we can email you once, at launch. The form stores
        nothing else.
      </P>
    ),
  },
];

export default function Privacy() {
  return (
    <DocsPage toc={SERVICES.map((s) => ({ id: s.id, label: s.title }))}>
      <DocsHeader
        crumb="Help"
        title="Privacy"
        lead="The Tapas UI website has no accounts and no ads. This page lists every service that receives data when you visit."
      />
      {SERVICES.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="space-y-4">
          <H2 id={s.id}>{s.title}</H2>
          {s.body}
        </section>
      ))}
      <section aria-labelledby="contact" className="space-y-4">
        <H2 id="contact">Questions or removal</H2>
        <P>
          To remove your waitlist email or ask about this page, open an issue on <A href={`${GITHUB_URL}/issues`}>GitHub</A>{" "}
          or use the unsubscribe link in any email we send. Sections you install from the registry run in your own app and
          send nothing to us.
        </P>
      </section>
    </DocsPage>
  );
}
