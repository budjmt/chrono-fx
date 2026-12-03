/**
 * Invariants over the committed data (README §5.3 "validates them"). Run by the pipeline
 * (`pnpm data:validate`) and by Vitest (validate.test.ts), so a broken file fails CI.
 *
 * Structural checks: every value covered by a segment, indices in range, lineage endpoints in
 * the catalog, positive ratios, no cycles, every source described for the Sources panel.
 * Plausibility checks, for the kinds of error the data audit found: an exchange rate jumping
 * more than 10× in a year (a unit mix-up, like Clio's 1924 Reichsmark in paper marks) or a
 * price index falling more than 20% in a year (Greece 1956), unless rated D or explained.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTEXT } from '../../src/lib/data/source-context.js';
import { CPI_CHECK_FROM, EXPLAINED_MOVES, MAX_FX_MOVE, MIN_CPI_RATIO } from './curation.js';
import { yearOf } from '../../src/lib/domain/period.js';
import type {
	AnnualSeries,
	Catalog,
	History,
	RateSnapshot,
	Summary,
	Year
} from '../../src/lib/domain/types.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

export interface DataFiles {
	catalog: Catalog;
	history: History;
	rates?: RateSnapshot;
	summary?: Summary;
}

export function loadDataFiles(): DataFiles {
	const read = <T>(p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8')) as T;
	return {
		catalog: read<Catalog>('static/data/core/catalog.json'),
		history: read<History>('static/data/core/history.json'),
		rates: read<RateSnapshot>('static/data/rates/latest.json'),
		summary: read<Summary>('static/data/core/summary.json')
	};
}

function checkSeries(
	kind: 'fx' | 'cpi',
	key: string,
	s: AnnualSeries,
	h: History,
	problems: string[]
): void {
	const at = (y: Year) => `${kind}.${key}[${y}]`;
	const end = s.start + s.values.length - 1;
	const tierOf = new Map<Year, string>();
	for (const seg of s.segments) {
		const [from, to, src, tier, note] = seg;
		if (from > to || from < s.start || to > end)
			problems.push(`${kind}.${key}: segment ${from}–${to} outside ${s.start}–${end}`);
		if (!h.sources[src])
			problems.push(`${kind}.${key}: segment ${from}–${to} source index ${src} out of range`);
		if (note !== undefined && !h.notes?.[note])
			problems.push(`${kind}.${key}: segment ${from}–${to} note index ${note} out of range`);
		if (!['A', 'B', 'C', 'D'].includes(tier))
			problems.push(`${kind}.${key}: segment ${from}–${to} tier ${tier}`);
		for (let y = from; y <= to; y++) {
			if (tierOf.has(y)) problems.push(`${at(y)}: covered by two segments`);
			tierOf.set(y, tier);
		}
	}
	const breaks = new Set(s.breaks ?? []);
	s.values.forEach((v, i) => {
		const y = s.start + i;
		if (v === null) return;
		if (!Number.isFinite(v) || v <= 0) problems.push(`${at(y)}: value ${v} not positive`);
		if (!tierOf.has(y)) problems.push(`${at(y)}: value not covered by any segment`);
		const prev = s.values[i - 1];
		if (prev == null || breaks.has(y) || EXPLAINED_MOVES[`${kind}.${key}:${y}`]) return;
		const ratio = v / prev;
		const rough = tierOf.get(y) === 'D' || tierOf.get(y - 1) === 'D';
		if (kind === 'fx' && !rough && (ratio > MAX_FX_MOVE || ratio < 1 / MAX_FX_MOVE))
			problems.push(`${at(y)}: rate moved ×${ratio.toPrecision(3)} in a year (unit error?)`);
		if (kind === 'cpi' && !rough && y >= CPI_CHECK_FROM && ratio < MIN_CPI_RATIO)
			problems.push(`${at(y)}: prices fell ${((1 - ratio) * 100).toFixed(0)}% in a year`);
	});
}

export function validateData({ catalog, history, rates, summary }: DataFiles): string[] {
	const problems: string[] = [];
	const ids = new Set(catalog.currencies.map((c) => c.id));

	// M3: every currency has a card (a summary entry; build-summary.ts) and an icon: the glyph
	// badge always, plus a sprite cell (with its image credited, I4) where it has one.
	if (!existsSync(resolve(root, 'src/lib/assets/icons.webp'))) problems.push('icon sprite missing');
	const cells = catalog.sprite?.count ?? 0;
	const credits = catalog.imageCredits ?? [];
	for (const c of catalog.currencies) {
		if (c.icon && !(c.icon.cell >= 0 && c.icon.cell < cells))
			problems.push(`${c.id}: icon cell ${c.icon.cell} outside the sprite (${cells} cells)`);
		if (
			(c.icon?.kind === 'coin' || c.icon?.kind === 'note' || c.icon?.kind === 'era-flag') &&
			!credits[c.icon.credit ?? -1]
		)
			problems.push(`${c.id}: image without a credit`);
		if (summary && !summary.currencies[c.id])
			problems.push(`${c.id}: no summary (pnpm data:summary)`);
	}
	for (const id of Object.keys(summary?.currencies ?? {}))
		if (!ids.has(id)) problems.push(`summary.${id}: not in the catalog`);

	for (const [id, s] of Object.entries(history.fx)) {
		if (!ids.has(id)) problems.push(`fx.${id}: not in the catalog`);
		checkSeries('fx', id, s, history, problems);
	}
	for (const [e, s] of Object.entries(history.cpi)) {
		if (!history.economies[e]) problems.push(`cpi.${e}: economy has no name`);
		checkSeries('cpi', e, s, history, problems);
	}

	// Lineage: endpoints exist, ratios positive, dates parse, sources known, no cycles.
	const sourceIds = new Set(history.sources.map((s) => s.id));
	const next = new Map<string, string[]>();
	for (const l of history.lineage) {
		const name = `lineage ${l.from}→${l.to}`;
		if (!ids.has(l.from) || !ids.has(l.to)) problems.push(`${name}: endpoint not in the catalog`);
		if (!(Number.isFinite(l.ratio) && l.ratio > 0)) problems.push(`${name}: ratio ${l.ratio}`);
		try {
			yearOf(l.date);
		} catch {
			problems.push(`${name}: date ${l.date} is not ISO`);
		}
		if (!sourceIds.has(l.source))
			problems.push(`${name}: source ${l.source} not in history.sources`);
		next.set(l.from, [...(next.get(l.from) ?? []), l.to]);
	}
	const visiting = new Set<string>();
	const done = new Set<string>();
	const visit = (id: string, path: string[]): void => {
		if (done.has(id)) return;
		if (visiting.has(id)) {
			problems.push(`lineage cycle: ${[...path, id].join(' → ')}`);
			return;
		}
		visiting.add(id);
		for (const n of next.get(id) ?? []) visit(n, [...path, id]);
		visiting.delete(id);
		done.add(id);
	};
	for (const id of next.keys()) visit(id, []);

	// Every non-lineage source is described for the Sources panel, and every description is used.
	const lineageSources = new Set(history.lineage.map((l) => l.source));
	const used = new Set([
		...catalog.sources.map((s) => s.id),
		...history.sources.map((s) => s.id),
		...(rates?.sources.map((s) => s.id) ?? [])
	]);
	for (const id of used)
		if (!lineageSources.has(id) && !CONTEXT[id]) problems.push(`source ${id}: no CONTEXT entry`);
	for (const id of Object.keys(CONTEXT))
		if (!used.has(id) && !['frankfurter', 'fawazahmed0'].includes(id))
			problems.push(`CONTEXT.${id}: describes a source no data file uses`);

	// Catalog: validity years in order.
	for (const c of catalog.currencies)
		if (c.validFrom !== undefined && c.validTo !== undefined && c.validFrom > c.validTo)
			problems.push(`catalog ${c.id}: valid ${c.validFrom}–${c.validTo}`);

	return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const problems = validateData(loadDataFiles());
	for (const p of problems) console.error(`✗ ${p}`);
	console.log(problems.length ? `${problems.length} problems` : '✓ Data is valid');
	process.exit(problems.length ? 1 : 0);
}
