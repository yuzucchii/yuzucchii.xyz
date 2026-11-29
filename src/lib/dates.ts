import type { Lang } from './i18n';

const MONTHS: Record<Lang, string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
};

function parts(day: string): [number, number, number] {
	const [year, month, date] = day.split('-').map(Number);
	return [year, month, date];
}

/** A calendar day, "2026-11-28", written the way the design writes dates: "28 Nov 2026", or "28 nov 2026" in Spanish. */
export function formatDay(day: string, lang: Lang = 'en'): string {
	const [year, month, date] = parts(day);
	return `${date} ${MONTHS[lang][month - 1]} ${year}`;
}

/** A run of days: "21–27 Nov 2026" within one month, "28 Nov 2026 – 4 Dec 2026" across two. */
export function formatDays(from: string, to: string, lang: Lang = 'en'): string {
	const [fromYear, fromMonth, fromDate] = parts(from);
	const [toYear, toMonth] = parts(to);
	if (fromYear === toYear && fromMonth === toMonth) return `${fromDate}–${formatDay(to, lang)}`;
	return `${formatDay(from, lang)} – ${formatDay(to, lang)}`;
}

/** A calendar day as the RFC 822 date RSS wants, at noon UTC so no reader moves it to the day before. */
export function rfc822(day: string): string {
	return new Date(`${day}T12:00:00Z`).toUTCString();
}
