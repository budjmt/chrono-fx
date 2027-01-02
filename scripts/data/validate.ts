/**
 * Invariants over the committed data (docs/spec.md §5.3 "validates them"). Run by the pipeline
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
import type { Topology } from 'topojson-specification';
import { DIGITAL_ASSETS } from '../../src/lib/data/assets.js';
import type { AssetMapData } from '../../src/lib/domain/asset-map.js';
import { ASSET_IDS, daysApart, pricedDays, type AssetPack } from '../../src/lib/domain/assets.js';
import { CONTEXT } from '../../src/lib/data/source-context.js';
import { CPI_CHECK_FROM, EXPLAINED_MOVES, MAX_FX_MOVE, MIN_CPI_RATIO } from './curation.js';
import { monthAt, monthNumber, periodOf, periodText, yearOf } from '../../src/lib/domain/period.js';
import type { Household } from '../../src/lib/domain/household.js';
import type { MapData } from '../../src/lib/domain/map.js';
import type { PlacesData } from '../../src/lib/domain/place-timeline.js';
import { checkHousehold } from './validate-household.js';
import { checkAssetMap } from './validate-asset-map.js';
import { checkMap, checkPlaces } from './validate-map.js';
import { BEGINNINGS } from './sources/beginnings.js';
import { ENDINGS } from './sources/endings.js';
import { Lineage } from '../../src/lib/domain/lineage.js';
import { pointAt } from '../../src/lib/domain/history.js';
import { convert } from '../../src/lib/domain/convert.js';
import type {
	AnnualSeries,
	Catalog,
	ConversionMethod,
	Currency,
	History,
	Monthly,
	MonthlySeries,
	RateSnapshot,
	Summary,
	Year
} from '../../src/lib/domain/types.js';

/**
 * Yearly rates that are an order of magnitude only: Mongolia 1930–42, Greece 1944, China 1948 and Guinea
 * 1972–77, where two sources differ threefold, and North Korea 1950–53 (R-174).
 */
const FX_TIER_E = new Set([
	'MNT',
	'X-GRR',
	'X-CNU',
	'X-CNN',
	'JPY',
	'GNS',
	'X-KPA',
	...['THB', 'X-ICP', 'X-KRY', 'X-TWY', 'X-CNM', 'X-CNF', 'X-MMJ', 'X-IDJ'],
	...[
		'X-CNG',
		'X-CNR',
		'X-CNJ',
		'X-XOP',
		'X-HRN',
		'X-IDP',
		'X-NGB',
		'X-VNQ',
		'X-GEA',
		'X-XTR',
		'X-FRM',
		'X-AMR'
	],
	// Carried or joined between dated rates of the 19th century.
	...['X-KRJ', 'X-MLC', 'X-NGC', 'X-INW']
]);

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

export interface DataFiles {
	catalog: Catalog;
	history: History;
	rates?: RateSnapshot;
	summary?: Summary;
	monthly?: Monthly;
	assets?: AssetPack;
	assetMap?: AssetMapData;
	household?: Household;
	map?: MapData;
	/** The map's borders, by the names in `map.borders`. */
	borders?: Record<string, Topology>;
	/** The rows of its timeline. */
	places?: PlacesData;
}

export function loadDataFiles(): DataFiles {
	const read = <T>(p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8')) as T;
	const map = read<MapData>('static/data/map/use.json');
	return {
		catalog: read<Catalog>('static/data/core/catalog.json'),
		history: read<History>('static/data/core/history.json'),
		rates: read<RateSnapshot>('static/data/rates/latest.json'),
		summary: read<Summary>('static/data/core/summary.json'),
		monthly: read<Monthly>('static/data/core/monthly.json'),
		assets: read<AssetPack>('static/data/packs/digital-assets.json'),
		assetMap: read<AssetMapData>('static/data/packs/asset-map.json'),
		household: read<Household>('static/data/core/household.json'),
		map,
		borders: Object.fromEntries(
			map.borders.map((b) => [b.file, read<Topology>(`static/data/map/${b.file}.json`)])
		),
		places: read<PlacesData>('static/data/map/places.json')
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
	// anchorAt finds the points either side of a year by their order.
	const anchors = s.anchors ?? [];
	for (let i = 1; i < anchors.length; i++)
		if (anchors[i]!.year < anchors[i - 1]!.year)
			problems.push(`${kind}.${key}: anchor ${anchors[i]!.year} after ${anchors[i - 1]!.year}`);
	for (const seg of s.segments) {
		const [from, to, src, tier, note] = seg;
		if (from > to || from < s.start || to > end)
			problems.push(`${kind}.${key}: segment ${from}–${to} outside ${s.start}–${end}`);
		if (!h.sources[src])
			problems.push(`${kind}.${key}: segment ${from}–${to} source index ${src} out of range`);
		if (note !== undefined && !h.notes?.[note])
			problems.push(`${kind}.${key}: segment ${from}–${to} note index ${note} out of range`);
		// E only for prices (Warsaw 1940–44, R-020), and for the yearly rates of FX_TIER_E.
		const allowE = kind === 'cpi' || FX_TIER_E.has(key);
		if (!['A', 'B', 'C', 'D', ...(allowE ? ['E'] : [])].includes(tier))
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

/** Beyond this factor in a month, a value is a unit mix-up unless it is rated D. */
const MAX_MONTH_MOVE = 10;

/**
 * Monthly data: every value rated and sourced, in a currency in use that month, inside a period
 * of high inflation, and (for a full year of prices) averaging to the yearly value.
 */
export function checkMonthly(m: Monthly, h: History, catalog: Catalog): string[] {
	const problems: string[] = [];
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	const lineage = new Lineage(h.lineage, (id) => byId.get(id));
	const each = (kind: string, key: string, s: MonthlySeries, economy: string | undefined) => {
		const start = periodOf(s.start);
		const first = monthNumber(start.year, start.month ?? 1);
		const tier = new Map<number, string>();
		for (const [from, to, src, t, note] of s.segments) {
			if (!m.sources[src]) problems.push(`monthly ${kind}.${key}: source index ${src}`);
			if (note !== undefined && !m.notes[note])
				problems.push(`monthly ${kind}.${key}: note index ${note}`);
			for (let i = from; i <= to; i++) {
				if (tier.has(i)) problems.push(`monthly ${kind}.${key}: month ${i} covered twice`);
				tier.set(i, t);
			}
		}
		s.values.forEach((v, i) => {
			if (v === null) return;
			const when = monthAt(first + i);
			const at = `monthly ${kind}.${key} ${periodText(when)}`;
			if (!Number.isFinite(v) || v <= 0) problems.push(`${at}: value ${v}`);
			if (!tier.has(i)) problems.push(`${at}: not covered by any segment`);
			if (
				!h.episodes?.some(
					(e) => e.economy === economy && e.from <= when.year && when.year <= e.to && e.months
				)
			)
				problems.push(`${at}: outside any period of high inflation`);
			if (kind === 'fx' && !lineage.inUse(key, when)) problems.push(`${at}: not in use then`);
			const prev = s.values[i - 1];
			if (!prev || tier.get(i) === 'D' || tier.get(i - 1) === 'D') return;
			if (v / prev > MAX_MONTH_MOVE || v / prev < 1 / MAX_MONTH_MOVE)
				problems.push(`${at}: moved ×${(v / prev).toPrecision(3)} in a month (unit error?)`);
		});
		if (kind !== 'cpi') return;
		for (let y = start.year; y <= monthAt(first + s.values.length - 1).year; y++) {
			const xs = s.values.slice(monthNumber(y, 1) - first, monthNumber(y, 12) - first + 1);
			const yearly = pointAt(h.cpi[key], y)?.value;
			if (y * 12 < first || xs.length < 12 || !yearly || xs.some((x) => x == null)) continue;
			const mean = xs.reduce((a: number, b) => a + b!, 0) / 12;
			if (Math.abs(mean / yearly - 1) > 1e-4)
				problems.push(`monthly cpi.${key} ${y}: months average ${mean}, not ${yearly}`);
		}
	};
	for (const [e, s] of Object.entries(m.cpi)) each('cpi', e, s, e);
	const pricesOf = (id: string) => byId.get(id)?.inflationOf ?? byId.get(id)?.economy;
	for (const [id, s] of Object.entries(m.fx)) each('fx', id, s, pricesOf(id));
	for (const [id, s] of Object.entries(m.days ?? {})) {
		const first = periodOf(s.start);
		if (pricesOf(id) !== s.economy) problems.push(`days ${id}: economy ${s.economy}`);
		s.values.forEach((v, i) => {
			if (v === null) return;
			if (!Number.isFinite(v) || v <= 0) problems.push(`days ${id} ${i}: value ${v}`);
			const runs = s.segments.filter(([a, b]) => a <= i && i <= b);
			if (runs.length !== 1) problems.push(`days ${id} ${i}: in ${runs.length} segments`);
		});
		for (const [, , src, , note] of s.segments)
			if (!m.sources[src] || (note !== undefined && !m.notes[note]))
				problems.push(`days ${id}: unknown source or note`);
		// The calendar is shown for a month on offer, so every day needs its month.
		if (
			!m.fx[id]?.values[
				monthNumber(first.year, first.month!) -
					monthNumber(periodOf(m.fx[id]!.start).year, periodOf(m.fx[id]!.start).month!)
			]
		)
			problems.push(`days ${id}: no monthly rate for ${s.start}`);
	}
	return problems;
}

/**
 * The digital assets' pack (R-148): each asset listed, under a code no currency has, with a positive
 * price every day from the first it is listed with to the pack's last or before; and none of it in
 * the exchange rates, prices, lineage or summary, whose licences differ.
 */
export function checkAssets(pack: AssetPack, { catalog, history, summary }: DataFiles): string[] {
	const problems: string[] = [];
	const listed = DIGITAL_ASSETS.map((c) => c.id);
	if (listed.join() !== ASSET_IDS.join() || listed.join() !== Object.keys(pack.assets).join())
		problems.push(`assets: listed ${listed}, priced ${Object.keys(pack.assets)}`);
	if (!pack.licence?.url || !pack.sources[0]?.license) problems.push('assets: no licence');
	for (const c of DIGITAL_ASSETS) {
		const s = pack.assets[c.id];
		if (!s) continue;
		if (c.economy) problems.push(`assets ${c.id}: has a price index`);
		if (s.key !== c.asset!.key || s.start !== c.asset!.pricesFrom)
			problems.push(`assets ${c.id}: priced as ${s.key} from ${s.start}`);
		if (daysApart(pricedDays(s).last, pack.through) < 0)
			problems.push(`assets ${c.id}: prices after ${pack.through}`);
		s.values.forEach((v, i) => {
			if (v !== null && !(Number.isFinite(v) && v > 0))
				problems.push(`assets ${c.id}: price ${v} on day ${i + 1}`);
		});
		if (s.values.at(-1) == null) problems.push(`assets ${c.id}: ends without a price`);
		if (
			catalog.currencies.some((x) => x.id === c.id) ||
			history.fx[c.id] ||
			summary?.currencies[c.id] ||
			history.lineage.some((l) => l.from === c.id || l.to === c.id)
		)
			problems.push(`assets ${c.id}: also in the core data`);
	}
	return problems;
}

export function validateData(files: DataFiles): string[] {
	const { catalog, history, rates, summary, monthly, assets, household, map, borders, places } =
		files;
	const problems: string[] = [];
	const ids = new Set(catalog.currencies.map((c) => c.id));

	// M3: every currency has a card (a summary entry; build-summary.ts) and an icon: the glyph
	// badge always, plus a sprite cell (with its image credited, I4) where it has one.
	if (!existsSync(resolve(root, 'src/lib/assets/icons.webp'))) problems.push('icon sprite missing');
	const cells = catalog.sprite?.count ?? 0;
	const credits = catalog.imageCredits ?? [];
	const assetIcons = Object.entries(catalog.assets ?? {}).map(([id, a]) => ({ id, ...a }));
	for (const c of [...catalog.currencies, ...assetIcons]) {
		if (c.icon && !(c.icon.cell >= 0 && c.icon.cell < cells))
			problems.push(`${c.id}: icon cell ${c.icon.cell} outside the sprite (${cells} cells)`);
		if (
			(c.icon?.kind === 'coin' ||
				c.icon?.kind === 'note' ||
				c.icon?.kind === 'object' ||
				c.icon?.kind === 'era-flag') &&
			!credits[c.icon.credit ?? -1]
		)
			problems.push(`${c.id}: image without a credit`);
		for (const i of c.images ?? [])
			if (i.other && (!credits[i.other.credit] || i.other.credit === i.credit))
				problems.push(`${c.id}: "${i.alt}" has another side without a credit of its own`);
		if (ids.has(c.id) && summary && !summary.currencies[c.id])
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

	// R-203: what came before or after a currency is a fact of history. What this catalogue holds, or what
	// a search found, never explains it (sourcing-guide, "Currency changes").
	const OURS =
		/\b(the|this) (app|catalogue|catalog) (has|does|counts|goes|follows|starts|ends|begins)|\bnot in the (app|catalogue)|\b(app|catalogue)’s (first|last|next|own|earliest)\b|\b(app|catalogue) has no\b|next (currency|money|unit|coin) in the (app|catalogue)|last account found/i;
	for (const { id, text } of [...BEGINNINGS, ...ENDINGS])
		if (OURS.test(text) || /\b(app|catalogue|catalog)\b/i.test(text))
			problems.push(`lineage ${id}: its reason is about the catalogue, not history: “${text}”`);
	for (const l of history.lineage)
		if (l.note && OURS.test(l.note))
			problems.push(`lineage ${l.from} → ${l.to}: its note is about the catalogue, not history`);

	// Lineage: endpoints exist, ratios positive, dates parse, sources known, no cycles.
	const sourceIds = new Set(history.sources.map((s) => s.id));
	// A reference's date is cited by year (citation.ts), so it must parse.
	for (const s of history.sources) {
		for (const [field, d] of [
			['date', s.ref?.date],
			['retrieved', s.ref?.retrieved]
		] as const) {
			if (d === undefined) continue;
			try {
				yearOf(d);
			} catch {
				problems.push(`source ${s.id}: ref ${field} ${d} is not ISO`);
			}
		}
	}
	// Pegs, devaluations and floats: on a currency in use then, against one that exists; one of a
	// kind a currency and date (the timeline keys its marks so).
	const eventKeys = new Set<string>();
	for (const e of history.events ?? []) {
		const name = `event ${e.currency} ${e.date}`;
		const key = `${e.currency} ${e.date} ${e.kind}`;
		if (eventKeys.has(key)) problems.push(`${name}: a second ${e.kind} that day`);
		eventKeys.add(key);
		const c = catalog.currencies.find((c) => c.id === e.currency);
		const year = Number(e.date.slice(0, 4));
		if (!c) problems.push(`${name}: no such currency`);
		else if ((c.validFrom ?? -Infinity) > year || (c.validTo ?? Infinity) < year)
			problems.push(`${name}: ${e.currency} not in use then`);
		if (!/^\d{4}(-\d{2}-\d{2})?$/.test(e.date))
			problems.push(`${name}: date not YYYY or YYYY-MM-DD`);
		if ((e.rate === undefined) !== (e.against === undefined))
			problems.push(`${name}: a rate needs what it is against, and the other way round`);
		if (e.against && !ids.has(e.against)) problems.push(`${name}: no such currency ${e.against}`);
		if (e.rate !== undefined && !(e.rate > 0)) problems.push(`${name}: rate not positive`);
		if (!sourceIds.has(e.source)) problems.push(`${name}: source ${e.source} not listed`);
	}
	const next = new Map<string, (typeof history.lineage)[number][]>();
	const pairs = new Set<string>();
	for (const l of history.lineage) {
		const name = `lineage ${l.from}→${l.to}`;
		// One link a pair: a second, added separately, would show twice and may disagree. Two units
		// used side by side may have one more, where the second is later the first's regional successor.
		const pair = `${name}${l.alongside ? ' alongside' : ''}`;
		const other = history.lineage.find((o) => o !== l && o.from === l.from && o.to === l.to);
		if (
			pairs.has(pair) ||
			(other && !(l.alongside ? other.regional : l.regional && other.alongside))
		)
			problems.push(`${name}: linked twice`);
		pairs.add(pair);
		if (!ids.has(l.from) || !ids.has(l.to)) problems.push(`${name}: endpoint not in the catalog`);
		if (!(Number.isFinite(l.ratio) && l.ratio > 0)) problems.push(`${name}: ratio ${l.ratio}`);
		try {
			yearOf(l.date);
		} catch {
			problems.push(`${name}: date ${l.date} is not ISO`);
		}
		if (!sourceIds.has(l.source))
			problems.push(`${name}: source ${l.source} not in history.sources`);
		// A regional successor has no rate between the two, so nothing may convert through it.
		if (l.regional && !l.informational) problems.push(`${name}: regional but not informational`);
		// Both units stayed in use, each with its own value, so nothing converts through it either.
		if (l.alongside && (!l.informational || l.regional))
			problems.push(`${name}: alongside needs informational, and can't be regional`);
		// The note's wording and the flag say the same thing; keep them together.
		if (/regional successor/i.test(l.note ?? '') !== Boolean(l.regional))
			problems.push(
				`${name}: a note calling it a regional successor needs regional, and the reverse`
			);
		next.set(l.from, [...(next.get(l.from) ?? []), l]);
	}
	// Every gap in the lineage is explained (R-199): a dated currency with no predecessor has a cited
	// beginning, and one that ended with no successor a cited ending. Units used side by side
	// (`alongside`) are neither. And no reason is kept for a gap that a link has filled.
	const became = new Set(history.lineage.filter((l) => !l.alongside).map((l) => l.from));
	const followed = new Set(history.lineage.filter((l) => !l.alongside).map((l) => l.to));
	const begun = new Set(BEGINNINGS.map((b) => b.id));
	const ended = new Set(ENDINGS.map((e) => e.id));
	for (const c of catalog.currencies) {
		if (c.validFrom !== undefined && !followed.has(c.id) && !begun.has(c.id))
			problems.push(`lineage ${c.id}: no predecessor and no beginning (sources/beginnings.ts)`);
		if (followed.has(c.id) && begun.has(c.id))
			problems.push(`lineage ${c.id}: a beginning, but it has a predecessor`);
		if (c.validTo !== undefined && !became.has(c.id) && !ended.has(c.id))
			problems.push(`lineage ${c.id}: no successor and no ending (sources/endings.ts)`);
		if (became.has(c.id) && ended.has(c.id))
			problems.push(`lineage ${c.id}: an ending, but it has a successor`);
	}
	// A currency that ended and has several successors needs a primarySuccessor, or conversions
	// from it stop where it ended (ESP has EUR and, from 1975, Equatorial Guinea's GQE).
	const byIdForLineage = new Map(catalog.currencies.map((c) => [c.id, c]));
	for (const [from, links] of next) {
		const used = links.filter((l) => !l.informational);
		if (
			byIdForLineage.get(from)?.validTo !== undefined &&
			used.length > 1 &&
			!used.some((l) => l.primarySuccessor)
		)
			problems.push(
				`lineage ${from}: ${used.length} successors (${used.map((l) => l.to).join(', ')}) and no primarySuccessor`
			);
	}
	// A cycle is an error unless its changeovers run forward in time: a country that left a
	// currency and came back to it (Mali left the CFA franc in 1962 and returned in 1984).
	const visiting = new Set<string>();
	const done = new Set<string>();
	const visit = (id: string, path: (typeof history.lineage)[number][]): void => {
		if (done.has(id)) return;
		if (visiting.has(id)) {
			const loop = path.slice(path.findIndex((l) => l.from === id));
			// From its earliest changeover, wherever the walk happened to enter it.
			const all = loop.map((l) => yearOf(l.date));
			const first = all.indexOf(Math.min(...all));
			const years = [...all.slice(first), ...all.slice(0, first)];
			if (!years.every((y, i) => i === 0 || y > years[i - 1]!))
				problems.push(`lineage cycle: ${[...loop.map((l) => l.from), id].join(' → ')}`);
			return;
		}
		visiting.add(id);
		for (const l of next.get(id) ?? []) visit(l.to, [...path, l]);
		visiting.delete(id);
		done.add(id);
	};
	for (const id of next.keys()) visit(id, []);

	// Every non-lineage source is described for the Sources panel, and every description is used.
	const lineageSources = new Set(history.lineage.map((l) => l.source));
	const used = new Set([
		...catalog.sources.map((s) => s.id),
		...history.sources.map((s) => s.id),
		...(rates?.sources.map((s) => s.id) ?? []),
		...(assets?.sources.map((s) => s.id) ?? []),
		...(household ? [household.source.id] : []),
		...(map?.sources ?? []).map((s) => s.id)
	]);
	for (const id of used)
		if (!lineageSources.has(id) && !CONTEXT[id]) problems.push(`source ${id}: no CONTEXT entry`);
	for (const id of Object.keys(CONTEXT))
		if (!used.has(id) && CONTEXT[id]!.group !== 'rates')
			problems.push(`CONTEXT.${id}: describes a source no data file uses`);

	// Prices of single products: one series a product and currency, positive, sourced, trimmed.
	const products = new Set<string>();
	for (const q of history.quantities ?? []) {
		const name = `quantities.${q.measure}.${q.currency}`;
		if (products.has(name)) problems.push(`${name}: twice`);
		products.add(name);
		if (!ids.has(q.currency)) problems.push(`${name}: no such currency`);
		if (!sourceIds.has(q.source)) problems.push(`${name}: source ${q.source} not listed`);
		// A loaf is no quantity until its weight is given (R-149).
		if (q.measure === 'bread' && !/pound|gram|ounce/.test(q.unit))
			problems.push(`${name}: unit “${q.unit}” gives no weight`);
		if (q.values[0] == null || q.values.at(-1) == null)
			problems.push(`${name}: starts or ends with a year without a price`);
		q.values.forEach((v, i) => {
			if (v !== null && !(Number.isFinite(v) && v > 0))
				problems.push(`${name}[${q.start + i}]: value ${v} not positive`);
		});
	}

	if (assets) problems.push(...checkAssets(assets, files));
	if (files.assetMap) problems.push(...checkAssetMap(files.assetMap));
	if (monthly) problems.push(...checkMonthly(monthly, history, catalog));
	if (household) problems.push(...checkHousehold(household, history, catalog));
	if (map && borders)
		problems.push(...checkMap(map, borders, catalog, new Date().getUTCFullYear()));
	if (map && places) problems.push(...checkPlaces(map, places.places, new Date().getUTCFullYear()));

	// Catalog: validity years in order.
	for (const c of catalog.currencies)
		if (c.validFrom !== undefined && c.validTo !== undefined && c.validFrom > c.validTo)
			problems.push(`catalog ${c.id}: valid ${c.validFrom}–${c.validTo}`);

	problems.push(...checkContinuity(catalog, history));

	return problems;
}

/** The first year the timeline must reach: the denarius's (211 BCE). */
export const CONTINUITY_FROM: Year = -210;
const CONTINUITY_METHODS: ConversionMethod[] = ['cti', 'itc', 'metal', 'wheat', 'labour'];

/**
 * Continuity (docs/research/deep-history-backlog.md §6): every year from 211 BCE to the last
 * year of US prices has some currency in use that converts, by some method, to US dollars of
 * that last year. Gaps are listed as runs of years.
 */
export function checkContinuity(catalog: Catalog, history: History): string[] {
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	const lineage = new Lineage(history.lineage, (id) => byId.get(id));
	const ctx = {
		snapshot: {
			date: '2000-01-01',
			generatedAt: '',
			base: 'USD',
			rates: {},
			sources: []
		} as RateSnapshot,
		history,
		lineage
	};
	const us = history.cpi['US'];
	if (!us) return ['continuity: no US prices'];
	const last = us.start + us.values.length - 1;
	// Old currencies first: they're the ones that can fail; most years then stop at the first try.
	const dated = catalog.currencies
		.filter((c) => c.validFrom !== undefined)
		.sort((a, b) => a.validFrom! - b.validFrom!);
	const inUse = (c: Currency, year: Year) => c.validFrom! <= year && year <= (c.validTo ?? last);
	const converts = (c: Currency, year: Year, method: ConversionMethod) =>
		convert(
			{
				amount: 1,
				from: { currency: c.id, pin: { year } },
				to: { currency: 'USD', pin: { year: last } },
				method
			},
			ctx
		).ok;
	const search = (year: Year) => {
		for (const c of dated) {
			if (!inUse(c, year)) continue;
			const method = CONTINUITY_METHODS.find((m) => converts(c, year, m));
			if (method) return { c, method };
		}
		return undefined;
	};
	const usd = dated.find((c) => c.id === 'USD');
	// What converted the year before, tried first: it mostly does again.
	let found: ReturnType<typeof search>;
	const gaps: [Year, Year][] = [];
	for (let year = CONTINUITY_FROM; year <= last; year++) {
		if (year >= 1800 && usd && inUse(usd, year)) continue;
		if (found && inUse(found.c, year) && converts(found.c, year, found.method)) continue;
		found = search(year);
		if (found) continue;
		const prev = gaps.at(-1);
		if (prev && prev[1] === year - 1) prev[1] = year;
		else gaps.push([year, year]);
	}
	return gaps.map(
		([a, b]) =>
			`continuity: no currency converts to today in ${a === b ? periodYear(a) : `${periodYear(a)}–${periodYear(b)}`}`
	);
}

const periodYear = (y: Year) => (y <= 0 ? `${1 - y} BCE` : `${y}`);

if (import.meta.url === `file://${process.argv[1]}`) {
	const problems = validateData(loadDataFiles());
	for (const p of problems) console.error(`✗ ${p}`);
	console.log(problems.length ? `${problems.length} problems` : '✓ Data is valid');
	process.exit(problems.length ? 1 : 0);
}
