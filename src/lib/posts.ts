export type Post = {
	/** The post's address, /blog/<slug>, and its route folder, src/routes/blog/<slug>/. */
	slug: string;
	title: string;
	/** One line, shown under the title on /blog and used as the post's description. */
	summary: string;
	/** Publication day, "YYYY-MM-DD". */
	date: string;
};

/** Every post. README.md says how to add one. */
const all: Post[] = [
	{
		slug: 'how-this-site-is-built',
		title: 'How this site is built',
		summary: 'No server, no database, no cookies: a few static files, built so that mistakes fail the build.',
		date: '2026-11-28'
	}
];

/** Every post, newest first: the list on /blog, the feed, the sitemap and llms.txt. */
export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

/** A post by slug, for its page in src/routes/blog/<slug>/+page.svelte. */
export function getPost(slug: string): Post {
	const post = posts.find((candidate) => candidate.slug === slug);
	if (!post) throw new Error(`No post with slug "${slug}" in src/lib/posts.ts`);
	return post;
}
