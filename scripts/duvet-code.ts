// Draws the Duvet code of DUVET_ID (src/lib/site.ts) into src/lib/duvet-code.ts: `bun run duvet-code`.
//
// A Duvet code is the QR a friend scans with Duvet on their phone to find someone. It holds their user ID and nothing
// else, and is drawn here as Duvet's apps draw it (the desktop's src/lib/duvet-code.ts, mobile's lib/duvet_code.dart):
// the ID in upper case, QR's alphanumeric mode, version 4 at error correction H; each dark module a square dot a
// little smaller than its module; and the centre nine modules by nine cleared for the avatar. What's written is the
// dots' path alone, for the 200 by 200 viewBox of DuvetCard.svelte, which draws the three eyes itself: they sit in the
// same place in every code of this version.
import { writeFileSync } from 'node:fs';
import qrcodeGenerator from 'qrcode-generator';
import { DUVET_ID } from '../src/lib/site';

const VERSION = 4;
const MODULES = 17 + 4 * VERSION;
const VIEW = 200;
const CELL = VIEW / MODULES;
/** A dot's side, of its module's. */
const DOT = 0.84;
const FINDER = 7;
/** The side, in modules, of the square cleared at the code's centre for the avatar. */
const CLEARING = 9;

const inFinder = (row: number, col: number) => {
	const far = MODULES - FINDER;
	return (row < FINDER && col < FINDER) || (row < FINDER && col >= far) || (row >= far && col < FINDER);
};
const inClearing = (row: number, col: number) => {
	const [centre, reach] = [(MODULES - 1) / 2, (CLEARING - 1) / 2];
	return Math.abs(row - centre) <= reach && Math.abs(col - centre) <= reach;
};

const code = qrcodeGenerator(VERSION, 'H');
code.addData(DUVET_ID.toUpperCase(), 'Alphanumeric');
code.make();

const n = (value: number) => String(Math.round(value * 100) / 100);
const side = n(CELL * DOT);
let dots = '';
for (let row = 0; row < MODULES; row++) {
	for (let col = 0; col < MODULES; col++) {
		if (!code.isDark(row, col) || inFinder(row, col) || inClearing(row, col)) continue;
		const inset = (CELL * (1 - DOT)) / 2;
		dots += `M${n(col * CELL + inset)} ${n(row * CELL + inset)}h${side}v${side}h-${side}z`;
	}
}

const file =
	`// Written by \`bun run duvet-code\` (scripts/duvet-code.ts) from DUVET_ID: run it again rather than edit this.\n\n` +
	`/** The dots of the Duvet code of ${DUVET_ID}, for DuvetCard.svelte's 200 by 200 viewBox. */\n` +
	`export const DUVET_CODE_DOTS =\n\t'${dots}';\n`;
writeFileSync(new URL('../src/lib/duvet-code.ts', import.meta.url), file);
console.log(`src/lib/duvet-code.ts: the code of ${DUVET_ID}, ${dots.length} characters of dots`);
