import type { Lang } from '$lib/i18n';

/** Words every page shares: the skip link, the nav, the theme switch and the footer. */
const en = {
	skip: 'Skip to content',
	navLabel: 'Main',
	nav: { about: 'About', portfolio: 'Portfolio', blog: 'Blog', contact: 'Contact' },
	theme: { label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' },
	footer: {
		madeIn: 'Made in Colombia.',
		rss: 'RSS',
		sitemap: 'Sitemap',
		sponsor: 'Sponsor on GitHub',
		/** "Built 28 Nov 2026 · abc1234 · No cookies, no trackers" */
		built: (day: string, commit: string) => `Built ${day} · ${commit} · No cookies, no trackers`
	},
	/** The band that closes About and Portfolio: how to reach me. */
	reach: {
		title: 'The fastest way to reach me is Duvet.',
		body: 'Scan my code with Duvet on your phone, or copy my ID.',
		email: 'Or email me at',
		button: 'My Duvet card'
	},
	/** The feed's name in the head and its channel description. */
	feed: {
		title: 'yuzucchii',
		description: 'On software, design and how things are built. Strong opinions in plain words.'
	}
};

const es: typeof en = {
	skip: 'Saltar al contenido',
	navLabel: 'Principal',
	nav: { about: 'Sobre mí', portfolio: 'Portafolio', blog: 'Blog', contact: 'Contacto' },
	theme: { label: 'Tema', system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
	footer: {
		madeIn: 'Hecho en Colombia.',
		rss: 'RSS',
		sitemap: 'Mapa del sitio',
		sponsor: 'Patrocíname en GitHub',
		built: (day, commit) => `Compilado el ${day} · ${commit} · Sin cookies ni rastreadores`
	},
	reach: {
		title: 'La forma más rápida de contactarme es Duvet.',
		body: 'Escanea mi código con Duvet en tu celular, o copia mi ID.',
		email: 'O escríbeme a',
		button: 'Mi tarjeta de Duvet'
	},
	feed: {
		title: 'yuzucchii (español)',
		description: 'Sobre software, diseño y cómo se construyen las cosas. Opiniones firmes en palabras sencillas.'
	}
};

export const common: Record<Lang, typeof en> = { en, es };
