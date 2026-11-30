import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	/**
	 * The optional language segment of src/routes/[[lang=lang]]/: "es" only. English pages have no segment, so
	 * /portfolio is English and /es/portfolio is Spanish; /en/portfolio doesn't exist.
	 */
	lang: (param) => (param === 'es' ? param : undefined)
});
