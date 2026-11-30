import type { Lang } from '#lib/i18n.ts';

/** Blog: /blog and /es/blog, and the eyebrow on each post. */
const en = {
	seoTitle: 'yuzucchii: blog',
	description: 'Writing on software, design and how things are built. Strong opinions in plain words.',
	eyebrow: 'Blog',
	title: 'Writing',
	lead: 'On software, design and how things are built. Strong opinions in plain words.',
	postsLabel: 'Posts',
	empty: 'Nothing published yet. The first post is on its way.',
	follow: 'Follow along with RSS',
	/** After the date of a post written in the other language. */
	writtenIn: { en: 'In English', es: 'In Spanish' } as Record<Lang, string>,
	tuita: {
		title: 'Short ones, on tuita',
		body: "The thoughts that don't need a post. My newest tuits, straight from tuita.",
		frame: 'Posts by @yuzu on tuita',
		all: 'Every tuit on tuita'
	}
};

const es: typeof en = {
	seoTitle: 'yuzucchii: blog',
	description: 'Escritos sobre software, diseño y cómo se construyen las cosas. Opiniones firmes en palabras sencillas.',
	eyebrow: 'Blog',
	title: 'Escritos',
	lead: 'Sobre software, diseño y cómo se construyen las cosas. Opiniones firmes en palabras sencillas.',
	postsLabel: 'Artículos',
	empty: 'Todavía no hay nada publicado. El primer artículo viene en camino.',
	follow: 'Síguelo por RSS',
	writtenIn: { en: 'En inglés', es: 'En español' },
	tuita: {
		title: 'Los cortos, en tuita',
		body: 'Las ideas que no necesitan un artículo. Mis tuits más recientes, directo desde tuita.',
		frame: 'Publicaciones de @yuzu en tuita',
		all: 'Todos mis tuits en tuita'
	}
};

export const blog: Record<Lang, typeof en> = { en, es };
