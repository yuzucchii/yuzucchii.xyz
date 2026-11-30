import { BUILD_TIME } from '#lib/build.ts';
import { rfc822 } from '#lib/dates.ts';
import { postPath, posts } from '#lib/posts.ts';
import { FEED, absolute } from '#lib/site.ts';
import { xml } from '#lib/xml.ts';

export const prerender = true;

/**
 * The blog's RSS 2.0 feed. There is one for both languages: posts aren't translated, so it lists every post as
 * written, at its one address. It names no channel language, since a post can be in either.
 */
export function GET(): Response {
	const items = posts.map((post) => {
		const link = absolute(postPath(post));
		return [
			'\t\t<item>',
			`\t\t\t<title>${xml(post.title)}</title>`,
			`\t\t\t<link>${link}</link>`,
			`\t\t\t<guid isPermaLink="true">${link}</guid>`,
			`\t\t\t<pubDate>${rfc822(post.date)}</pubDate>`,
			`\t\t\t<description>${xml(post.summary)}</description>`,
			'\t\t</item>'
		].join('\n');
	});

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
		'\t<channel>',
		`\t\t<title>${xml(FEED.title)}</title>`,
		`\t\t<link>${absolute('/blog')}</link>`,
		`\t\t<description>${xml(FEED.description)}</description>`,
		`\t\t<lastBuildDate>${new Date(BUILD_TIME).toUTCString()}</lastBuildDate>`,
		`\t\t<atom:link href="${absolute(FEED.path)}" rel="self" type="application/rss+xml" />`,
		...items,
		'\t</channel>',
		'</rss>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
