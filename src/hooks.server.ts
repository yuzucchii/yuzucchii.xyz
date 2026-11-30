import type { Handle } from '@sveltejs/kit/hooks';
import { langOf } from '#lib/i18n.ts';

// Preload the two faces that set most of the words: Zilla Slab 400 for reading, 600 for headings.
// Everything on the site is in the latin subset; the other subsets load only if a page needs them.
const PRELOADED_FONTS = ['/zilla-slab-latin-400-normal.', '/zilla-slab-latin-600-normal.'];

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		// <html lang> in src/app.html: "es" under /es, "en" everywhere else (the 404 page included).
		transformPageChunk: ({ html }) => html.replace('%lang%', langOf(event.url.pathname)),
		preload: ({ type, path }) =>
			type === 'js' ||
			type === 'css' ||
			(type === 'font' && path.endsWith('.woff2') && PRELOADED_FONTS.some((name) => path.includes(name)))
	});
