/** When and from which commit this copy of the site was built. Fixed at build time in vite.config.ts. */

/** The moment the build started, as an ISO timestamp. */
export const BUILD_TIME: string = __BUILD_TIME__;
/** The build's calendar day in Colombia, "YYYY-MM-DD". */
export const BUILD_DAY: string = __BUILD_DAY__;
/** The short commit hash, or "local" when the checkout has no commits. */
export const BUILD_COMMIT: string = __BUILD_COMMIT__;
