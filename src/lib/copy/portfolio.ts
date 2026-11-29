import { formatDay, formatDays } from '$lib/dates';
import { FIGURES } from '$lib/figures';
import { formatNumber, type Lang } from '$lib/i18n';

const { duvetLines, duvetRaised, seyfertInstalls, seyfertStars } = FIGURES;

/**
 * Link labels as { text, hidden }: `text` is the button's visible label, and `hidden` finishes it for
 * screen readers and text-only readers ("Source" + " code of Duvet, on GitHub"), out of sight.
 */
type LinkLabel = { text: string; hidden: string };

/** Portfolio: /portfolio and /es/portfolio. */
const en = {
	seoTitle: 'yuzucchii: portfolio',
	description:
		'Mostly Duvet, the chat platform I founded and still build every day. Every screen of it is my design. Before it came Seyfert, the Discord framework I created.',
	eyebrow: 'Portfolio',
	title: 'Things I designed and built.',
	lead: 'Mostly Duvet, the chat platform I founded and still build every day. Every screen of it is my design. Before it came Seyfert, the Discord framework I created.',
	duvet: {
		role: 'Founder and active developer',
		lead: 'A chat platform for communities: spaces with text and voice rooms, direct messages and groups, on desktop, phones and the web. I designed every screen of it, and I write its code.',
		stats: [
			{ label: 'Raised before launch', value: `€${formatNumber(duvetRaised, 'en')}`, source: 'From investors' },
			{ label: 'Screens I designed', value: '100%', source: 'Desktop and mobile' },
			{
				label: 'Lines of code',
				value: formatNumber(duvetLines.value, 'en'),
				source: `Six repositories, ${formatDay(duvetLines.measured, 'en')}`
			}
		],
		details: [
			[
				'What it is',
				'Spaces with text and voice rooms, direct messages, groups and calls, with the same app on desktop, phones and the web.'
			],
			[
				'Why it exists',
				"Communities should own their home. Duvet is built so the place people talk doesn't decide what they're allowed to say."
			],
			[
				'The design',
				'Every screen is mine: one calm, tactile language on every device, with real macOS glass and light and dark themes that feel the same everywhere.'
			],
			['The name', 'I named it after "Duvet" by bôa.'],
			['Who uses it', 'Friend groups and small communities who wanted a calmer place to talk.'],
			["How it's funded",`By investors, from day one: €${formatNumber(duvetRaised, 'en')} raised before launch.`],
			[
				'Under the hood',
				'A Go API and gateway with its own voice server, a Flutter app for phones and an Electrobun app for the desktop, kept feature for feature.'
			]
		],
		open: 'Open Duvet',
		download: { text: 'Download', hidden: ' Duvet' } satisfies LinkLabel,
		source: { text: 'Source', hidden: ' code of Duvet, on GitHub' } satisfies LinkLabel
	},
	carousel: {
		label: 'Duvet screens',
		roledescription: 'carousel',
		slide: 'slide',
		/** A slide's name: "3 of 8". */
		position: (n: number, total: number) => `${n} of ${total}`,
		previous: 'Previous screen',
		next: 'Next screen',
		show: (n: number) => `Show screen ${n}`,
		/** Read out when the carousel moves: "Screen 3 of 8: Quick switcher: …". */
		announce: (n: number, total: number, caption: string) => `Screen ${n} of ${total}: ${caption}`
	},
	seyfert: {
		role: 'Creator and former owner',
		summary: [
			'A TypeScript framework for Discord bots. I created it in June 2022 and designed its architecture: easy by default, scalable by design.',
			'Developers build Discord bots on it, from weekend projects to bots in thousands of servers. It earns through donations and through my private consulting for bot developers.'
		],
		stats: [
			{
				label: 'Stars on GitHub',
				value: formatNumber(seyfertStars.value, 'en'),
				source: formatDay(seyfertStars.measured, 'en')
			},
			{
				label: 'Installs last week',
				value: formatNumber(seyfertInstalls.value, 'en'),
				source: `npm, ${formatDays(seyfertInstalls.from, seyfertInstalls.to, 'en')}`
			}
		],
		github: { text: 'GitHub', hidden: 'Seyfert on ' } satisfies LinkLabel,
		sponsor: 'Sponsor on GitHub'
	},
	range: { eyebrow: 'Range', title: "Languages I've shipped in" }
};

const es: typeof en = {
	seoTitle: 'yuzucchii: portafolio',
	description:
		'Sobre todo Duvet, la plataforma de chat que fundé y que sigo construyendo todos los días. Cada pantalla es diseño mío. Antes vino Seyfert, el framework para Discord que creé.',
	eyebrow: 'Portafolio',
	title: 'Cosas que diseñé y construí.',
	lead: 'Sobre todo Duvet, la plataforma de chat que fundé y que sigo construyendo todos los días. Cada pantalla es diseño mío. Antes vino Seyfert, el framework para Discord que creé.',
	duvet: {
		role: 'Fundador y desarrollador activo',
		lead: 'Una plataforma de chat para comunidades: espacios con salas de texto y de voz, mensajes directos y grupos, en escritorio, en el celular y en la web. Diseñé cada una de sus pantallas, y escribo su código.',
		stats: [
			{
				label: 'Recaudado antes del lanzamiento',
				value: `€${formatNumber(duvetRaised, 'es')}`,
				source: 'De inversionistas'
			},
			{ label: 'Pantallas que diseñé', value: '100%', source: 'Escritorio y móvil' },
			{
				label: 'Líneas de código',
				value: formatNumber(duvetLines.value, 'es'),
				source: `Seis repositorios, ${formatDay(duvetLines.measured, 'es')}`
			}
		],
		details: [
			[
				'Qué es',
				'Espacios con salas de texto y de voz, mensajes directos, grupos y llamadas, con la misma app en escritorio, en el celular y en la web.'
			],
			[
				'Por qué existe',
				'Las comunidades deberían ser dueñas de su casa. Duvet está hecho para que el lugar donde la gente habla no decida qué se puede decir.'
			],
			[
				'El diseño',
				'Cada pantalla es mía: un mismo lenguaje, tranquilo y táctil, en todos los dispositivos, con vidrio real de macOS y temas claro y oscuro que se sienten igual en todas partes.'
			],
			['El nombre', 'Le puse el nombre por "Duvet", de bôa.'],
			['Quién lo usa', 'Grupos de amigos y comunidades pequeñas que querían un lugar más tranquilo para hablar.'],
			[
				'Cómo se financia',
				`Con inversionistas, desde el primer día: €${formatNumber(duvetRaised, 'es')} recaudados antes del lanzamiento.`
			],
			[
				'Por dentro',
				'Una API y un gateway en Go con su propio servidor de voz, una app en Flutter para celulares y una app en Electrobun para escritorio, a la par función por función.'
			]
		],
		open: 'Abrir Duvet',
		download: { text: 'Descargar', hidden: ' Duvet' },
		source: { text: 'Código', hidden: ' fuente de Duvet, en GitHub' }
	},
	carousel: {
		label: 'Pantallas de Duvet',
		roledescription: 'carrusel',
		slide: 'diapositiva',
		position: (n, total) => `${n} de ${total}`,
		previous: 'Pantalla anterior',
		next: 'Pantalla siguiente',
		show: (n) => `Mostrar la pantalla ${n}`,
		announce: (n, total, caption) => `Pantalla ${n} de ${total}: ${caption}`
	},
	seyfert: {
		role: 'Creador y antiguo dueño',
		summary: [
			'Un framework en TypeScript para bots de Discord. Lo creé en junio de 2022 y diseñé su arquitectura: fácil por defecto, escalable por diseño.',
			'Hay desarrolladores que construyen sus bots de Discord sobre él, desde proyectos de fin de semana hasta bots en miles de servidores. Genera ingresos con donaciones y con mis asesorías privadas para desarrolladores de bots.'
		],
		stats: [
			{
				label: 'Estrellas en GitHub',
				value: formatNumber(seyfertStars.value, 'es'),
				source: formatDay(seyfertStars.measured, 'es')
			},
			{
				label: 'Instalaciones la semana pasada',
				value: formatNumber(seyfertInstalls.value, 'es'),
				source: `npm, ${formatDays(seyfertInstalls.from, seyfertInstalls.to, 'es')}`
			}
		],
		github: { text: 'GitHub', hidden: 'Seyfert en ' },
		sponsor: 'Patrocíname en GitHub'
	},
	range: { eyebrow: 'Repertorio', title: 'Lenguajes con los que he lanzado proyectos' }
};

export const portfolio: Record<Lang, typeof en> = { en, es };
