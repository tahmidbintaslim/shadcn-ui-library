import * as Sentry from "@sentry/react";

// Browser only: the site is static pages, so there is no server SDK.
// No DSN or not a production build: Sentry never starts, nothing is sent.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
if (dsn && process.env.NODE_ENV === "production") {
  Sentry.init({
    dsn,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 0.1,
    // SDK v11 collects everything unless told otherwise; collect no personal data.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      genAI: { inputs: false, outputs: false },
      databaseQueryData: false,
      graphQL: { document: false, variables: false },
    },
  });
}

// Microsoft Clarity: production only, loaded after the page has finished loading.
const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
if (clarityId && process.env.NODE_ENV === "production") {
  const load = () => import("@microsoft/clarity").then(({ default: Clarity }) => Clarity.init(clarityId));
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
}
