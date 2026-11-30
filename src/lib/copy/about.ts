import type { Lang } from '#lib/i18n.ts';

/** About me, the home page: / and /es. */
const en = {
	seoTitle: 'yuzucchii: about me',
	description:
		"I'm yuzucchii, a developer from Colombia. I've been writing software since 2018, and what I care about most is how it looks and feels.",
	eyebrow: 'About me',
	title: 'I design every screen I ship.',
	lead: "I'm yuzucchii, a developer from Colombia. I've been writing software since 2018, and what I care about most is how it looks and feels: the type, the spacing, and the way it answers when you use it.",
	seeWork: 'See my work',
	talk: 'Talk to me on Duvet',
	principles: {
		eyebrow: 'Principles',
		title: 'What I care about',
		items: [
			{
				title: 'Taste is a feature.',
				body: 'Software people open every day should look like someone cared. Most of my time goes into the details nobody asks for.'
			},
			{ title: 'Results over effort.', body: "I'd rather show you a number than tell you how hard I worked." },
			{
				title: 'Communities should own their home.',
				body: "The place people talk shouldn't decide what they're allowed to say. That's why I'm building Duvet."
			}
		]
	},
	story: {
		eyebrow: 'Story',
		title: 'How I got here',
		now: {
			when: 'Now',
			what: 'Running my own company',
			/** The detail around its link to the portfolio. */
			before: 'Founder and active developer of Duvet. The work is in the ',
			link: 'portfolio',
			after: '.'
		},
		seyfert: {
			what: 'Created my first framework',
			detail: 'Seyfert, which I created and owned. Other developers still build on it.'
		},
		first: { what: 'Wrote my first programs', detail: 'Discord bots, in TypeScript, Haskell and CoffeeScript.' }
	},
	me: {
		eyebrow: 'Me',
		title: 'The short version',
		facts: [
			['Based in', 'Colombia, UTC−5'],
			['Doing', 'Founder and active developer, Duvet'],
			['Shipping since', '2018'],
			['Works on', 'macOS'],
			['Speaks', 'Spanish and English']
		]
	}
};

const es: typeof en = {
	seoTitle: 'yuzucchii: sobre mí',
	description:
		'Soy yuzucchii, un desarrollador colombiano. Escribo software desde 2018, y lo que más me importa es cómo se ve y cómo se siente.',
	eyebrow: 'Sobre mí',
	title: 'Diseño cada pantalla que lanzo.',
	lead: 'Soy yuzucchii, un desarrollador colombiano. Escribo software desde 2018, y lo que más me importa es cómo se ve y cómo se siente: la tipografía, los espacios y la forma en que responde cuando lo usas.',
	seeWork: 'Ver mi trabajo',
	talk: 'Háblame por Duvet',
	principles: {
		eyebrow: 'Principios',
		title: 'Lo que me importa',
		items: [
			{
				title: 'El buen gusto es una funcionalidad.',
				body: 'El software que la gente abre todos los días debería verse como si a alguien le hubiera importado. Casi todo mi tiempo se va en los detalles que nadie pide.'
			},
			{ title: 'Resultados, no esfuerzo.', body: 'Prefiero mostrarte una cifra que contarte cuánto me esforcé.' },
			{
				title: 'Las comunidades deberían ser dueñas de su casa.',
				body: 'El lugar donde la gente habla no debería decidir qué se puede decir. Por eso estoy construyendo Duvet.'
			}
		]
	},
	story: {
		eyebrow: 'Historia',
		title: 'Cómo llegué aquí',
		now: {
			when: 'Ahora',
			what: 'Al frente de mi propia empresa',
			before: 'Fundador y desarrollador activo de Duvet. El trabajo está en el ',
			link: 'portafolio',
			after: '.'
		},
		seyfert: {
			what: 'Creé mi primer framework',
			detail: 'Seyfert, que creé y del que fui dueño. Otros desarrolladores todavía construyen sobre él.'
		},
		first: { what: 'Escribí mis primeros programas', detail: 'Bots de Discord, en TypeScript, Haskell y CoffeeScript.' }
	},
	me: {
		eyebrow: 'Yo',
		title: 'La versión corta',
		facts: [
			['Vivo en', 'Colombia, UTC−5'],
			['Hoy', 'Fundador y desarrollador activo, Duvet'],
			['Lanzando desde', '2018'],
			['Trabajo en', 'macOS'],
			['Hablo', 'Español e inglés']
		]
	}
};

export const about: Record<Lang, typeof en> = { en, es };
