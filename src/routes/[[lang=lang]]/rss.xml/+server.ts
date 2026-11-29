import type { RequestHandler } from './$types';
import { BUILD_TIME } from '$lib/build';
import { common } from '$lib/copy/common';
import { rfc822 } from '$lib/dates';
import { langOf, localize } from '$lib/i18n';
import { posts } from '$lib/posts';
import { absolute } from '$lib/site';
import { xml } from '$lib/xml';

export const prerender = true;

/** The blog's RSS 2.0 feed in one language: /rss.xml in English, /es/rss.xml in Spanish. */
export const GET: RequestHandler = ({ url }) => {
	const lang = langOf(url.pathname);
	const items = posts.map((post) => {
		const link = absolute(localize(`/blog/${post.slug}`, lang));
		return [
			'\t\t<item>',
			`\t\t\t<title>${xml(post.title[lang])}</title>`,
			`\t\t\t<link>${link}</link>`,
			`\t\t\t<guid isPermaLink="true">${link}</guid>`,
			`\t\t\t<pubDate>${rfc822(post.date)}</pubDate>`,
			`\t\t\t<description>${xml(post.summary[lang])}</description>`,
			'\t\t</item>'
		].join('\n');
	});

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
		'\t<channel>',
		`\t\t<title>${xml(common[lang].feed.title)}</title>`,
		`\t\t<link>${absolute(localize('/blog', lang))}</link>`,
		`\t\t<description>${xml(common[lang].feed.description)}</description>`,
		`\t\t<language>${lang}</language>`,
		`\t\t<lastBuildDate>${new Date(BUILD_TIME).toUTCString()}</lastBuildDate>`,
		`\t\t<atom:link href="${absolute(localize('/rss.xml', lang))}" rel="self" type="application/rss+xml" />`,
		...items,
		'\t</channel>',
		'</rss>',
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
