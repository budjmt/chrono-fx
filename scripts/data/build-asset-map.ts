/**
 * Where the digital assets were allowed, and what authorities seized, sold or gave back:
 * static/data/packs/asset-map.json (docs/spec.md §4.6, R-176).
 *
 * It reads R-176's own tables, the one copy of them (docs/research/investigations/
 * R-176-digital-asset-legal-status/data/): each row has its source, a quotation and the reason for
 * its tier there. The sources' words stay there. This file takes the facts, our sentences and the links.
 * The outlines are today.json's, drawn flat and plain, so a phone needn't read the large map.
 *
 * Run: pnpm data:asset-map (after data:map)
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';
import { feature } from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import {
	SEIZURE_KINDS,
	STATUS_INFO,
	STATUSES,
	type AssetMapData,
	type AssetRule,
	type AssetStatus,
	type DisputedPlace,
	type Naming,
	type Seizure,
	type SeizureKind
} from '../../src/lib/domain/asset-map.js';
import { ASSET_IDS } from '../../src/lib/domain/assets.js';
import type { MapData } from '../../src/lib/domain/map.js';
import type { Tier } from '../../src/lib/domain/types.js';
import { parseCsv } from './sources/csv.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const TABLES = 'docs/research/investigations/R-176-digital-asset-legal-status/data';
/** The last day the sources were read for. */
const THROUGH = '2026-12-31';

/** Unions whose rules hold in each member, unless it has its own. */
export const UNIONS: AssetMapData['unions'] = {
	EU: {
		name: 'European Union',
		members:
			'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ')
	},
	WAEMU: { name: 'West African monetary union', members: 'BJ BF CI GW ML NE SN TG'.split(' ') },
	CEMAC: { name: 'Central African monetary union', members: 'CM CF TD CG GQ GA'.split(' ') }
};

/** The tables' names, by the map's codes. */
const PLACES: Record<string, string> = {
	Algeria: 'DZ',
	Angola: 'AO',
	Argentina: 'AR',
	Australia: 'AU',
	Bahrain: 'BH',
	Bangladesh: 'BD',
	Belarus: 'BY',
	Benin: 'BJ',
	Bolivia: 'BO',
	Brazil: 'BR',
	'Burkina Faso': 'BF',
	Burundi: 'BI',
	Canada: 'CA',
	'CEMAC states': 'CEMAC',
	'Central African Republic': 'CF',
	Chile: 'CL',
	China: 'CN',
	Colombia: 'CO',
	"Côte d'Ivoire": 'CI',
	'Côte d’Ivoire': 'CI',
	'Democratic Republic of the Congo': 'CD',
	Ecuador: 'EC',
	Egypt: 'EG',
	'El Salvador': 'SV',
	Ethiopia: 'ET',
	'European Union': 'EU',
	Finland: 'FI',
	France: 'FR',
	Georgia: 'GE',
	Germany: 'DE',
	Guyana: 'GY',
	'Hong Kong': 'HK',
	India: 'IN',
	Indonesia: 'ID',
	Iran: 'IR',
	Iraq: 'IQ',
	Israel: 'IL',
	Japan: 'JP',
	Jordan: 'JO',
	Kazakhstan: 'KZ',
	Kenya: 'KE',
	Kuwait: 'KW',
	Lebanon: 'LB',
	Lesotho: 'LS',
	Libya: 'LY',
	Lithuania: 'LT',
	Macao: 'MO',
	Malaysia: 'MY',
	Maldives: 'MV',
	Mali: 'ML',
	Mexico: 'MX',
	Moldova: 'MD',
	Mongolia: 'MN',
	Morocco: 'MA',
	Namibia: 'NA',
	Nepal: 'NP',
	'New Zealand': 'NZ',
	Nigeria: 'NG',
	Oman: 'OM',
	Pakistan: 'PK',
	Palau: 'PW',
	Peru: 'PE',
	Philippines: 'PH',
	Qatar: 'QA',
	Russia: 'RU',
	'Saudi Arabia': 'SA',
	Senegal: 'SN',
	'South Africa': 'ZA',
	'South Korea': 'KR',
	Sudan: 'SD',
	Taiwan: 'TW',
	Tajikistan: 'TJ',
	Tanzania: 'TZ',
	Thailand: 'TH',
	Transnistria: 'X-PMR',
	Tunisia: 'TN',
	Turkey: 'TR',
	Turkmenistan: 'TM',
	Ukraine: 'UA',
	'United Arab Emirates': 'AE',
	'United Kingdom': 'GB',
	'United States': 'US',
	Uzbekistan: 'UZ',
	Venezuela: 'VE',
	Vietnam: 'VN',
	'WAEMU (BCEAO states)': 'WAEMU',
	Zimbabwe: 'ZW'
};
/** A place's code, and the part of it: “Germany (Saxony)”. */
function placeOf(name: string): { place: string; part?: string } {
	if (PLACES[name]) return { place: PLACES[name] };
	const [, country, part] = /^(.*) \((.*)\)$/.exec(name) ?? [];
	const place = country && PLACES[country];
	if (!place) throw new Error(`asset map: no code for ${name}`);
	return { place, part: part! };
}

const STATUS_OF = Object.fromEntries(STATUSES.map((s) => [STATUS_INFO[s].name, s])) as Record<
	string,
	AssetStatus
>;
const statusOf = (name: string): AssetStatus => {
	const s = STATUS_OF[name];
	if (!s) throw new Error(`asset map: no status ${name}`);
	return s;
};

type Row = Record<string, string>;
/**
 * A source and the place in it. The tables' notes for whoever checks a row (a scan, the name of a
 * saved file) are left out, and so is a place that the source's own words already give.
 */
export function citation(source: string, locator = ''): string {
	const clean = (s: string) => s.replace(/\s*\((?:[^()]*\b(?:scan|pdf))\)/gi, '').trim();
	const where = clean(locator).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
	const of = clean(source);
	/** As whole words, and not “art. 5” in “art. 58”. */
	const given = (s: string) => new RegExp(`(?<!\\w)${RegExp.escape(s)}(?!\\w)`, 'i').test(of);
	if (!where || given(where) || given(where.replace(/^page /, 'p. '))) return of;
	// “art. 58, PDF p. 39” after “…, art. 58”: the page alone.
	const [, first, rest] = /^([a-z][^,]*), (\D.*)$/i.exec(where) ?? [];
	return `${of}, ${first && rest && given(first) ? rest : where}`;
}
const sourced = (r: Row) => ({
	source: citation(r.source!, r.locator),
	url: r.url!,
	tier: r.tier as Tier
});
/** A rule known for one day alone keeps its end: without one it would be in force since. */
const dated = (r: Row) => ({ from: r.from!, ...(r.to ? { to: r.to } : {}) });

/**
 * A row of the rules. Most name digital assets as a group, which covers the eight. A row that names
 * Bitcoin alone is for it alone. Germany's names Bitcoin at once and the group from 2020.
 */
export function rulesOf(r: Row): AssetRule[] {
	const rule: AssetRule = {
		place: placeOf(r.place!).place,
		status: statusOf(r.status!),
		what: r.forbidden_or_allowed!,
		...dated(r),
		...sourced(r)
	};
	if (r.named === 'Bitcoin') return [{ ...rule, assets: ['BTC'] }];
	const later = /^Bitcoin; crypto-assets as a group from (\d{4})$/.exec(r.named!)?.[1];
	if (later)
		return [
			{ ...rule, assets: ['BTC'] },
			{ ...rule, assets: ASSET_IDS.filter((a) => a !== 'BTC'), from: `${later}-01-01` }
		];
	return [rule];
}

/** A rule renewed the day after it ends, in the same words, is one rule from its first day. */
export function joined(rules: AssetRule[]): AssetRule[] {
	const out: AssetRule[] = [];
	const next = (day: string) =>
		new Date(Date.parse(`${day}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
	for (const r of rules.toSorted((a, b) => a.from.localeCompare(b.from))) {
		const before = out.find(
			(x) =>
				x.place === r.place &&
				x.status === r.status &&
				x.what === r.what &&
				String(x.assets) === String(r.assets) &&
				x.to !== undefined &&
				next(x.to) === r.from
		);
		if (!before) out.push({ ...r });
		else if (r.to) before.to = r.to;
		else delete before.to;
	}
	return out.sort((a, b) => a.place.localeCompare(b.place) || a.from.localeCompare(b.from));
}

/** Small disputed land outside its administrator's shape, by Natural Earth's numbers (its notes). */
const SMALL: Record<string, string> = {
	B45: 'IN',
	B58: 'IL',
	B78: 'IL',
	B79: 'IL',
	B99: 'IL',
	B47: 'CN',
	B18: 'JP',
	B59: 'US',
	B71: 'US',
	B31: 'GB',
	B62: 'ES',
	B63: 'ES',
	B64: 'ES',
	B65: 'ES'
};
/** Large enough to name in the list. */
const NAMED = new Set(['B45']);
/** The notes of Natural Earth on the app's own areas, by theirs. */
const NOTE_OF: Record<string, string> = {
	'UA-43': 'B89',
	'UA-40': 'B89',
	'X-GOLAN': 'B16',
	'X-SAHARA-W': 'B19',
	'X-SAHARA-E': 'B28',
	'X-CYPRUS-N': 'B20',
	'X-ABKHAZIA': 'B35',
	'X-OSSETIA-S': 'B37',
	'X-DONETSK': 'C02',
	'X-LUHANSK': 'C03'
};

const WIDTH = 960;
const HEIGHT = 480;

interface Props {
	id: string;
	name?: string;
	note?: string;
	at?: [number, number];
}

function outlines(today: Topology, areas: Row[], map: MapData) {
	const t = simplify(presimplify(today as never), 0.04) as unknown as Topology;
	const layer = (name: string) =>
		(feature(t, t.objects[name] as GeometryCollection<Props>) as FeatureCollection<Geometry, Props>)
			.features;
	const countries = layer('territories').filter((f) => f.properties.id !== 'AQ');
	const projection = geoNaturalEarth1().fitExtent(
		[
			[4, 4],
			[WIDTH - 4, HEIGHT - 4]
		],
		{ type: 'FeatureCollection', features: countries }
	);
	const path = geoPath(projection).digits(1);
	const shapes: AssetMapData['shapes'] = {};
	for (const f of countries) {
		const d = path(f);
		const [x, y] = projection(f.properties.at!)!;
		if (d) shapes[f.properties.id] = [d, Math.round(x), Math.round(y)];
	}

	const notes = new Map(layer('disputed').map((f) => [f.properties.id, f.properties]));
	const regions = new Map(layer('regions').map((f) => [f.properties.id, f]));
	const disputed: DisputedPlace[] = [];
	// The regions held in part lie under the parts held for longer.
	const order = (r: Row) => (r.administered_by!.includes(' ') ? 0 : 1);
	for (const r of areas.toSorted((a, b) => order(a) - order(b))) {
		const [by, other] = r.administered_by!.split(' ');
		const ids = r.map_ids!.split(' ');
		// Crimea is two regions, and one place.
		const groups = other ? ids.map((id) => [id]) : [ids];
		for (const group of groups) {
			const drawn = group.map((id) => {
				const f = regions.get(id);
				if (!f) throw new Error(`asset map: no shape for ${id}`);
				return path(f) ?? '';
			});
			const theirs = notes.get(NOTE_OF[group[0]!]!)?.note;
			const since2014 = r.area!.includes('part held since 2014');
			disputed.push({
				name: other ? map.regions[group[0]!]! : r.area!,
				note: other
					? 'held in part by Russia since 2022; claimed by Ukraine and Russia'
					: since2014
						? 'held by Russia; claimed by Ukraine'
						: theirs!,
				...(since2014
					? { before: theirs! }
					: other || r.area === 'Crimea'
						? { before: 'part of Ukraine' }
						: {}),
				path: drawn.join(''),
				...(by ? { by, from: r.from! } : {}),
				...(other ? { rest: other } : {})
			});
		}
	}
	let rest = '';
	for (const f of layer('unassigned')) {
		const { id } = f.properties;
		const d = path(f);
		// Crimea and the Golan Heights are drawn from their own shapes, above.
		if (!d || id === 'B89' || id === 'B16') continue;
		const by = SMALL[id];
		const about = notes.get(id);
		if (by && about)
			disputed.push({
				name: about.name!,
				note: about.note!,
				path: d,
				by,
				...(NAMED.has(id) ? {} : { small: true as const })
			});
		else rest += d;
	}
	return { width: WIDTH, height: HEIGHT, shapes, disputed, rest };
}

function build(): Omit<AssetMapData, 'version' | 'generatedAt'> {
	const table = (name: string) =>
		parseCsv(readFileSync(resolve(root, TABLES, `${name}.csv`), 'utf8')) as Row[];
	const json = <T>(path: string) =>
		JSON.parse(readFileSync(resolve(root, 'static/data/map', path), 'utf8')) as T;

	const own = table('stablecoins').map((r): AssetRule => ({
		place: placeOf(r.place!).place,
		status: statusOf(r.status!),
		what: r.forbidden_or_allowed!,
		...dated(r),
		assets: [r.asset!],
		own: true,
		...sourced(r)
	}));
	const seizures = table('seizures').map((r): Seizure => {
		if (!SEIZURE_KINDS.includes(r.event as SeizureKind))
			throw new Error(`asset map: no kind ${r.event}`);
		return {
			asset: r.asset!,
			...placeOf(r.government!),
			kind: r.event as SeizureKind,
			...dated(r),
			amount: Number(r.amount),
			...(r.approximate ? { approximate: true as const } : {}),
			...(r.case ? { case: r.case } : {}),
			...(r.standing ? { standing: r.standing } : {}),
			...sourced(r)
		};
	});
	const named = table('named').map((r): Naming => ({
		asset: r.asset!,
		place: placeOf(r.place!).place,
		...(r.from ? { from: r.from } : {}),
		what: r.what_it_says!,
		...sourced(r)
	}));
	return {
		through: THROUGH,
		rules: [...joined(table('status').flatMap(rulesOf)), ...joined(own)],
		seizures: seizures.sort((a, b) => a.from.localeCompare(b.from)),
		named,
		unions: UNIONS,
		...outlines(json<Topology>('today.json'), table('areas'), json<MapData>('use.json'))
	};
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const data = build();
	const { changed, json } = writeDataFile<AssetMapData>(
		resolve(root, 'static/data/packs/asset-map.json'),
		'asset-map',
		data
	);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged'}: asset-map.json, ${Math.round(json.length / 1000)} KB, ${data.rules.length} rules, ${data.seizures.length} seizures and sales, ${data.disputed.length} places in dispute`
	);
}
