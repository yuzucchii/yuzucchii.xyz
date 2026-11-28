import { BUILD_TIME } from '$lib/build';
import { rfc822 } from '$lib/dates';
import { publishedPosts } from '$lib/posts';
import { SITE_NAME, absolute } from '$lib/site';
import { xml } from '$lib/xml';

export const prerender = true;

/** The blog's RSS 2.0 feed: real posts only, never the samples. */
export function GET(): Response {
	const items = publishedPosts.map((post) => {
		const url = absolute(`/blog/${post.slug}`);
		return [
			'\t\t<item>',
			`\t\t\t<title>${xml(post.title)}</title>`,
			`\t\t\t<link>${url}</link>`,
			`\t\t\t<guid isPermaLink="true">${url}</guid>`,
			`\t\t\t<pubDate>${rfc822(post.date)}</pubDate>`,
			`\t\t\t<description>${xml(post.summary)}</description>`,
			'\t\t</item>'
		].join('\n');
	});

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
		'\t<channel>',
		`\t\t<title>${SITE_NAME}</title>`,
		`\t\t<link>${absolute('/blog')}</link>`,
		'\t\t<description>On software, design and Duvet. Strong opinions in plain words.</description>',
		'\t\t<language>en</language>',
		`\t\t<lastBuildDate>${new Date(BUILD_TIME).toUTCString()}</lastBuildDate>`,
		`\t\t<atom:link href="${absolute('/rss.xml')}" rel="self" type="application/rss+xml" />`,
		...items,
		'\t</channel>',
		'</rss>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
