const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A calendar day, "2026-11-28", written the way the design writes dates: "28 Nov 2026". */
export function formatDay(day: string): string {
	const [year, month, date] = day.split('-').map(Number);
	return `${date} ${MONTHS[month - 1]} ${year}`;
}

/** A calendar day as the RFC 822 date RSS wants, at noon UTC so no reader moves it to the day before. */
export function rfc822(day: string): string {
	return new Date(`${day}T12:00:00Z`).toUTCString();
}
