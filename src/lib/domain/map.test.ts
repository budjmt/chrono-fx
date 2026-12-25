import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { geoArea } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { checkMap } from '../../../scripts/data/validate-map.js';
import {
	areasAt,
	bordersFor,
	byEntry,
	changesOf,
	currenciesAt,
	nameIn,
	shapeName,
	yearsOf,
	type MapData
} from './map.js';
import { CurrencyIndex } from '../data/catalog.js';
import type { Catalog } from './types.js';

const read = <T>(path: string) => JSON.parse(readFileSync(`static/data/${path}`, 'utf8')) as T;
const map = read<MapData>('map/use.json');
const NOW = 2026;
const refs = (id: string, year: number) => areasAt(map, id, year).map((a) => a[0]);
const rough = (id: string, year: number) => areasAt(map, id, year).some((a) => a[3]);
const name = (ref: Parameters<typeof shapeName>[1], year: number) =>
	shapeName(map, ref, year, (code) => code);

describe('where currencies were used', () => {
	it('can all be drawn, dated and named', () => {
		const files = Object.fromEntries(
			map.borders.map((b) => [b.file, read<Topology>(`map/${b.file}.json`)])
		);
		expect(checkMap(map, files, read<Catalog>('core/catalog.json'), NOW)).toEqual([]);
	});

	it('follows countries joining and leaving a currency', () => {
		// CLDR: Croatia from 2023, Bulgaria from 2026.
		expect(refs('EUR', 2022)).not.toContain('t:HR');
		expect(refs('EUR', 2023)).toContain('t:HR');
		// The CFA franc from 1945; Guinea left in 1960, Mauritania in 1973 (EXTRA_PERIODS).
		expect(refs('XOF', 1950)).toEqual(
			expect.arrayContaining(['c:432', 'c:434', 'c:435', 'c:438', 'c:439'])
		);
		expect(refs('XOF', 1961)).not.toContain('c:438');
		expect(refs('XOF', 1974)).not.toContain('c:435');
	});

	it('draws a union once, not its parts over it', () => {
		expect(refs('SUR', 1980)).toEqual(['c:365']);
		expect(refs('YUD', 1980)).toEqual(['c:345']);
	});

	it('uses the state of the time, and says where only today’s borders are known', () => {
		expect(refs('X-XRD', 100)).toEqual(['h:Roman Empire']);
		expect(rough('X-XRD', 100)).toBe(false);
		// A colony’s money never takes the empire's borders.
		expect(refs('X-NYC', 1750)).toEqual(['r:US-NY']);
		expect(rough('X-NYC', 1750)).toBe(true);
		expect(refs('X-PLD', 1930)).toEqual(['c:291']);
	});

	it('keeps Palestine and Western Sahara apart from the states CShapes counts them to', () => {
		expect(refs('ILS', 2000)).toEqual(expect.arrayContaining(['c:666', 't:PS']));
		expect(refs('MAD', 2000)).toEqual(expect.arrayContaining(['c:600', 't:EH']));
	});

	it('gives every currency of a year, its years and its changes', () => {
		expect(currenciesAt(map, 1980).has('SUR')).toBe(true);
		expect(currenciesAt(map, 1980).has('EUR')).toBe(false);
		expect(yearsOf(map, 'X-PLD', NOW)).toEqual([1923, 1939]);
		expect(yearsOf(map, 'EUR', NOW)).toEqual([1999, NOW]);
		expect(changesOf(map, 'EUR', NOW)).toContain(2023);
		expect(changesOf(map, 'X-PLD', NOW)).toEqual([1923, 1939]);
	});
});

describe('contested places (docs/sensitivities.md)', () => {
	it('keeps the Soviet rouble out of the Baltic states before 1940', () => {
		expect(refs('X-SUB', 1930)).toEqual(['c:365']);
	});
	it('has the hryvnia in Crimea to 2013, and the rouble from 2014', () => {
		expect(refs('UAH', 2013)).toContain('r:UA-43');
		expect(refs('UAH', 2014)).toEqual(['t:UA']);
		expect(refs('RUB', 2013)).toEqual(['t:RU']);
		expect(refs('RUB', 2014)).toEqual(expect.arrayContaining(['r:UA-40', 'r:UA-43', 't:RU']));
	});
	it('has both currencies in the parts of Donetsk and Luhansk held since 2014, then the rouble', () => {
		for (const ref of ['r:X-DONETSK', 'r:X-LUHANSK']) {
			expect(refs('RUB', 2014)).not.toContain(ref);
			for (const year of [2015, 2022]) {
				expect(refs('UAH', year)).toContain(ref);
				expect(refs('RUB', year)).toContain(ref);
			}
			expect(refs('UAH', 2023)).not.toContain(ref);
			expect(refs('RUB', 2023)).toContain(ref);
		}
	});
	it('hatches the regions of Ukraine that Russia has held in part since 2022 with both', () => {
		const regions = ['r:UA-09', 'r:UA-14', 'r:UA-23', 'r:UA-65'];
		for (const id of ['UAH', 'RUB']) {
			expect(refs(id, 2021).filter((r) => regions.includes(r))).toEqual([]);
			const rough = areasAt(map, id, 2026).filter(([ref]) => regions.includes(ref));
			expect(rough.map(([ref]) => ref).sort()).toEqual(regions);
			expect(rough.every(([, , , approximate]) => approximate)).toBe(true);
		}
	});
	it('names the Golan Heights under Israel’s money from 1967', () => {
		expect(refs('ILP', 1966)).not.toContain('r:X-GOLAN');
		for (const [id, year] of [
			['ILP', 1967],
			['ILR', 1982],
			['ILS', 1990],
			['ILS', 2026]
		] as const)
			expect(refs(id, year)).toContain('r:X-GOLAN');
	});
	it('has the Egyptian pound in Gaza to 1966, not the Jordanian dinar', () => {
		expect(refs('EGP', 1960)).toContain('c:6511');
		expect(refs('JOD', 1960)).toEqual(['c:663', 'c:6631']);
	});
	it('names Palestine, Western Sahara and East Timor beside the states that held them', () => {
		expect(refs('ILR', 1982)).toEqual(['c:666', 'r:X-GOLAN', 't:PS']);
		expect(refs('MAD', 1990)).toEqual(['c:600', 't:EH']);
		expect(refs('IDR', 1990)).toEqual(['c:850', 't:TL']);
	});
	it('hatches Bosnia for the Yugoslav dinars its Serb-held areas used', () => {
		for (const id of ['YUR', 'X-YUO'])
			expect(map.areas[id]?.map((a) => [a[0], !!a[3]])).toEqual([
				['c:345', false],
				['c:346', true]
			]);
		// To 1998, when the convertible mark came.
		expect(areasAt(map, 'YUM', 1998)).toContainEqual(['c:346', 1994, 1998, 1]);
		expect(refs('YUM', 1999)).toEqual(['c:345']);
		expect(refs('X-YUG', 1994)).toEqual(['c:345']);
	});
	it('hatches Bosnia for the Croatian money its Croat-held areas used', () => {
		expect(areasAt(map, 'HRD', 1993)).toContainEqual(['c:346', 1992, 1994, 1]);
		expect(areasAt(map, 'HRK', 1995)).toContainEqual(['c:346', 1994, 1998, 1]);
		expect(refs('HRK', 1999)).toEqual(['c:344']);
	});
	it('hatches occupation money', () => {
		for (const id of ['X-IDJ', 'X-MYJ', 'X-XOP', 'X-PHJ', 'X-MMJ', 'X-CNM', 'X-CNJ'])
			expect(areasAt(map, id, 1943).every((a) => a[3] === 1)).toBe(true);
	});
});

it('draws every country whole, with what it administers', () => {
	// Square kilometres; Natural Earth's file for ISO 3166 has 54,738 for Guyana.
	const today = read<Topology>('map/today.json');
	const size = (id: string) => {
		const g = (today.objects.territories as GeometryCollection<{ id: string }>).geometries.find(
			(x) => (x.properties as { id: string }).id === id
		);
		return geoArea(feature(today, g as never)) * 6371 ** 2;
	};
	expect(size('GY') / 212_139).toBeCloseTo(1, 1);
	expect(size('EH') / 268_920).toBeCloseTo(1, 1);
	expect(size('MA') / 413_123).toBeCloseTo(1, 1);
	expect(size('RS') / 77_470).toBeCloseTo(1, 1);
	expect(size('MY') / 329_334).toBeCloseTo(1, 1);
});

it('joins the codes of one currency, and leaves out units of account', () => {
	const catalog = read<Catalog>('core/catalog.json');
	const index = new CurrencyIndex(catalog.currencies);
	const joined = byEntry(map, (id) => index.entry(id));
	expect(areasAt(joined, 'SUR', 1950).map((a) => a[0])).toEqual(['c:365']);
	expect(joined.areas['X-SUL']).toBeUndefined();
	expect(joined.areas.MXV).toBeUndefined();
});

describe('names of the time', () => {
	it('change when the state’s did', () => {
		expect(name('c:365', 1910)).toBe('Russian Empire');
		expect(name('c:365', 1950)).toBe('Soviet Union');
		expect(name('c:365', 2000)).toBe('Russia');
		expect(name('c:780', 1971)).toBe('Ceylon');
		expect(name('c:780', 1972)).toBe('Sri Lanka');
		expect(name('t:SZ', 2015)).toBe('Swaziland');
		expect(name('t:SZ', 2020)).toBe('SZ');
		// Standing in for older borders, today's country has today's name.
		expect(name('t:SZ', 1700)).toBe('SZ');
	});

	it('change for towns', () => {
		const at = (lon: number) => map.towns.find((t) => Math.abs(t.at[0] - lon) < 0.1)!.names;
		expect(nameIn(at(28.97), 1900)).toBe('Constantinople');
		expect(nameIn(at(28.97), 1930)).toBe('Istanbul');
		expect(nameIn(at(30.31), 1920)).toBe('Petrograd');
	});
});

it('knows whose borders each year has', () => {
	expect(bordersFor(map, -100)?.source).toBe('cliopatria');
	expect(bordersFor(map, 1885)?.source).toBe('cliopatria');
	expect(bordersFor(map, 1886)?.source).toBe('cshapes');
	expect(bordersFor(map, NOW)?.source).toBe('natural-earth');
});
