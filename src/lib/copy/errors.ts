import type { Lang } from '#lib/i18n.ts';

/** The 404 and error page (NotFound.svelte). build/404.html is the English one, served for any unknown path. */
const en = {
	missing: {
		seoTitle: 'yuzucchii: page not found',
		description: "There's no page at this address.",
		title: "There's no page here.",
		lead: "The address may be mistyped, or the page has moved. Everything I've made is in the portfolio."
	},
	failed: {
		seoTitle: 'yuzucchii: error',
		description: 'This page failed to load.',
		title: "This page didn't load.",
		lead: 'Reload it, or start again from the home page.'
	},
	seeWork: 'See my work',
	home: 'About me'
};

const es: typeof en = {
	missing: {
		seoTitle: 'yuzucchii: página no encontrada',
		description: 'No hay ninguna página en esta dirección.',
		title: 'Aquí no hay ninguna página.',
		lead: 'Puede que la dirección esté mal escrita o que la página se haya movido. Todo lo que he hecho está en el portafolio.'
	},
	failed: {
		seoTitle: 'yuzucchii: error',
		description: 'Esta página no se pudo cargar.',
		title: 'Esta página no cargó.',
		lead: 'Recárgala, o vuelve a empezar desde la página de inicio.'
	},
	seeWork: 'Ver mi trabajo',
	home: 'Sobre mí'
};

export const errors: Record<Lang, typeof en> = { en, es };
