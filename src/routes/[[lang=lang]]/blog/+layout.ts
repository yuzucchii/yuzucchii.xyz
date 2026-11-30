import { error } from '@sveltejs/kit';
import { langOf } from '#lib/i18n.ts';
import { posts } from '#lib/posts.ts';
import type { LayoutLoad } from './$types';

/**
 * Posts aren't translated: a post exists only at its own language's address. Its address in the other language
 * is a 404, so a link to it fails the build (the prerender treats a 404 as an error).
 */
export const load: LayoutLoad = ({ route, url }) => {
	const slug = route.id?.match(/^\/\[\[lang=lang\]\]\/blog\/([^/]+)$/)?.[1];
	const post = posts.find((candidate) => candidate.slug === slug);
	if (post && post.lang !== langOf(url.pathname)) error(404, 'Not found');
};
