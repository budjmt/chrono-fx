/**
 * Every citation behind hand-curated data, gathered in one place, and the check that each quote
 * appears in its source. `pnpm data:citations` fetches any article not cached yet, then checks;
 * Vitest runs the check against the cache (citations.test.ts).
 */
import { checkCitations, fetchMissing, type Citation } from './cite.js';
import {
	EXCHANGE_CONTROLS,
	EXPLAINED_MOVES,
	FX_EXCLUDE,
	FX_PEGS,
	UNIT_RESTATEMENTS
} from './curation.js';
import { SILVER_CITES } from './sources/us-mint.js';
import { CITED_SUBUNITS } from './subunits.js';
import {
	ARTICLES,
	CITED_SYMBOLS,
	SIGNS_SINCE,
	SYMBOLS_BEFORE,
	NOTATIONS,
	FLAG_ERAS,
	FORMER_NAMES,
	PRE_DECIMAL,
	WITHDRAWN_TERRITORIES
} from './overrides.js';

export function allCitations(): { label: string; cite: Citation }[] {
	return [
		...Object.entries(FORMER_NAMES).flatMap(([t, e]) =>
			e.map((x) => ({ label: `FORMER_NAMES.${t} (${x.names.join(', ')})`, cite: x.cite }))
		),
		...Object.entries(WITHDRAWN_TERRITORIES).map(([code, t]) => ({
			label: `WITHDRAWN_TERRITORIES.${code} (${t.name})`,
			cite: t.cite
		})),
		...Object.entries(ARTICLES).map(([id, cite]) => ({ label: `ARTICLES.${id}`, cite })),
		...Object.entries(NOTATIONS).map(([id, n]) => ({ label: `NOTATIONS.${id}`, cite: n.cite })),
		...Object.entries(SYMBOLS_BEFORE).flatMap(([id, list]) =>
			list.map((e) => ({
				label: `SYMBOLS_BEFORE.${id} (${e.symbol ?? 'none'} to ${e.until})`,
				cite: e.cite
			}))
		),
		...Object.entries(SIGNS_SINCE).map(([id, s]) => ({
			label: `SIGNS_SINCE.${id} (${s.since})`,
			cite: s.cite
		})),
		...Object.entries(CITED_SYMBOLS).map(([id, s]) => ({
			label: `CITED_SYMBOLS.${id} (${s.symbol})`,
			cite: s.cite
		})),
		...Object.entries(FLAG_ERAS).flatMap(([id, eras]) =>
			eras.map((e) => ({ label: `FLAG_ERAS.${id} ${e.file}`, cite: e.cite }))
		),
		...Object.entries(PRE_DECIMAL).map(([id, p]) => ({ label: `PRE_DECIMAL.${id}`, cite: p.cite })),
		...Object.entries(CITED_SUBUNITS).map(([id, s]) => ({
			label: `CITED_SUBUNITS.${id}`,
			cite: s.cite
		})),
		...EXCHANGE_CONTROLS.map((x) => ({
			label: `EXCHANGE_CONTROLS ${x.ids.join('/')} ${x.from}–${x.to}`,
			cite: x.cite
		})),
		...Object.entries(EXPLAINED_MOVES).map(([k, cite]) => ({
			label: `EXPLAINED_MOVES ${k}`,
			cite
		})),
		...SILVER_CITES,
		...FX_PEGS.map((x) => ({ label: `FX_PEGS ${x.id} ${x.years.join('–')}`, cite: x.cite })),
		...UNIT_RESTATEMENTS.map((x) => ({
			label: `UNIT_RESTATEMENTS ${x.area} ${x.years.join('–')}`,
			cite: x.cite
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
