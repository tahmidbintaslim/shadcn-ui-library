import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./sentry-options";

// No DSN, no SDK: nothing is sent.
if (sentryOptions.dsn) Sentry.init(sentryOptions);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

// Microsoft Clarity: production only, loaded after the page has finished loading.
const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
if (clarityId && process.env.NODE_ENV === "production") {
  const load = () => import("@microsoft/clarity").then(({ default: Clarity }) => Clarity.init(clarityId));
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
}
