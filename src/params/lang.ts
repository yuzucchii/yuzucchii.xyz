import type { ParamMatcher } from '@sveltejs/kit';

/**
 * The optional language segment of src/routes/[[lang=lang]]/: "es" only. English pages have no segment, so
 * /portfolio is English and /es/portfolio is Spanish; /en/portfolio doesn't exist.
 */
export const match = ((param: string): param is 'es' => param === 'es') satisfies ParamMatcher;
