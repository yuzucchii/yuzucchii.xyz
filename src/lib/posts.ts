import { localize, type Lang } from './i18n';

export type Post = {
	/** The post's route folder, src/routes/[[lang=lang]]/blog/<slug>/, and the last part of its address. */
	slug: string;
	/**
	 * The language the post is written in. Posts are never translated: each exists once, at its language's
	 * address (postPath), and both blogs list it as it is.
	 */
	lang: Lang;
	title: string;
	/** One line, shown under the title on the blog and used as the post's description. */
	summary: string;
	/** Publication day, "YYYY-MM-DD". */
	date: string;
};

/** Every post. README.md says how to add one. */
const all: Post[] = [
	{
		slug: 'how-this-site-is-built',
		lang: 'en',
		title: 'How this site is built',
		summary: 'No server, no database, no cookies: a few static files, built so that mistakes fail the build.',
		date: '2026-11-28'
	}
];

/** Every post, newest first: the lists on /blog and /es/blog, the feed, the sitemap and llms.txt. */
export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

/** A post's one address, in its own language: /blog/<slug>, or /es/blog/<slug> for a post in Spanish. */
export function postPath(post: Post): string {
	return localize(`/blog/${post.slug}`, post.lang);
}

/** A post by slug, for its page in src/routes/[[lang=lang]]/blog/<slug>/+page.svelte. */
export function getPost(slug: string): Post {
	const post = posts.find((candidate) => candidate.slug === slug);
	if (!post) throw new Error(`No post with slug "${slug}" in src/lib/posts.ts`);
	return post;
}
