// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {}

	/** When the build started, as an ISO timestamp. Set in vite.config.ts. */
	const __BUILD_TIME__: string;
	/** The build's calendar day in Colombia, "YYYY-MM-DD". Set in vite.config.ts. */
	const __BUILD_DAY__: string;
	/** The short hash of the commit that was built, or "local". Set in vite.config.ts. */
	const __BUILD_COMMIT__: string;
}

export {};
