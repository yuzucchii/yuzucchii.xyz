/**
 * The numbers on /portfolio, with the days they were measured. Both languages format them from here
 * ("335,874" and "335.874"), so refreshing one means changing it once. README.md lists them under
 * "Numbers to refresh by hand".
 */
export const FIGURES = {
	/** Euros raised from investors before Duvet launched. */
	duvetRaised: 2000,
	/** Duvet's non-blank lines across its six repositories. */
	duvetLines: { value: 335_874, measured: '2026-11-28' },
	/** Seyfert's stars on GitHub. */
	seyfertStars: { value: 333, measured: '2026-11-28' },
	/** Seyfert's npm downloads over one week, first and last day included. */
	seyfertInstalls: { value: 3_216, from: '2026-11-21', to: '2026-11-27' }
} as const;
