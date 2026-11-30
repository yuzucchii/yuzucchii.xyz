import type { Lang } from '#lib/i18n.ts';

/** Contact: /contact and /es/contact, with the Duvet card. */
const en = {
	seoTitle: 'yuzucchii: contact',
	description: "Talk to me on Duvet. It's the platform I built, so it's where I answer first.",
	eyebrow: 'Contact',
	title: 'Talk to me on Duvet.',
	lead: "It's the platform I built, so it's where I answer first. Scan my code with Duvet on your phone, or add my ID.",
	elsewhere: 'Elsewhere',
	sponsor: 'Sponsor on GitHub',
	tuitaFrame: "@yuzu's profile on tuita",
	card: {
		code: "yuzucchii's Duvet code: a QR code of their Duvet user ID",
		copy: 'Copy Duvet ID',
		copied: 'Copied',
		get: 'Get Duvet',
		/** Duvet's apps are in English, so the Spanish hint keeps the tab's English name, Friends. */
		hint: 'In Duvet on your phone, open Friends and tap the scan button.'
	}
};

const es: typeof en = {
	seoTitle: 'yuzucchii: contacto',
	description: 'Háblame por Duvet. Es la plataforma que construí, así que es donde respondo primero.',
	eyebrow: 'Contacto',
	title: 'Háblame por Duvet.',
	lead: 'Es la plataforma que construí, así que es donde respondo primero. Escanea mi código con Duvet en tu celular, o agrega mi ID.',
	elsewhere: 'En otros sitios',
	sponsor: 'Patrocíname en GitHub',
	tuitaFrame: 'Perfil de @yuzu en tuita',
	card: {
		code: 'Código de Duvet de yuzucchii: un código QR con su ID de usuario de Duvet',
		copy: 'Copiar ID de Duvet',
		copied: 'Copiado',
		get: 'Descargar Duvet',
		hint: 'En Duvet, desde tu celular, abre Friends y toca el botón de escanear.'
	}
};

export const contact: Record<Lang, typeof en> = { en, es };
