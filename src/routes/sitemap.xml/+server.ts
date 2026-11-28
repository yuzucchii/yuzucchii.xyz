import { publishedPosts } from '$lib/posts';
import { absolute } from '$lib/site';

export const prerender = true;

const PAGES = ['/', '/portfolio', '/blog', '/contact'];

/** Every indexable page: the four pages and the real posts (samples have no page). */
export function GET(): Response {
	const urls = [
		...PAGES.map((path) => `\t<url>\n\t\t<loc>${absolute(path)}</loc>\n\t</url>`),
		...publishedPosts.map(
			(post) =>
				`\t<url>\n\t\t<loc>${absolute(`/blog/${post.slug}`)}</loc>\n\t\t<lastmod>${post.date}</lastmod>\n\t</url>`
		)
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
