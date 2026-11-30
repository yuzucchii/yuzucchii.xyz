import { execSync } from 'node:child_process';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// One timestamp for the whole build: SvelteKit loads this file again for the client build.
process.env.YZ_BUILD_TIME ??= new Date().toISOString();
const builtAt = new Date(process.env.YZ_BUILD_TIME);

/** The calendar day in Colombia, where the site is made, as "YYYY-MM-DD". */
function dayInColombia(date: Date): string {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Bogota',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit'
	}).formatToParts(date);
	const part = (type: string) => parts.find((p) => p.type === type)?.value;
	return `${part('year')}-${part('month')}-${part('day')}`;
}

/** The short hash of the commit being built, or "local" when there isn't one. */
function commit(): string {
	try {
		return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
			.toString()
			.trim();
	} catch {
		// Cloudflare's builders name the commit even when git can't.
		const sha = process.env.WORKERS_CI_COMMIT_SHA ?? process.env.CF_PAGES_COMMIT_SHA;
		return sha ? sha.slice(0, 7) : 'local';
	}
}

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: true
			},
			// Every route is prerendered (src/routes/+layout.ts), so the whole site is files in build/.
			adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
			// Absolute asset URLs, so build/404.html works when it's served for any path.
			paths: { relative: false },
			// Inline all CSS into each page: no stylesheet request before first paint.
			inlineStyleThreshold: Infinity,
			prerender: {
				// The Spanish pages are reached from the language link on every English page; the feed has no link but the head's.
				entries: ['*', '/404', '/llms.txt', '/rss.xml', '/sitemap.xml', '/es']
			}
		})
	],
	define: {
		__BUILD_TIME__: JSON.stringify(builtAt.toISOString()),
		__BUILD_DAY__: JSON.stringify(dayInColombia(builtAt)),
		__BUILD_COMMIT__: JSON.stringify(commit())
	}
});
