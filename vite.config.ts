import { execSync } from 'node:child_process';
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
	plugins: [sveltekit()],
	define: {
		__BUILD_TIME__: JSON.stringify(builtAt.toISOString()),
		__BUILD_DAY__: JSON.stringify(dayInColombia(builtAt)),
		__BUILD_COMMIT__: JSON.stringify(commit())
	}
});
