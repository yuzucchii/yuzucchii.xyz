/** Facts the head tags, JSON-LD and generated files (feed, sitemap, llms.txt) share. */

export const SITE_URL = 'https://yuzucchii.xyz';
export const SITE_NAME = 'yuzucchii';

/** An absolute URL on the site, for canonical links, feeds and structured data. */
export function absolute(path: string): string {
	return new URL(path, SITE_URL).href;
}

export const LINKS = {
	github: 'https://github.com/yuzudev',
	sponsor: 'https://github.com/sponsors/yuzudev',
	email: 'me@yuzucchii.xyz',
	duvet: 'https://duvet.chat',
	duvetSource: 'https://github.com/duvetchat',
	seyfert: 'https://github.com/tiramisulabs/seyfert'
} as const;

/** Copied by the button on /contact. Placeholder until there's a real ID to show. */
export const DUVET_ID = '[your Duvet user ID]';

/** The Open Graph and Twitter card image, 1200×630. */
export const SHARE_IMAGE = {
	url: absolute('/images/og.jpg'),
	width: 1200,
	height: 630,
	alt: "Duvet for Mac, dark theme: a design team's channel mid-conversation"
} as const;
