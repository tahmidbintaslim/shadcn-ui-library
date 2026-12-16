import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./sentry-options";

// Server and edge runtimes. No DSN, no SDK: nothing is sent.
export function register() {
  if (sentryOptions.dsn) Sentry.init(sentryOptions);
}

export const onRequestError = Sentry.captureRequestError;
