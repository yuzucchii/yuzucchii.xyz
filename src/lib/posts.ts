import type { Lang } from './i18n';

export type Post = {
	/** The post's address, /blog/<slug> and /es/blog/<slug>, and its route folder, src/routes/[[lang=lang]]/blog/<slug>/. */
	slug: string;
	/** The title in each language. Every post is written in both. */
	title: Record<Lang, string>;
	/** One line in each language, shown under the title on /blog and used as the post's description. */
	summary: Record<Lang, string>;
	/** Publication day, "YYYY-MM-DD". */
	date: string;
};

/** Every post. README.md says how to add one. */
const all: Post[] = [
	{
		slug: 'how-this-site-is-built',
		title: { en: 'How this site is built', es: 'Cómo está hecho este sitio' },
		summary: {
			en: 'No server, no database, no cookies: a few static files, built so that mistakes fail the build.',
			es: 'Sin servidor, sin base de datos, sin cookies: unos pocos archivos estáticos, hechos para que los errores rompan la compilación.'
		},
		date: '2026-11-28'
	}
];

/** Every post, newest first: the list on /blog, the feeds, the sitemap and llms.txt. */
export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

/** A post by slug, for its page in src/routes/[[lang=lang]]/blog/<slug>/+page.svelte. */
export function getPost(slug: string): Post {
	const post = posts.find((candidate) => candidate.slug === slug);
	if (!post) throw new Error(`No post with slug "${slug}" in src/lib/posts.ts`);
	return post;
}
