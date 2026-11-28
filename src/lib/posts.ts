export type Post = {
	/** The post's address, /blog/<slug>, and its route folder, src/routes/blog/<slug>/. */
	slug: string;
	title: string;
	/** One line, shown under the title on /blog and used as the post's description. */
	summary: string;
	/** Publication day, "YYYY-MM-DD". */
	date: string;
	/**
	 * A stand-in from the approved design. Samples are listed on /blog as designed, linking to
	 * #<slug> on the same page, and are left out of the feed, the sitemap and llms.txt.
	 */
	sample?: boolean;
};

const all: Post[] = [
	{
		slug: 'why-duvet',
		title: "Why I'm building Duvet",
		summary: 'What Duvet is for, and what it will never do.',
		date: '2026-11-28',
		sample: true
	},
	{
		slug: 'designed-twice',
		title: 'One app, designed twice',
		summary: 'Duvet on desktop and on phones, with no interface code shared between them.',
		date: '2026-11-14',
		sample: true
	},
	{
		slug: 'seyfert-four-years',
		title: 'Seyfert, four years on',
		summary: 'What creating a framework other people build on taught me.',
		date: '2026-10-31',
		sample: true
	}
];

/** Every post, newest first, samples included: the list on /blog. */
export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

/** Real posts only: the feed, the sitemap and llms.txt. */
export const publishedPosts: Post[] = posts.filter((post) => !post.sample);

/** Where a post's row on /blog links to. */
export function postHref(post: Post): string {
	return post.sample ? `#${post.slug}` : `/blog/${post.slug}`;
}

/** A post by slug, for its page in src/routes/blog/<slug>/+page.svelte. */
export function getPost(slug: string): Post {
	const post = posts.find((candidate) => candidate.slug === slug);
	if (!post) throw new Error(`No post with slug "${slug}" in src/lib/posts.ts`);
	return post;
}
