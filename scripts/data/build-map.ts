/**
 * Builds static/data/map/: where each currency was used and when (`use.json`), and the borders to
 * draw it on, one file per era (docs/spec.md §4.6, D17). The rules are in map-regions.ts and
 * map-states.ts; names that changed, in map-names.ts. It reads the catalog as built and CLDR.
 *
 * Run: pnpm data:map (after data:catalog; --refresh downloads the borders again)
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import { geoArea, geoContains, geoCentroid } from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Point, Polygon, Position } from 'geojson';
import { feature, merge, quantize } from 'topojson-client';
import { topology } from 'topojson-server';
import { planarRingArea, presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { nameIn, type Area, type MapData, type ShapeRef } from '../../src/lib/domain/map.js';
import { utcDateOf } from '../../src/lib/domain/period.js';
import type { Catalog, Currency, Source, Year } from '../../src/lib/domain/types.js';
import { POLITY_NAMES, RENAMED_SINCE, STATE_NAMES, TOWNS } from './map-names.js';
import {
	ADMINISTERED,
	ALSO,
	ANTILLES,
	CODES_FOR,
	COMPOSED,
	CSHAPES,
	CURRENCY_STATES,
	DRAWN_ALREADY,
	GROUPED,
	LEFT_OUT,
	NOT_THERE,
	MEMBERS,
	NOT_DISPUTED,
	NOT_DRAWN,
	OWN_AREAS,
	REDRAWN,
	REGIONS,
	REGION_NAMES,
	SAHARA_EAST,
	SAHARA_WEST,
	SOMEWHERE_IN,
	STANDS_FOR,
	STATE_NOTES,
	UNCHANGED,
	WESTERN_SAHARA,
	type StateCode
} from './map-regions.js';
import { kept } from './map-reuse.js';
import { EXTRA_PERIODS, VALIDITY_FIXES } from './lineage.js';
import { BORDERS_OF, STATES } from './map-states.js';
import { INCLUDE_NON_TENDER, WITHDRAWN_TERRITORIES } from './overrides.js';
import { timelinePlaces } from './map-places.js';
import type { BorderFile } from '../../src/lib/components/CurrencyMap/borders.js';
import { alongLakes, clipped, type Dated, overTheShore, without } from './map-coast.js';
import { closed, shared } from './map-edges.js';
import { colonies, withColonies } from './map-colonies.js';
import { contested, datesOf, disputedIn } from './map-contested.js';
import { withDetail, withMeasures } from './map-detail.js';
import { COLUMNS, gridded, iceByDecade, ROWS, type September } from './map-ice.js';
import { readShapefile, unzipped } from './shapefile.js';
import h5wasm, { type Dataset } from 'h5wasm/node';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(root, 'static/data/map');
const CACHE = resolve(root, '.cache/map');
const refresh = process.argv.includes('--refresh');
const require = createRequire(import.meta.url);

type Shape = Polygon | MultiPolygon;
type Props = Record<string, string | number | null>;

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson';
/** The Septembers after the reconstruction's last, 2017, from the Sea Ice Index. */
const INDEXED: Year[] = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const FILES = {
	cliopatria: {
		name: 'cliopatria-v0.2.2.geojson.zip',
		url: 'https://raw.githubusercontent.com/Seshat-Global-History-Databank/cliopatria/v0.2.2/cliopatria.geojson.zip'
	},
	cshapes: {
		name: 'cshapes-2.0.geojson',
		url: 'https://icr.ethz.ch/data/cshapes/CShapes-2.0.geojson'
	},
	newberry: {
		name: 'US_AtlasHCB_Counties_Gen01.zip',
		url: 'https://digital.newberry.org/ahcb/downloads/gis/US_AtlasHCB_Counties_Gen01.zip'
	},
	sibt: {
		name: 'G10010_SIBT1850_V2.zip',
		url: 'https://noaadata.apps.nsidc.org/NOAA/G10010_V2/G10010_SIBT1850_V2.zip'
	},
	...Object.fromEntries(
		INDEXED.map((year) => {
			const name = `extent_N_${year}09_polygon_v4.0.zip`;
			const at = 'https://noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/shapefiles/shp_extent';
			return [`nsidc-${year}`, { name, url: `${at}/09_Sep/${name}` }];
		})
	),
	...Object.fromEntries(
		[
			'ne_10m_admin_0_countries_iso',
			'ne_10m_admin_0_countries',
			'ne_10m_admin_0_disputed_areas',
			'ne_50m_admin_1_states_provinces',
			'ne_10m_admin_1_states_provinces',
			'ne_10m_populated_places_simple',
			'ne_10m_lakes'
		].map((f) => [f, { name: `${f}.geojson`, url: `${NE}/${f}.geojson` }])
	)
} as Record<string, { name: string; url: string }>;

async function file(id: string): Promise<Buffer> {
	const { name, url } = FILES[id]!;
	const path = resolve(CACHE, name);
	if (refresh || !existsSync(path)) {
		const res = await fetch(url, { headers: { 'user-agent': 'chrono-fx (data pipeline)' } });
		if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
		mkdirSync(CACHE, { recursive: true });
		writeFileSync(path, Buffer.from(await res.arrayBuffer()));
	}
	return readFileSync(path);
}
const retrieved = (id: string) => utcDateOf(statSync(resolve(CACHE, FILES[id]!.name)).mtimeMs);

/** The one file in a zip archive, from its central directory. */
function unzip(zip: Buffer): Buffer {
	const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
	const entry = zip.readUInt32LE(end + 16);
	const [size, at] = [zip.readUInt32LE(entry + 20), zip.readUInt32LE(entry + 42)];
	const body = at + 30 + zip.readUInt16LE(at + 26) + zip.readUInt16LE(at + 28);
	return inflateRawSync(zip.subarray(body, body + size));
}
const features = (json: Buffer) =>
	(JSON.parse(json.toString()) as FeatureCollection<Shape, Props>).features;

/**
 * Rings the way D3 reads them on a sphere: a polygon is what lies to the right of its outer ring,
 * so one drawn the other way would cover the rest of the world.
 */
function wound(shape: Shape): MultiPolygon {
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	const area = (ring: Position[]) => geoArea({ type: 'Polygon', coordinates: [ring] });
	const turn = (ring: Position[], hole: boolean) =>
		area(ring) > 2 * Math.PI !== hole ? ring.toReversed() : ring;
	return {
		type: 'MultiPolygon',
		coordinates: polygons.map((rings) => rings.map((r, i) => turn(r, i > 0)))
	};
}

/**
 * Shapes joined into one, by the edges that only one of them has: neighbours lose the border between
 * them, and a part of a larger one is cut out of it.
 */
function joined(shapes: Shape[]): MultiPolygon {
	const topo = topology({
		all: { type: 'GeometryCollection', geometries: shapes.map(wound) } as never
	});
	return closed(
		merge(topo, (topo.objects.all as GeometryCollection).geometries as never) as MultiPolygon
	);
}

/** Every September from 1850, on one grid. */
async function septembers(): Promise<Map<Year, September>> {
	const path = resolve(CACHE, 'sibt1850.nc');
	const zip = await file('sibt');
	if (refresh || !existsSync(path)) writeFileSync(path, unzipped(zip)('.nc'));
	await h5wasm.ready;
	const ice = new h5wasm.File(path, 'r').get('seaice_conc') as Dataset;
	const out = new Map<Year, September>();
	for (let month = 8; month < ice.shape![0]!; month += 12)
		out.set(
			1850 + (month - 8) / 12,
			ice.slice([
				[month, month + 1],
				[0, ROWS],
				[0, COLUMNS]
			]) as September
		);
	const land = out.get(1850)!;
	for (const year of INDEXED) {
		const rings = readShapefile(await file(`nsidc-${year}`)).flatMap((r) => r.parts);
		out.set(year, gridded(rings, land));
	}
	return out;
}

const extent = (list: number[]): [number, number] =>
	list.reduce(([a, b], n) => [Math.min(a, n), Math.max(b, n)], [Infinity, -Infinity]);

interface Border {
	shape: Shape;
	props: Record<string, string | number>;
}

/** The area of a shape on the plate, in square degrees. */
function planarArea(topo: Topology, object: GeometryCollection['geometries'][number]): number {
	const shape = (feature(topo, object as never) as unknown as Feature<MultiPolygon>).geometry;
	return shape.coordinates.reduce((sum, [ring]) => sum + planarRingArea(ring as never), 0);
}

/** Borders as TopoJSON, simplified: triangles under `detail` square degrees are flattened. */
function borders(layers: Record<string, Border[]>, detail: number, steps = 1e5): Topology {
	const collection = (list: Border[]): FeatureCollection<MultiPolygon> => ({
		type: 'FeatureCollection',
		features: list.map(({ shape, props }) => ({
			type: 'Feature',
			properties: props,
			geometry: wound(shape)
		}))
	});
	const full = topology(
		Object.fromEntries(Object.entries(layers).map(([k, v]) => [k, collection(v)])),
		1e6
	);
	const weighed = presimplify(full as never) as Topology;
	// A small country or island keeps more of its points, or it would shrink to nothing.
	const size = new Map<number, number>();
	const arcsOf = (a: unknown): number[] =>
		typeof a === 'number' ? [a < 0 ? ~a : a] : (a as unknown[]).flatMap(arcsOf);
	for (const object of Object.values(weighed.objects))
		for (const g of (object as GeometryCollection).geometries) {
			const area = planarArea(weighed, g as never);
			for (const i of arcsOf((g as { arcs: unknown }).arcs))
				size.set(i, Math.min(size.get(i) ?? 1, area));
		}
	weighed.arcs.forEach((arc, i) => {
		for (const point of arc) point[2]! /= Math.max(1e-6, size.get(i) ?? 1);
	});
	return unturned(shared(quantize(simplify(weighed as never, detail) as never, steps) as Topology));
}

/**
 * Without the specks that simplifying turned over: their few points left lie the other way round,
 * and D3 would take one for the rest of the world.
 */
function unturned(topo: Topology): Topology {
	/** Which way a ring goes on the plate: outer ones clockwise, holes the other way. */
	const clockwise = (arcs: number[]) => {
		const { geometry } = feature(topo, { type: 'Polygon', arcs: [arcs] } as never) as never as {
			geometry: Polygon;
		};
		const ring = geometry.coordinates[0]!;
		const twice = ring.reduce((sum, [x, y], i) => {
			const [nx, ny] = ring[(i + 1) % ring.length]!;
			return sum + (x! * ny! - nx! * y!);
		}, 0);
		return twice < 0;
	};
	for (const object of Object.values(topo.objects))
		for (const g of (object as GeometryCollection).geometries as { arcs: number[][][] }[]) {
			const kept = g.arcs
				.filter(([outer]) => clockwise(outer!))
				.map(([outer, ...holes]) => [outer!, ...holes.filter((h) => !clockwise(h))]);
			if (kept.length) g.arcs = kept;
		}
	return topo;
}

/** In square kilometres. */
const LEAST_LAKE = 2500;

/** The last year drawn from CShapes: from the next, today's borders. */
const LAST_SHAPES: Year = 2011;

async function main() {
	const catalog = JSON.parse(
		readFileSync(resolve(root, 'static/data/core/catalog.json'), 'utf8')
	) as Catalog;

	// ── The shapes ───────────────────────────────────────────────────────────
	const iso = features(await file('ne_10m_admin_0_countries_iso'));
	const actual = features(await file('ne_10m_admin_0_countries'));
	const disputed = features(await file('ne_10m_admin_0_disputed_areas'));
	// The coarser file has the parts of nine large countries only; the other, every country's.
	const coarse = features(await file('ne_50m_admin_1_states_provinces')).filter(
		(f) => !String(f.properties.iso_3166_2).startsWith('UA-')
	);
	const had = new Set(coarse.map((f) => f.properties.iso_3166_2));
	const everyProvince = features(await file('ne_10m_admin_1_states_provinces'));
	const provinces = [
		...coarse,
		...everyProvince.filter((f) => !had.has(f.properties.iso_3166_2 ?? null))
	];
	const find = (list: Feature<Shape, Props>[], key: string, value: string) => {
		const f = list.find((x) => x.properties[key] === value);
		if (!f) throw new Error(`no ${value} in Natural Earth`);
		return f.geometry;
	};
	const territories = new Map<string, Shape>(
		iso.map((f) => [String(f.properties.ISO_A2_EH), f.geometry])
	);
	// Places the catalogue has and ISO 3166 doesn't: Kosovo, Transnistria and Somaliland.
	territories.set('XK', find(actual, 'ISO_A2_EH', 'XK'));
	territories.set('X-PMR', find(disputed, 'BRK_NAME', 'Transnistria'));
	territories.set('X-SLD', find(disputed, 'BRK_NAME', 'Somaliland'));
	// Serbia without Kosovo, which the catalogue has as a place of its own.
	territories.set('RS', find(actual, 'ISO_A2_EH', 'RS'));
	const part = (id: string) => find(disputed, 'BRK_A3', id);
	for (const [code, ids] of Object.entries(ADMINISTERED))
		territories.set(code, joined([territories.get(code)!, ...ids.map(part)]));
	territories.set('EH', joined(WESTERN_SAHARA.map(part)));
	territories.set('MA', joined([territories.get('MA')!, part(WESTERN_SAHARA[0]!)]));
	/** What is left: land that the map gives to nobody. */
	const wholes = [...territories.values()].flatMap((s) =>
		wound(s).coordinates.map((coordinates) => ({
			shape: { type: 'Polygon', coordinates } as Polygon,
			// Tested first: asking D3 about every coast of the world took half a minute.
			xs: extent(coordinates[0]!.map((p) => p[0]!)),
			ys: extent(coordinates[0]!.map((p) => p[1]!))
		}))
	);
	const unassigned = disputed.filter((f) => {
		const [x, y] = geoCentroid(largest(wound(f.geometry)));
		return !wholes.some(
			({ shape, xs, ys }) =>
				xs[0] <= x && x <= xs[1] && ys[0] <= y && y <= ys[1] && geoContains(shape, [x, y])
		);
	});

	const parts = [
		...Object.values(REGIONS).flat(),
		...Object.values(ALSO).flatMap((list) =>
			list.flatMap(([ref]) => (ref.startsWith('r:') ? [ref.slice(2)] : []))
		),
		'CN-XZ'
	];
	const regions = new Map<string, Shape>(
		[...new Set(parts)].map((r) => [
			r,
			OWN_AREAS[r]
				? joined(OWN_AREAS[r].map(part))
				: GROUPED[r]
					? joined(
							everyProvince
								.filter(({ properties: p }) => {
									const [country, by, names] = GROUPED[r]!;
									return p.iso_a2 === country && names.includes(String(p[by]));
								})
								.map((f) => f.geometry)
						)
					: COMPOSED[r]
						? joined(
								COMPOSED[r].map(([code, within]) => {
									const whole = find(provinces, 'iso_3166_2', code);
									return within ? clipped(whole, within) : whole;
								})
							)
						: find(provinces, 'iso_3166_2', r)
		])
	);

	/**
	 * Lakes large enough to miss: a border down the middle of the Great Lakes made no sense without
	 * them. Not reservoirs, which older years didn't have, nor the Aral Sea, whose shore of today is
	 * nothing like that of 1960.
	 */
	const lakes = features(await file('ne_10m_lakes'))
		.filter(
			(f) =>
				/lake/i.test(String(f.properties.featurecla)) &&
				!/aral/i.test(String(f.properties.name)) &&
				geoArea(wound(f.geometry)) * 6371 ** 2 > LEAST_LAKE
		)
		.map((f) => ({ shape: f.geometry, props: { id: String(f.properties.name) } }));
	console.log(`  lakes: ${lakes.map((l) => l.props.id).join(', ')}`);

	/** Borders on 1 July: the years a CShapes row covers that day. */
	const drawn = features(await file('cshapes')).flatMap((f) => {
		const p = f.properties as Record<string, number>;
		const from = p.gwsyear! + (p.gwsmonth! > 7 || (p.gwsmonth === 7 && p.gwsday! > 1) ? 1 : 0);
		const to = p.gweyear! - (p.gwemonth! < 7 ? 1 : 0);
		return from <= Math.min(to, LAST_SHAPES)
			? [{ code: p.gwcode!, from, to: Math.min(to, LAST_SHAPES), shape: f.geometry }]
			: [];
	});

	/** Some of them by a border agreed earlier than the source has it. */
	const states = drawn.flatMap((s) => {
		const later = REDRAWN.find((r) => r.code === s.code && r.from <= s.to && s.from <= r.to);
		if (!later) return [s];
		const shape = drawn.find(
			(x) => x.code === s.code && x.from <= later.as && later.as <= x.to
		)?.shape;
		if (!shape) throw new Error(`map-regions.ts: no borders of ${s.code} in ${later.as}`);
		return [
			{ ...s, to: Math.min(s.to, later.from - 1) },
			{ ...s, from: Math.max(s.from, later.from), to: Math.min(s.to, later.to), shape },
			{ ...s, from: Math.max(s.from, later.to + 1) }
		].filter((x) => x.from <= x.to);
	});

	/** Cliopatria counts 1 BCE as −1, the app as 0. */
	const astronomical = (y: number) => (y < 0 ? y + 1 : y);
	// Barley has no first year in the catalogue: the map's is in ALSO.
	const earliest = Math.min(
		...catalog.currencies.map((c) => c.validFrom ?? 0),
		...Object.values(ALSO).flatMap((list) => list.map(([, from]) => from))
	);
	const polities = features(unzip(await file('cliopatria')))
		.filter((f) => f.properties.Type === 'POLITY' && !String(f.properties.Name).startsWith('('))
		.map((f) => ({
			name: POLITY_NAMES[String(f.properties.Name)] ?? String(f.properties.Name),
			from: astronomical(f.properties.FromYear as number),
			to: Math.min(1885, astronomical(f.properties.ToYear as number)),
			shape: f.geometry
		}))
		.filter((p) => p.from <= p.to && p.to >= earliest);
	const settled = colonies(readShapefile(await file('newberry')));
	const twice = settled.find((s) => polities.some((p) => p.name === s.name));
	if (twice) throw new Error(`map-colonies.ts: Cliopatria has a ${twice.name} too`);
	const past = withColonies(polities, settled).map((p) => {
		const places = NOT_THERE.filter(({ states }) => states.includes(p.name)).flatMap((n) =>
			n.places.map((ref) => (ref.startsWith('r:') ? regions : territories).get(ref.slice(2))!)
		);
		return places.length ? { ...p, shape: without(p.shape, places, 0) ?? p.shape } : p;
	});

	// ── Which territories, and when ──────────────────────────────────────────
	const { region } = require('cldr-core/supplemental/currencyData.json').supplemental
		.currencyData as {
		region: Record<string, Record<string, { _from?: string; _to?: string; _tender?: string }>[]>;
	};
	const year = (d: string | undefined) => (d ? Number(d.slice(0, 4)) : undefined);
	/** `dated`: a source gives the years for this place; otherwise they are the currency's own. */
	type Use = { place: string; from: Year; to: Year | null; dated: boolean };
	type Period = { id: string; from: Year; to: Year };
	const periods = new Map<string, Period[]>();
	const addPeriod = (place: string, p: Period) =>
		periods.set(place, [...(periods.get(place) ?? []), p]);
	for (const [place, entries] of Object.entries(region))
		for (const entry of entries)
			for (const [id, d] of Object.entries(entry)) {
				if (d._tender === 'false' && !INCLUDE_NON_TENDER.has(id)) continue;
				addPeriod(place, { id, from: year(d._from) ?? -Infinity, to: year(d._to) ?? Infinity });
			}
	for (const { area, id, from, to } of EXTRA_PERIODS)
		addPeriod(area, { id, from, to: to ?? Infinity });
	const guilder = periods.get('AW')!.find((p) => p.id === 'ANG')!;
	for (const island of ANTILLES)
		for (const p of periods.get(island)!) if (p.id === 'ANG') p.from = guilder.from;
	// As the history is built: a currency older than CLDR has it starts in a place no earlier than
	// what the place used before it ended. Only where CLDR has it first: the guilder of 1434 is the
	// Netherlands', not Suriname's.
	const first = new Map<string, Year>();
	for (const p of [...periods.values()].flat())
		first.set(p.id, Math.min(first.get(p.id) ?? Infinity, p.from));
	for (const list of periods.values())
		for (const p of list) {
			const fix = VALIDITY_FIXES[p.id];
			if (fix?.validFrom !== undefined && p.from === first.get(p.id))
				p.from = Math.max(
					fix.validFrom,
					...list.filter((x) => x.id !== p.id && x.from < p.from && x.to <= p.from).map((x) => x.to)
				);
			if (fix?.validTo !== undefined) p.to = fix.validTo;
		}
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	/** Some parts of countries have the borders they always had: those are known. */
	const asToday = (r: string) => !UNCHANGED.has(r);
	/** When a country's own next currency came: a neighbour's money it was still using ends there. */
	const ownStart = (place: string, after: Year) =>
		Math.min(
			...catalog.currencies
				.filter((c) => c.iso && c.id.startsWith(place) && (c.validFrom ?? -Infinity) > after)
				.map((c) => c.validFrom!)
		);

	function uses(c: Currency): Use[] {
		const [start, end] = [c.validFrom ?? -Infinity, c.validTo ?? Infinity];
		const open = (to: Year) => (to === Infinity ? null : to);
		const members = MEMBERS[c.id]?.places;
		if (members)
			return members.map(([place, from, to]) => ({
				place,
				from: Math.max(from, start),
				to: open(Math.min(to ?? Infinity, end)),
				dated: true
			}));
		// The catalogue's list, with a withdrawn code that CLDR has for the same money (YD, ZR).
		const places = [
			...c.issuers.filter((t) => !NOT_DRAWN[c.id]?.includes(t)),
			...(c.id === 'ANG' ? ANTILLES.filter((t) => !c.issuers.includes(t)) : []),
			...Object.keys(WITHDRAWN_TERRITORIES).filter(
				(t) =>
					!c.issuers.includes(t) &&
					c.issuers.includes(WITHDRAWN_TERRITORIES[t]!.successor) &&
					periods.get(t)?.some((p) => p.id === c.id)
			)
		];
		const own = (place: string) =>
			(periods.get(place) ?? [])
				.filter((p) => p.id === c.id)
				.map((p) => ({ from: Math.max(p.from, start), to: Math.min(p.to, end) }))
				.filter((p) => p.from <= p.to);
		const someDated = places.some((p) => own(p).length);
		return places.flatMap((place): Use[] => {
			const dated = own(place);
			if (dated.length)
				return dated.map((p) => ({ place, from: p.from, to: open(p.to), dated: true }));
			const next = someDated ? ownStart(place, start) : Infinity;
			return [{ place, from: start, to: open(Math.min(next, end)), dated: false }];
		});
	}

	// ── Which shapes ─────────────────────────────────────────────────────────
	const now = new Date().getUTCFullYear();
	const inYears = (code: StateCode, y: Year): number | undefined =>
		typeof code === 'number' ? code : code[1] <= y && y <= code[2] ? code[0] : undefined;
	const stateIn = (codes: StateCode[], y: Year) =>
		codes.flatMap((x) => {
			const code = inYears(x, y);
			return states.filter((s) => s.code === code && s.from <= y && y <= s.to);
		});
	const centre = new Map([...territories].map(([k, s]) => [k, geoCentroid(largest(wound(s)))]));
	/** Whether a territory's centre lies in a state's borders; asked again for every year. */
	const known = new Map<Shape, Map<string, boolean>>();
	const inside = (place: string, shape: Shape) => {
		if (!centre.has(place)) return false;
		if (!known.has(shape)) known.set(shape, new Map());
		const places = known.get(shape)!;
		if (!places.has(place)) places.set(place, geoContains(wound(shape), centre.get(place)!));
		return places.get(place)!;
	};
	const missing = new Set<string>();
	const byName = Map.groupBy(past, (p) => p.name);

	/** `as`: in the borders of that year, not of this one. */
	type Drawn = Map<ShapeRef, boolean | { as: Year }>;
	/** The borders nearest in time of the states named, where there are none of the year. */
	function nearest(names: string[], y: Year): { as: Year; held: typeof past } | undefined {
		const dated = names.flatMap((n) => byName.get(n) ?? []);
		if (!dated.length) return undefined;
		const nearestIn = (p: { from: Year; to: Year }) => Math.min(p.to, Math.max(p.from, y));
		// Of a year before and one after, equally near, the one before: borders outlive a state.
		const as = dated.map(nearestIn).reduce((a, b) => {
			const [da, db] = [Math.abs(a - y), Math.abs(b - y)];
			return db < da || (db === da && b < a) ? b : a;
		});
		return { as, held: dated.filter((p) => p.from <= as && as <= p.to) };
	}

	function shapesIn(c: Currency, all: Use[], y: Year): Drawn {
		const out = shapesOf(c, all, y);
		const somewhere = SOMEWHERE_IN[c.id];
		for (const ref of out.keys())
			if (somewhere === true || somewhere?.some((place) => ref === place || ref === `t:${place}`))
				out.set(ref, true);
		for (const [ref, from, to] of LEFT_OUT[c.id] ?? [])
			if (from <= y && y <= (to ?? Infinity)) out.delete(ref);
		for (const [ref, from, to, approximate] of ALSO[c.id] ?? [])
			// A state of the time only in the years that it has borders
			if (
				from <= y &&
				y <= (to ?? Infinity) &&
				(!ref.startsWith('h:') || byName.get(ref.slice(2))?.some((p) => p.from <= y && y <= p.to))
			)
				out.set(ref, !!approximate);
		return out;
	}

	function shapesOf(c: Currency, all: Use[], y: Year): Drawn {
		const out: Drawn = new Map();
		const list = all.filter((u) => u.from <= y && y <= (u.to ?? Infinity));
		if (!list.length) return out;
		const today = (place: string, approximate: boolean) => {
			if (territories.has(place)) out.set(`t:${place}`, approximate);
			else if (STANDS_FOR[place]) out.set(STANDS_FOR[place], true);
			else if (WITHDRAWN_TERRITORIES[place])
				out.set(
					`t:${WITHDRAWN_TERRITORIES[place].successor}`,
					!DRAWN_ALREADY.has(WITHDRAWN_TERRITORIES[place].successor)
				);
			else missing.add(place);
		};
		if (y < 1886) {
			let held = (STATES[c.id] ?? [])
				.flatMap((n) => byName.get(n) ?? [])
				.filter((p) => p.from <= y && y <= p.to);
			for (const p of held) out.set(`h:${p.name}`, false);
			if (!held.length) {
				const near = nearest(STATES[c.id] ?? BORDERS_OF[c.id] ?? [], y);
				held = near?.held ?? [];
				for (const p of held) out.set(`h:${p.name}`, { as: near!.as });
			}
			const parts = REGIONS[c.id];
			if (!held.length && parts) for (const r of parts) out.set(`r:${r}`, asToday(r));
			else
				for (const u of list) {
					// A state of the time stands for the countries of today that lie in it, and for
					// the one the currency is filed under; its other territories are shown besides.
					if (held.length && (!u.dated || u.place === c.issuers[0])) continue;
					if (!held.some((p) => inside(u.place, p.shape))) today(u.place, true);
				}
			return out;
		}
		if (y > LAST_SHAPES) {
			for (const u of list) today(u.place, !!c.placeToday && !CURRENCY_STATES[c.id]);
			return out;
		}
		const own = CURRENCY_STATES[c.id];
		const found = own ? stateIn(own, y) : [];
		for (const s of found) out.set(`c:${s.code}`, false);
		if (found.length) return out;
		if (REGIONS[c.id]) {
			for (const r of REGIONS[c.id]!) out.set(`r:${r}`, asToday(r));
			return out;
		}
		const drawn: Shape[] = [];
		const left: Use[] = [];
		for (const u of list) {
			const of = c.placeToday
				? []
				: stateIn(CODES_FOR[c.id]?.[u.place] ?? CSHAPES[u.place] ?? [], y);
			for (const s of of) {
				out.set(`c:${s.code}`, false);
				drawn.push(s.shape);
			}
			if (!of.length) left.push(u);
		}
		for (const { place, to } of left) {
			// A republic of the Soviet Union, or India's later neighbours before 1947: drawn with the whole.
			if (!DRAWN_ALREADY.has(place) && drawn.some((shape) => inside(place, shape))) continue;
			// A state that ended before July of its last year: what followed it is drawn already.
			if (WITHDRAWN_TERRITORIES[place] && drawn.length && to === y) continue;
			// Small states and islands that CShapes leaves out have had the borders they have.
			today(place, !!c.placeToday || (!!CSHAPES[place] && !DRAWN_ALREADY.has(place)));
		}
		return out;
	}

	const areas: MapData['areas'] = {};
	for (const c of [...byId.values()].sort((a, b) => a.id.localeCompare(b.id, 'en'))) {
		if (!c.issuers.length && !MEMBERS[c.id] && !ALSO[c.id]) continue;
		const all = uses(c);
		const runs = new Map<string, Area>();
		const done: Area[] = [];
		// A commodity has no country of its own: only the places in ALSO
		const from = Math.min(
			...(all.length ? all : (ALSO[c.id] ?? []).map(([, from]) => ({ from }))).map((u) => u.from)
		);
		// A place in ALSO may have gone on using it after the catalogue's last year: silver dollars in Tibet.
		const ends = [...all.map((u) => u.to), ...(ALSO[c.id] ?? []).map(([, , end]) => end)];
		const to = Math.min(now, Math.max(...ends.map((end) => end ?? now)));
		if (!Number.isFinite(from)) continue;
		for (let y = from; y <= to; y++) {
			const at = shapesIn(c, all, y);
			for (const [key, run] of runs) {
				const drawn = at.get(run[0]);
				const same =
					typeof drawn === 'object' ? drawn.as === run[4] : drawn === !!run[3] && !run[4];
				if (!same) {
					done.push(run);
					runs.delete(key);
				}
			}
			for (const [ref, approximate] of at) {
				const run = runs.get(ref);
				if (run) run[2] = y;
				else if (typeof approximate === 'object') runs.set(ref, [ref, y, y, 1, approximate.as]);
				else runs.set(ref, approximate ? [ref, y, y, 1] : [ref, y, y]);
			}
		}
		for (const run of runs.values()) if (run[2] === now && c.validTo === undefined) run[2] = null;
		const list = [...done, ...runs.values()].sort(
			(a, b) => a[1] - b[1] || a[0].localeCompare(b[0], 'en')
		);
		if (list.length) areas[c.id] = list;
	}
	const unmet = Object.entries(STATES).flatMap(([id, names]) =>
		names
			.filter((n) => !areas[id]?.some(([ref]) => ref === `h:${n}`))
			.map((n) => {
				const years = byName.get(n) ?? [];
				const c = byId.get(id);
				return `${id} (${c?.validFrom}–${c?.validTo ?? ''}) and ${n} (${years[0]?.from}–${years.at(-1)?.to})`;
			})
	);
	if (unmet.length) throw new Error(`map-states.ts: never in the same years:\n${unmet.join('\n')}`);
	console.log(`  no shape: ${[...missing].sort().join(', ')}`);

	// ── The timeline's rows ──────────────────────────────────────────────────
	const apart = [
		// Named apart on the map, with money of their own, or places of their own in the catalogue.
		...new Set([
			...Object.values(ALSO).flatMap((list) =>
				list.flatMap(([ref, , , rough]) => (ref.startsWith('r:') && !rough ? [ref.slice(2)] : []))
			),
			...Object.values(STANDS_FOR).flatMap((ref) => (ref.startsWith('r:') ? [ref.slice(2)] : []))
		])
		// Western Sahara has a row for the whole.
	].filter((r) => r !== SAHARA_WEST && r !== SAHARA_EAST);
	const began = performance.now();
	const places = timelinePlaces(
		areas,
		territories,
		regions,
		apart,
		[
			...states.map((s) => ({ ...s, ref: `c:${s.code}` as ShapeRef })),
			...past.map((p) => ({ ...p, ref: `h:${p.name}` as ShapeRef }))
		],
		now
	);
	const rows = writeDataFile(resolve(OUT, 'places.json'), 'map', { places });
	console.log(
		`  places: ${(rows.json.length / 1024).toFixed(0)} KB, ${places.length} places, ${((performance.now() - began) / 1000).toFixed(0)} s`
	);

	// ── The files ────────────────────────────────────────────────────────────
	const layer = (list: Iterable<readonly [string, Shape]>): Border[] =>
		[...list].map(([id, shape]) => ({ shape, props: { id } }));
	const eras: [file: string, from: Year, to: Year, detail: number][] = [
		['before-500', earliest, 499, 0.02],
		['500', 500, 1499, 0.02],
		['1500', 1500, 1799, 0.015],
		['1800', 1800, 1885, 0.01]
	];
	const save = (name: string, topo: BorderFile) => {
		const { json } = writeDataFile(resolve(OUT, `${name}.json`), 'map', topo as never);
		console.log(`  ${name}: ${(json.length / 1024).toFixed(0)} KB`);
	};
	save(
		'today',
		withMeasures(
			borders(
				{
					territories: layer(territories),
					regions: layer(regions),
					unassigned: layer(unassigned.map((f) => [String(f.properties.BRK_A3), f.geometry])),
					lakes,
					ice: [
						...iceByDecade(await septembers()).map(({ shape, from, to }) => ({
							shape,
							props: { id: 'Arctic sea ice', from, to }
						}))
					],
					// Not leases (Baikonur, Guantánamo) or zones inside a country (Korea's demilitarized one).
					disputed: disputed
						.filter(
							(f) =>
								!NOT_DISPUTED.has(String(f.properties.BRK_A3)) &&
								!['Lease', 'Overlay'].includes(String(f.properties.TYPE))
						)
						.flatMap((f) => {
							const id = String(f.properties.BRK_A3);
							return disputedIn(id).map(([from, to], run) => ({
								shape: f.geometry,
								props: {
									id,
									...contested(f.properties),
									...datesOf(id, run),
									from,
									...(to !== null && { to })
								}
							}));
						})
				},
				0.002
			)
		)
	);
	// Today's land, with what no country has: the map draws nothing beyond it.
	const land = [...territories.values(), ...unassigned.map((f) => f.geometry)];
	const waters = lakes.map((l) => l.shape);
	/** Over today's shore, and along its lakes: as before where neither has changed. */
	const coasts = <T extends Dated>(list: T[], places: Shape[] = []): T[] =>
		kept(
			resolve(root, '.cache/build-state/coasts'),
			[list, land, places, waters],
			() => alongLakes(overTheShore(list, land, places), waters),
			process.argv.includes('--force')
		);
	save(
		'1886',
		withDetail(
			borders(
				{
					states: coasts(states, [...territories.values()]).map(({ code, from, to, shape }) => ({
						shape,
						props: { id: String(code), from, to }
					}))
				},
				0.004
			)
		)
	);
	/** Drawn in the borders of another year: in the file of the years they are drawn in. */
	const lent = (ref: ShapeRef, p: { from: Year; to: Year }, from: Year, to: Year) =>
		Object.values(areas).some((list) =>
			list.some(
				([r, a, b, , as]) =>
					as !== undefined &&
					r === ref &&
					p.from <= as &&
					as <= p.to &&
					a <= to &&
					(b ?? now) >= from
			)
		);
	const reaching = coasts(past);
	for (const [name, from, to, detail] of eras)
		save(
			name,
			withDetail(
				borders(
					{
						states: reaching
							.filter((p) => (p.from <= to && p.to >= from) || lent(`h:${p.name}`, p, from, to))
							.map((p) => ({ shape: p.shape, props: { id: p.name, from: p.from, to: p.to } }))
					},
					detail,
					2e4
				)
			)
		);

	for (const { code, from, to } of states)
		for (const y of [from, to])
			if (!nameIn(STATE_NAMES[code]?.names ?? [], y))
				throw new Error(`map-names.ts: no name for CShapes ${code} in ${y}`);

	const cities = (
		JSON.parse((await file('ne_10m_populated_places_simple')).toString()) as FeatureCollection<
			Point,
			Props
		>
	).features;
	const data: Omit<MapData, 'version' | 'generatedAt'> = {
		areas,
		states: Object.fromEntries(Object.entries(STATE_NAMES).map(([k, v]) => [k, v.names])),
		renamed: Object.fromEntries(Object.entries(RENAMED_SINCE).map(([k, v]) => [k, v.names])),
		regions: Object.fromEntries(
			[...regions.keys()].map((r) => [
				r,
				REGION_NAMES[r] ??
					String(provinces.find((f) => f.properties.iso_3166_2 === r)!.properties.name)
			])
		),
		towns: TOWNS.map(({ place, country, from, names }) => {
			const city = cities.find(
				(c) =>
					String(c.properties.name).replace(/\s+/g, ' ') === place &&
					c.properties.iso_a2 === country
			);
			if (!city) throw new Error(`map-names.ts: no ${place} in Natural Earth`);
			const at = city.geometry.coordinates.map((x) => Math.round(x * 100) / 100);
			return { at: at as [number, number], from, names };
		}),
		borders: [
			...eras.map(([name, from, to]) => ({ file: name, from, to, source: 'cliopatria' })),
			{ file: '1886', from: 1886, to: LAST_SHAPES, source: 'cshapes' },
			{ file: 'today', from: LAST_SHAPES + 1, to: null, source: 'natural-earth' }
		],
		notes: Object.fromEntries(Object.entries(MEMBERS).map(([id, m]) => [id, m.note])),
		stateNotes: STATE_NOTES,
		sources: sources()
	};
	const { json } = writeDataFile(resolve(OUT, 'use.json'), 'map', data);
	console.log(
		`  use: ${(json.length / 1024).toFixed(0)} KB, ${Object.keys(areas).length} currencies`
	);
}

/** A shape's largest part, whose centre lies in it more often than the whole's. */
function largest(shape: MultiPolygon): Polygon {
	const parts = shape.coordinates.map((c): Polygon => ({ type: 'Polygon', coordinates: c }));
	return parts.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
}

function sources(): Source[] {
	return [
		{
			id: 'cliopatria',
			name: 'Cliopatria 0.2.2 (Seshat Global History Databank)',
			url: 'https://github.com/Seshat-Global-History-Databank/cliopatria',
			license: 'CC BY 4.0',
			ref: {
				type: 'dataset',
				author: 'Seshat Global History Databank',
				date: '2026-11',
				title: 'Cliopatria',
				detail: 'Version 0.2.2; borders simplified',
				url: 'https://github.com/Seshat-Global-History-Databank/cliopatria',
				retrieved: retrieved('cliopatria')
			}
		},
		{
			id: 'cshapes',
			name: 'CShapes 2.0 (ETH Zürich, International Conflict Research)',
			url: 'https://icr.ethz.ch/data/cshapes/',
			license: 'CC BY-NC-SA 4.0',
			ref: {
				type: 'dataset',
				author:
					'Schvitz, G., Rüegger, S., Girardin, L., Cederman, L.-E., Weidmann, N., & Gleditsch, K. S.',
				date: '2022',
				title: 'CShapes',
				detail: 'Version 2.0; borders simplified',
				url: 'https://icr.ethz.ch/data/cshapes/',
				retrieved: retrieved('cshapes')
			}
		},
		{
			id: 'newberry',
			name: 'Atlas of Historical County Boundaries (Newberry Library)',
			url: 'https://digital.newberry.org/ahcb/',
			license: 'CC0',
			ref: {
				type: 'dataset',
				author: 'Long, J. H. (Ed.), Siczewicz, P., & Kelley, E.',
				date: '2011',
				title: 'U.S. historical counties',
				detail: 'Counties of each colony joined; borders simplified',
				url: 'https://digital.newberry.org/ahcb/downloads/united_states.html',
				retrieved: retrieved('newberry')
			}
		},
		{
			id: 'nsidc',
			name: 'Sea Ice Index 4 (NSIDC)',
			url: 'https://nsidc.org/data/g02135',
			license: 'Free to use with citation',
			ref: {
				type: 'dataset',
				author: 'Fetterer, F., Knowles, K., Meier, W. N., Savoie, M., & Windnagel, A. K.',
				date: '2017',
				title: 'Sea Ice Index',
				detail: 'Version 4; extent in September, 2018–2026',
				url: 'https://nsidc.org/data/g02135',
				retrieved: retrieved('nsidc-2026')
			}
		},
		{
			id: 'sibt1850',
			name: 'Arctic sea ice from 1850 (Walsh et al., NSIDC G10010)',
			url: 'https://nsidc.org/data/g10010',
			license: 'Free to use with citation',
			ref: {
				type: 'dataset',
				author: 'Walsh, J. E., Chapman, W. L., Fetterer, F., & Stewart, J. S.',
				date: '2019',
				title: 'Gridded monthly sea ice extent and concentration, 1850 onward',
				detail: 'Version 2; September, by decade',
				url: 'https://nsidc.org/data/g10010',
				retrieved: retrieved('sibt')
			}
		},
		{
			id: 'natural-earth',
			name: 'Natural Earth 5.1.2',
			url: 'https://www.naturalearthdata.com/',
			license: 'Public domain',
			ref: {
				type: 'dataset',
				author: 'Natural Earth',
				date: '2022',
				title:
					'Admin 0 – countries (ISO point of view), Admin 0 – breakaway, disputed areas, Admin 1 – states, provinces, and Lakes',
				detail: 'Version 5.1.2; borders simplified',
				url: 'https://www.naturalearthdata.com/',
				retrieved: retrieved('ne_10m_admin_0_countries_iso')
			}
		}
	];
}

await main();
