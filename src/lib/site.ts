/** Facts the head tags, JSON-LD and generated files (feed, sitemap, llms.txt) share. */

export const SITE_URL = 'https://yuzucchii.xyz';
export const SITE_NAME = 'yuzucchii';

/** An absolute URL on the site, for canonical links, feeds and structured data. */
export function absolute(path: string): string {
	return new URL(path, SITE_URL).href;
}

export const LINKS = {
	github: 'https://github.com/yuzucchii',
	sponsor: 'https://github.com/sponsors/yuzucchii',
	email: 'me@yuzucchii.xyz',
	duvet: 'https://duvet.chat',
	duvetDownload: 'https://duvet.chat/download',
	duvetSource: 'https://github.com/duvetchat',
	seyfert: 'https://github.com/tiramisulabs/seyfert',
	x: 'https://x.com/_yuzucchii',
	bluesky: 'https://bsky.app/profile/yuzucchii.bsky.social',
	tuita: 'https://tuita.chiko.dev/@yuzu'
} as const;

/** The blog's one feed: every post, in the language it was written in (posts aren't translated). */
export const FEED = {
	path: '/rss.xml',
	title: 'yuzucchii',
	description: 'On software, design and how things are built. Strong opinions in plain words.'
} as const;

/** The tuita instance and handle embedded on /blog and /contact (TuitaEmbed.svelte). */
export const TUITA = { origin: 'https://tuita.chiko.dev', handle: 'yuzu' } as const;

/**
 * The Duvet user ID, shown and copied on /contact. Its Duvet code's dots, src/lib/duvet-code.ts, are drawn from it by
 * `bun run duvet-code`: run that again when it changes.
 */
export const DUVET_ID = '01a1568a-f979-7cfb-b09c-1087b3443a99';

/** The Open Graph and Twitter card image, 1200×630. */
export const SHARE_IMAGE = {
	url: absolute('/images/og.jpg'),
	width: 1200,
	height: 630,
	alt: {
		en: "Duvet for Mac, dark theme: a design team's channel mid-conversation",
		es: 'Duvet para Mac, tema oscuro: el canal de un equipo de diseño en plena conversación'
	}
} as const;
