import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkPlaces } from '../../../scripts/data/validate-map.js';
import type { MapData } from './map.js';
import {
	lanesOf,
	placesByEntry,
	roundYears,
	usedIn,
	type PlacesData,
	type PlaceUse,
	type TimelinePlace
} from './place-timeline.js';

const read = <T>(path: string) => JSON.parse(readFileSync(`static/data/${path}`, 'utf8')) as T;
const { places } = read<PlacesData>('map/places.json');
/** The ECU, the SDR and the like, which the app leaves out until chosen (placesByEntry). */
const shared = new Set(Object.keys(read<MapData>('map/use.json').notes));
/** What a place used in a year; `~` marks a part of it. */
const inUse = (ref: string, year: number) =>
	usedIn(
		places.find((p) => p.ref === ref)!,
		year
	)
		.filter((u) => !shared.has(u[0]))
		.map((u) => u[0] + (u[3] ? '~' : ''));

describe('the rows', () => {
	it('have every currency of the map, in every year it is drawn', () => {
		expect(checkPlaces(read<MapData>('map/use.json'), places, 2026)).toEqual([]);
	});

	it('are places of today, whichever state they were in', () => {
		expect(inUse('t:FR', 100)).toEqual(['X-XRD']);
		expect(inUse('t:LV', 1970)).toContain('SUR');
		expect(inUse('t:PL', 1900)).toEqual(expect.arrayContaining(['X-DEG~', 'X-RUE~', 'X-AHK~']));
	});

	it('show what was used together', () => {
		expect(inUse('t:DE', 2000).sort()).toEqual(['DEM', 'EUR']);
		expect(inUse('r:X-DONETSK', 2018).sort()).toEqual(['RUB', 'UAH']);
		expect(inUse('r:X-DONETSK', 2024)).toEqual(['RUB']);
		expect(inUse('t:UA', 2024).sort()).toEqual(['RUB~', 'UAH']);
	});

	it('keep contested places to the money used there', () => {
		// CShapes counts Taiwan in China until 1949.
		expect(inUse('t:TW', 1948)).toEqual(['X-TWL']);
		expect(inUse('r:CN-XZ', 1900)).toEqual(expect.arrayContaining(['X-XTB~', 'X-CNT~']));
		// Morocco holds a part of it.
		expect(inUse('t:EH', 2000)).toEqual(['DZD~', 'MAD~']);
		expect(inUse('t:EH', 1970)).toEqual(['ESP~']);
		expect(inUse('t:XK', 2010)).toEqual(['EUR', 'RSD~']);
		expect(inUse('r:X-CYPRUS-N', 1980)).toEqual(['CYP', 'TRL']);
		expect(inUse('r:X-CYPRUS-N', 2020)).toEqual(['TRY']);
		expect(inUse('r:X-ABKHAZIA', 2020)).toEqual(['RUB']);
		expect(inUse('r:X-OSSETIA-S', 2005)).toEqual(['GEL~', 'RUB~']);
		expect(inUse('r:CN-XZ', 1945)).toEqual(['X-XTS']);
		expect(inUse('r:CN-XZ', 1954)).toEqual(['X-XTS', 'X-CNU~']);
		expect(inUse('r:CN-XZ', 1957)).toEqual(['X-XTS', 'X-CNU~', 'CNY~']);
		expect(inUse('r:CN-XZ', 1970)).toEqual(['CNY']);
		expect(inUse('t:KP', 1940)).toEqual(['X-KRY']);
	});

	it('count a currency’s states together, and keep neighbours apart', () => {
		// Alaska and Hawaii are states of their own in CShapes.
		expect(inUse('t:US', 1900)).toContain('USD');
		// A rough border puts a part of Hong Kong in China.
		expect(inUse('t:HK', 1980)).toEqual(['HKD']);
		expect(inUse('t:FR', 1980)).toEqual(['FRF']);
	});
});

const place = (uses: PlaceUse[]): TimelinePlace => ({ ref: 't:XX', continent: 'Europe', uses });

describe('placesByEntry', () => {
	it('joins the codes of one currency, all over before in part, without units of account', () => {
		const [p] = placesByEntry(
			[
				place([
					['OLD', 1900, 1949],
					['NEW', 1950, null],
					['NEW', 1930, 1960, 1],
					['UNIT', 1950, 1999]
				])
			],
			(id) => (id === 'UNIT' ? { id, kind: 'account' } : { id: 'NEW', kind: 'national' })
		);
		expect(p!.uses).toEqual([['NEW', 1900, null]]);
	});

	it('keeps the unit of account that is chosen', () => {
		const entry = (id: string) => ({ id, kind: 'account' as const });
		const places = [place([['ECU', 1979, 1998]]), place([['UDI', 1995, null]])];
		expect(placesByEntry(places, entry)).toEqual([]);
		// People paid in it too: there without being chosen.
		expect(placesByEntry([place([['X-MBV', 1713, 1908]])], entry)).toHaveLength(1);
		expect(placesByEntry(places, entry, 'ECU').map((p) => p.uses)).toEqual([[['ECU', 1979, 1998]]]);
	});
});

describe('lanesOf', () => {
	it('puts currencies used together side by side, and hands a lane on', () => {
		const { bars, lanes } = lanesOf(
			[
				['A', 1900, 1950],
				['B', 1920, 1930, 1],
				['C', 1950, null]
			],
			1800,
			2026
		);
		expect(lanes).toBe(2);
		expect(bars.map((b) => [b.id, b.lane, b.from, b.to])).toEqual([
			['A', 0, 1900, 1949],
			['B', 1, 1920, 1930],
			['C', 0, 1950, 2026]
		]);
	});

	it('leaves out what lies before the axis, and cuts what began before it', () => {
		const { bars } = lanesOf(
			[
				['A', 1700, 1750],
				['B', 1750, 1850]
			],
			1800,
			2026
		);
		expect(bars.map((b) => [b.id, b.from])).toEqual([['B', 1800]]);
	});
});

it('marks round years, no nearer than the gap', () => {
	expect(roundYears(1800, 2026, (y) => y, 45)).toEqual([1800, 1850, 1900, 1950, 2000]);
	expect(roundYears(-500, 600, (y) => y, 400)).toEqual([-499, 1, 500]);
});
