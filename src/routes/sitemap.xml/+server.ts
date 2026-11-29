import { LANGS, localize } from '$lib/i18n';
import { posts } from '$lib/posts';
import { absolute } from '$lib/site';

export const prerender = true;

/** Every indexable page, by its English path, with the day it last changed (for posts). */
const pages: { path: string; lastmod?: string }[] = [
	{ path: '/' },
	{ path: '/portfolio' },
	{ path: '/blog' },
	{ path: '/contact' },
	...posts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.date }))
];

/**
 * Every indexable page in both languages. Each entry lists its twins (hreflang en, es and x-default,
 * the English page), so search engines show readers the page in their language.
 */
export function GET(): Response {
	const urls = pages.flatMap(({ path, lastmod }) =>
		LANGS.map((lang) =>
			[
				'\t<url>',
				`\t\t<loc>${absolute(localize(path, lang))}</loc>`,
				...(lastmod ? [`\t\t<lastmod>${lastmod}</lastmod>`] : []),
				...LANGS.map(
					(other) =>
						`\t\t<xhtml:link rel="alternate" hreflang="${other}" href="${absolute(localize(path, other))}" />`
				),
				`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(path)}" />`,
				'\t</url>'
			].join('\n')
		)
	);

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
