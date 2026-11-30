import { LANGS, localize } from '#lib/i18n.ts';
import { postPath, posts } from '#lib/posts.ts';
import { absolute } from '#lib/site.ts';

export const prerender = true;

/** The site's pages, by their English path. Each has a Spanish twin. */
const pages = ['/', '/portfolio', '/blog', '/contact'];

/**
 * Every indexable page. A page appears in both languages, each entry listing its twins (hreflang en, es and
 * x-default, the English page), so search engines show readers the page in their language. A post appears
 * once, at its one address, with no twins: posts aren't translated.
 */
export function GET(): Response {
	const twinned = pages.flatMap((path) =>
		LANGS.map((lang) =>
			[
				'\t<url>',
				`\t\t<loc>${absolute(localize(path, lang))}</loc>`,
				...LANGS.map(
					(other) =>
						`\t\t<xhtml:link rel="alternate" hreflang="${other}" href="${absolute(localize(path, other))}" />`
				),
				`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(path)}" />`,
				'\t</url>'
			].join('\n')
		)
	);
	const single = posts.map((post) =>
		['\t<url>', `\t\t<loc>${absolute(postPath(post))}</loc>`, `\t\t<lastmod>${post.date}</lastmod>`, '\t</url>'].join('\n')
	);
	const urls = [...twinned, ...single];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
