/**
 * Every citation behind hand-curated data, gathered in one place, and the check that each quote
 * appears in its source. `pnpm data:citations` fetches any article not cached yet, then checks;
 * Vitest runs the check against the cache (citations.test.ts).
 */
import { checkCitations, fetchMissing, type Citation } from './cite.js';
import { EXCHANGE_CONTROLS, EXPLAINED_MOVES, FX_EXCLUDE } from './curation.js';
import { FORMER_NAMES, PRE_DECIMAL } from './overrides.js';

export function allCitations(): { label: string; cite: Citation }[] {
	return [
		...Object.entries(FORMER_NAMES).flatMap(([t, e]) =>
			e.map((x) => ({ label: `FORMER_NAMES.${t} (${x.names.join(', ')})`, cite: x.cite }))
		),
		...Object.entries(PRE_DECIMAL).map(([id, p]) => ({ label: `PRE_DECIMAL.${id}`, cite: p.cite })),
		...EXCHANGE_CONTROLS.map((x) => ({
			label: `EXCHANGE_CONTROLS ${x.ids.join('/')} ${x.from}–${x.to}`,
			cite: x.cite
		})),
		...Object.entries(EXPLAINED_MOVES).map(([k, cite]) => ({
			label: `EXPLAINED_MOVES ${k}`,
			cite
		})),
		...FX_EXCLUDE.flatMap((x) =>
			x.cite ? [{ label: `FX_EXCLUDE ${x.id} ${x.years.join('–')}`, cite: x.cite }] : []
		)
	];
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const cites = allCitations();
	await fetchMissing(cites.map((c) => c.cite));
	const problems = checkCitations(cites);
	for (const p of problems) console.error(`✗ ${p}`);
	console.log(
		problems.length ? `${problems.length} problems` : `✓ ${cites.length} citations checked`
	);
	process.exit(problems.length ? 1 : 0);
}
