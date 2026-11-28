import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	compilerOptions: {
		runes: true
	},
	kit: {
		// Every route is prerendered (src/routes/+layout.ts), so the whole site is files in build/.
		adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
		// Absolute asset URLs, so build/404.html works when it's served for any path.
		paths: { relative: false },
		// Inline all CSS into each page: no stylesheet request before first paint.
		inlineStyleThreshold: Infinity,
		prerender: {
			entries: ['*', '/404', '/llms.txt', '/rss.xml', '/sitemap.xml'],
			// The sample posts and the "[Another network]" placeholder link to anchors that don't exist yet.
			handleMissingId: 'warn'
		}
	}
};

export default config;
