import React from "react";
import Bugsnag from "@bugsnag/js";
import BugsnagPluginReact from "@bugsnag/plugin-react";
export function start() {
  // next.js executes top-level code at build time. See https://github.com/vercel/next.js/discussions/16840 for further example
  // So use NEXT_PHASE to avoid Bugsnag.start being executed during the build phase
  // See https://nextjs.org/docs/api-reference/next.config.js/introduction and https://github.com/vercel/next.js/blob/canary/packages/next/shared/lib/constants.ts#L1-L5 for
  // more details on NEXT_PHASE
  if (
    process.env.NEXT_PHASE !== "phase-production-build" &&
    !Bugsnag.isStarted()
  ) {
    console.log("INITIALIZING BugSnag in %s environment", process.env.NODE_ENV);
    Bugsnag.start({
      apiKey: "857999de070c4fcaac40c4167de2aa54",
      appVersion: process.env.NEXT_BUILD_ID,
      plugins: [new BugsnagPluginReact()],
    });
  }
}
