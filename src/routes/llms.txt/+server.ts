import { formatDay } from '#lib/dates.ts';
import { localize } from '#lib/i18n.ts';
import { postPath, posts } from '#lib/posts.ts';
import { FEED, LINKS, absolute } from '#lib/site.ts';

export const prerender = true;

/**
 * A plain-text summary for language models (https://llmstxt.org), written from the pages' copy.
 * Numbers that move (stars, installs, lines of code) stay out of it.
 */
export function GET(): Response {
	const writing = posts.length
		? [
				'## Writing',
				'',
				...posts.map(
					(post) =>
						`- [${post.title}](${absolute(postPath(post))}): ${post.summary} (${formatDay(post.date)}, in ${post.lang === 'en' ? 'English' : 'Spanish'})`
				),
				''
			]
		: [];

	const body = [
		'# yuzucchii',
		'',
		'> yuzucchii is a developer from Colombia who has been writing software since 2018: founder and active developer of Duvet, a chat platform for communities, and creator and former owner of Seyfert, a TypeScript framework for Discord bots.',
		'',
		"What yuzucchii cares about most is how software looks and feels: the type, the spacing, and the way it answers when you use it. Every screen of Duvet is yuzucchii's design. Based in Colombia (UTC−5), working on macOS, speaks Spanish and English.",
		'',
		'The site is in English and Spanish: every page below has a Spanish twin under /es (for example /es/portfolio). Blog posts are not translated: each is in the language it was written in.',
		'',
		'## Projects',
		'',
		`- [Duvet](${LINKS.duvet}): a chat platform for communities: spaces with text and voice rooms, direct messages, groups and calls, with the same app on desktop, phones and the web. Role: founder and active developer; yuzucchii designed every screen of it and writes its code. Funded by investors from day one: €2,000 raised before launch. Under the hood: a Go API and gateway with its own voice server, a Flutter app for phones and an Electrobun app for the desktop, kept feature for feature. Named after "Duvet" by bôa. Download: ${LINKS.duvetDownload}. Source: ${LINKS.duvetSource}. The portfolio shows eight screens of it, from the Mac and iPhone apps.`,
		`- [Seyfert](${LINKS.seyfert}): a TypeScript framework for Discord bots, created in June 2022, with an architecture that is easy by default and scalable by design. Role: creator and former owner. Other developers still build on it; it earns through donations and through private consulting for bot developers.`,
		'',
		"Languages yuzucchii has shipped in: TypeScript, Dart, Svelte, Gleam, Go, Zig and Haskell.",
		'',
		'## Contact',
		'',
		`- Duvet is the fastest way to reach yuzucchii: ${absolute('/contact')} has their Duvet code and Duvet ID.`,
		`- Email: ${LINKS.email}`,
		'',
		'## Pages',
		'',
		`- [About](${absolute('/')}): principles, the story so far, and the short version. Spanish: ${absolute(localize('/', 'es'))}`,
		`- [Portfolio](${absolute('/portfolio')}): Duvet and Seyfert, with screens, numbers and the stack. Spanish: ${absolute(localize('/portfolio', 'es'))}`,
		`- [Blog](${absolute('/blog')}): writing on software, design and how things are built. Spanish: ${absolute(localize('/blog', 'es'))}`,
		`- [Contact](${absolute('/contact')}): Duvet is the fastest way to reach yuzucchii; the page has the Duvet card. Spanish: ${absolute(localize('/contact', 'es'))}`,
		'',
		...writing,
		'## Links',
		'',
		`- [GitHub](${LINKS.github})`,
		`- [Sponsor on GitHub](${LINKS.sponsor})`,
		`- [X](${LINKS.x})`,
		`- [Bluesky](${LINKS.bluesky})`,
		`- [tuita](${LINKS.tuita})`,
		`- [Download Duvet](${LINKS.duvetDownload})`,
		`- [Email](mailto:${LINKS.email})`,
		`- [RSS feed](${absolute(FEED.path)})`,
		`- [Sitemap](${absolute('/sitemap.xml')})`,
		''
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
