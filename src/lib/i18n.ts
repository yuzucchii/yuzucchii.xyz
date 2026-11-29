/**
 * The site's two languages. English pages live at the root (/portfolio); Spanish ones under /es
 * (/es/portfolio), through the optional segment in src/routes/[[lang=lang]]/. There's no redirect by
 * browser language: every page links to its twin, and the head tells search engines about both.
 */

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** A page's language, from its URL path. Works on every page, the 404 and error pages included. */
export function langOf(pathname: string): Lang {
	return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}

/** The path of a page in a language, from its English path: localize('/portfolio', 'es') is '/es/portfolio'. */
export function localize(path: string, lang: Lang): string {
	if (lang === 'en') return path;
	return path === '/' ? '/es' : `/es${path}`;
}

/** A page's English path, from its path in either language: unlocalize('/es/portfolio') is '/portfolio'. */
export function unlocalize(pathname: string): string {
	if (pathname === '/es') return '/';
	return pathname.startsWith('/es/') ? pathname.slice('/es'.length) : pathname;
}

/** Each language's name, written in that language: the switch in the nav links to the other one. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', es: 'Español' };

/** Open Graph locales. The Spanish is written for Latin America (Colombian usage, with tú). */
export const OG_LOCALES: Record<Lang, string> = { en: 'en_US', es: 'es_LA' };

/** Number formats: "335,874" in English, "335.874" in Spanish, as written in Colombia. */
const NUMBER_LOCALES: Record<Lang, string> = { en: 'en-US', es: 'es-CO' };

/** A whole number in the language's grouping: 335874 is "335,874" or "335.874". */
export function formatNumber(value: number, lang: Lang): string {
	return new Intl.NumberFormat(NUMBER_LOCALES[lang]).format(value);
}
