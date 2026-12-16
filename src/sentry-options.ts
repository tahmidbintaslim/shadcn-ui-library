import type * as Sentry from "@sentry/nextjs";

// Shared by the browser, server and edge SDKs. SDK v11 collects everything unless told
// otherwise; collect no personal data (the waitlist routes receive emails).
export const sentryOptions = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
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
} satisfies Parameters<typeof Sentry.init>[0];
