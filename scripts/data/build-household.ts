/**
 * Builds static/data/core/household.json: the World Bank's household purchasing-power factors by
 * economy and year, checked and rated by the rules in household.ts (R-063). It reads the catalog and
 * history as built, for the money in use and the rates to check against, and changes neither.
 *
 * Run: pnpm data:household (--report lists every year left out; --refresh downloads again)
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Household, HouseholdPlace } from '../../src/lib/domain/household.js';
import { pointAt } from '../../src/lib/domain/history.js';
import { utcDateOf, yearOf } from '../../src/lib/domain/period.js';
import type {
	Catalog,
	CurrencyId,
	History,
	LineageLink,
	Year
} from '../../src/lib/domain/types.js';
import { auditPlace, BASES, packPlace, REASONS, runs, type WdiSeries } from './household.js';
import { EXTRA_PERIODS, PRE_ISO, VALIDITY_FIXES } from './lineage.js';
import { isMarketRate } from './market-basis.js';
import { cachedJson } from './sources/fetch.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(root, 'static/data/core/household.json');
const read = <T>(p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8')) as T;

export const INDICATOR = 'PA.NUS.PRVT.PP';
const FIRST: Year = 1990;

interface Meta {
	pages: number;
	total: number;
	lastupdated: string;
}
interface Row {
	country: { id: string };
	date: string;
	value: number | null;
	footnote?: string;
}

// Beside .cache/sources, not in it: the newest file there dates every other data set's reference.
const file = (name: string) => `../household/${name}.json`;

async function wdi(indicator: string): Promise<{ release: string; series: WdiSeries }> {
	const [meta, rows] = await cachedJson<[Meta, Row[]]>(
		file(indicator),
		`https://api.worldbank.org/v2/country/all/indicator/${indicator}?format=json&per_page=30000&date=${FIRST}:2030&footnote=y`
	);
	if (meta.pages !== 1 || meta.total !== rows.length)
		throw new Error(`${indicator}: ${rows.length} of ${meta.total} rows`);
	const series = new Map<string, { value: number; footnote: string }>();
	for (const r of rows) {
		if (r.value === null || !(r.value > 0)) continue;
		const key = `${r.country.id}:${r.date}`;
		if (series.has(key)) throw new Error(`${indicator}: ${key} twice`);
		series.set(key, { value: r.value, footnote: r.footnote ?? '' });
	}
	return { release: meta.lastupdated, series };
}

/** Foreign money legal beside a territory's own, which prices aren't in (as in build-history.ts). */
const SIDE_MONEY: Record<string, CurrencyId> = { HT: 'USD' };
async function main() {
	const catalog = read<Catalog>('static/data/core/catalog.json');
	const history = read<History>('static/data/core/history.json');
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));

	const codes = {
		factor: INDICATOR,
		gdpFactor: 'PA.NUS.PPP',
		spendingLocal: 'NE.CON.PRVT.CN',
		spendingUsd: 'NE.CON.PRVT.CD',
		spendingPpp: 'NE.CON.PRVT.PP.CD',
		gdpLocal: 'NY.GDP.MKTP.CN',
		gdpUsd: 'NY.GDP.MKTP.CD'
	};
	const loaded = await Promise.all(Object.values(codes).map(wdi));
	const release = loaded[0]!.release;
	for (const [i, l] of loaded.entries())
		if (l.release !== release)
			throw new Error(
				`${Object.values(codes)[i]} is of ${l.release}, not ${release}: use --refresh`
			);
	const series = Object.fromEntries(
		Object.keys(codes).map((k, i) => [k, loaded[i]!.series])
	) as Record<keyof typeof codes, WdiSeries>;
	const [, areas] = await cachedJson<
		[unknown, { iso2Code: string; name: string; region: { id: string } }[]]
	>(file('countries'), 'https://api.worldbank.org/v2/country?format=json&per_page=400');

	// ── The money in use, by place and year (CLDR, with this app's corrections) ───
	const region = (
		createRequire(import.meta.url)('cldr-core/supplemental/currencyData.json') as {
			supplemental: {
				currencyData: {
					region: Record<
						string,
						Record<string, { _from?: string; _to?: string; _tender?: string }>[]
					>;
				};
			};
		}
	).supplemental.currencyData.region;
	type Period = { id: CurrencyId; from: Year; to: Year };
	const periodsOf = (place: string): Period[] => {
		const list = (region[place] ?? []).flatMap((e) =>
			Object.entries(e).flatMap(([id, i]): Period[] =>
				i._tender === 'false' ||
				!byId.has(id) ||
				byId.get(id)!.kind === 'account' ||
				SIDE_MONEY[place] === id
					? []
					: [
							{
								id,
								from: i._from ? yearOf(i._from) : -Infinity,
								to: i._to ? yearOf(i._to) : Infinity
							}
						]
			)
		);
		for (const p of EXTRA_PERIODS)
			if (p.area === place) list.push({ id: p.id, from: p.from, to: p.to ?? Infinity });
		// This app's own entries of the years with factors (Syria's pound before 2026).
		for (const c of PRE_ISO)
			if (
				c.kind !== 'private' &&
				c.kind !== 'camp' &&
				c.issuers.includes(place) &&
				(c.validTo ?? 0) >= FIRST
			)
				list.push({ id: c.id, from: c.validFrom ?? -Infinity, to: c.validTo! });
		for (const p of list) {
			const v = VALIDITY_FIXES[p.id];
			if (v?.validFrom !== undefined)
				p.from = Math.max(
					v.validFrom,
					...list.filter((o) => o.id !== p.id && o.from < p.from && o.to <= p.from).map((o) => o.to)
				);
			if (v?.validTo !== undefined) p.to = v.validTo;
		}
		return list;
	};
	const known = new Map<string, Period[]>();
	/** The newest money in use then, as in build-history.ts. */
	const moneyIn = (place: string, year: Year): CurrencyId | undefined => {
		if (!known.has(place)) known.set(place, periodsOf(place));
		let best: Period | undefined;
		for (const p of known.get(place)!)
			if (p.from <= year && year <= p.to && (!best || p.from > best.from)) best = p;
		return best?.id;
	};

	const next = new Map<CurrencyId, LineageLink[]>();
	for (const l of history.lineage)
		if (!l.informational) next.set(l.from, [...(next.get(l.from) ?? []), l]);
	const unitsOf = (id: CurrencyId) => {
		const out = [{ id, ratio: 1 }];
		// Only a currency that ended is a fixed amount of its successor.
		for (const u of out) {
			if (byId.get(u.id)?.validTo === undefined) continue;
			for (const l of next.get(u.id) ?? [])
				if (!out.some((o) => o.id === l.to)) out.push({ id: l.to, ratio: u.ratio * l.ratio });
		}
		return out;
	};

	// As the rest of the app names them (CLDR).
	const names = new Intl.DisplayNames(['en'], { type: 'region' });
	const inputs = {
		...series,
		places: areas
			.filter((a) => a.region.id !== 'NA')
			.map((a) => ({
				code: a.iso2Code,
				name: names.of(a.iso2Code) ?? a.name.trim()
			})),
		moneyIn,
		unitsOf,
		rate: (id: CurrencyId, y: Year) => pointAt(history.fx[id], y)?.value,
		isMarket: (id: CurrencyId, y: Year) => {
			const p = pointAt(history.fx[id], y);
			return !!p && isMarketRate(id, y, history.sources[p.source]!.id);
		},
		prices: (place: string, y: Year) => pointAt(history.cpi[place], y)?.value,
		priceBreak: (place: string, a: Year, b: Year) =>
			!!history.cpi[place]?.breaks?.some((y) => y > a && y <= b)
	};

	const last = Math.max(...[...series.factor.keys()].map((k) => Number(k.split(':')[1])));
	const places: Record<string, HouseholdPlace> = {};
	const counts = new Map<string, number>();
	const add = (k: string, n = 1) => counts.set(k, (counts.get(k) ?? 0) + n);
	const none: string[] = [];
	for (const { code, name } of inputs.places.sort((a, b) => a.code.localeCompare(b.code))) {
		const a = auditPlace(inputs, code, FIRST, last);
		for (const r of a.kept) add(`tier ${r.tier}`);
		for (const e of a.excluded) add(`out: ${e.reason}`);
		if (process.argv.includes('--report'))
			for (const [from, to, why] of runs(a.excluded.map((e) => ({ year: e.year, key: e.reason }))))
				console.log(`  ${code} ${name} ${from}–${to}: ${REASONS[why]}`);
		// A place without one usable factor can't be compared in any year.
		if (!a.kept.length) {
			none.push(name);
			continue;
		}
		const spans = known.get(code)!;
		const from = Math.min(...spans.map((p) => (Number.isFinite(p.from) ? p.from : FIRST)));
		const money = runs(
			Array.from({ length: last + 1 - from + 1 }, (_, i) => from + i).flatMap((year) => {
				const key = moneyIn(code, year);
				return key ? [{ year, key }] : [];
			})
		);
		places[code] = packPlace(name, a, money, history.cpi[code] ? code : undefined);
	}

	const [y, m, d] = release.split('-');
	const household: Omit<Household, 'version' | 'generatedAt'> = {
		release,
		indicator: INDICATOR,
		first: FIRST,
		last,
		source: {
			id: 'wb-household-ppp',
			name: 'World Bank, PPP conversion factor, households (PA.NUS.PRVT.PP)',
			url: `https://data.worldbank.org/indicator/${INDICATOR}`,
			license: 'CC BY 4.0',
			ref: {
				type: 'dataset',
				author: 'World Bank',
				date: y!,
				title:
					'PPP conversion factor, households and NPISHs final consumption expenditure (LCU per international $)',
				detail: `${INDICATOR}, release of ${y}-${m}-${d}; from the International Comparison Program, Eurostat and the OECD`,
				container: 'World Development Indicators',
				url: `https://data.worldbank.org/indicator/${INDICATOR}`,
				retrieved: utcDateOf(statSync(resolve(root, '.cache/sources', file(INDICATOR))).mtimeMs)
			}
		},
		bases: Object.values(BASES),
		reasons: Object.values(REASONS),
		places
	};
	const { changed } = writeDataFile<Household>(OUT, 'household', household);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} household factors, release ${release}: ${Object.keys(places).length} places, ${FIRST}–${last}`
	);
	console.log(
		[...counts]
			.sort()
			.map(([k, n]) => `  ${k}: ${n}`)
			.join('\n')
	);
	if (none.length) console.log(`  No usable year: ${none.join(', ')}`);
}

if (!existsSync(resolve(root, 'static/data/core/history.json')))
	throw new Error('Run pnpm data:history first');
await main();
