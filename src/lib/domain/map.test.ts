import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { geoArea, geoContains } from 'd3-geo';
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
	onlyWhenChosen,
	shapeName,
	stateNoteAt,
	yearsOf,
	type MapData
} from './map.js';
import { CurrencyIndex } from '../data/catalog.js';
import type { TimelinePlace } from './place-timeline.js';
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

	it('has the areas of the blank states’ to-do list', () => {
		for (const [id, year, ref] of [
			['XAU', 1100, 'h:Tibetans'],
			['X-CNW', 400, 'h:Tarim Basin (Western Regions)'],
			['X-INW', 1100, 'h:Pala Empire'],
			['X-INY', 1600, 'h:Bijapur Sultanate'],
			['X-CNW', 1600, 'h:Trịnh lords'],
			['X-XRS', 520, 'h:Ostrogothic Kingdom'],
			['X-OTA', 1600, 'h:Principality of Moldavia'],
			['X-XHF', 1300, 'h:Zayyanid Dynasty'],
			['X-XGH', 1370, 'h:Blue Horde'],
			['X-INK', 300, 'h:Eastern Kushans'],
			['X-XBD', 1600, 'h:Tümed'],
			['X-XCO', 1000, 'h:Caliphate of Córdoba'],
			['X-XRD', 100, 'h:Caucasian Iberia'],
			['X-XPA', -49, 'h:Caucasian Albania']
		] as const)
			expect(refs(id, year), id).toContain(ref);
		// In place of the borders that stood in for them
		expect(refs('X-XGH', 1370)).not.toContain('h:Golden Horde');
		expect(refs('X-INK', 300)).not.toContain('h:Kushan Empire');
		expect(stateNoteAt(map, 'h:Tibetan Empire', 639)).toBeDefined();
		for (const [ref, year] of [
			['h:First Bulgarian Empire', 800],
			['h:Kimek-Kipchak confederation', 1000],
			['h:Ethiopian Empire', 1400],
			['h:Nogai Horde', 1650]
		] as const)
			expect(stateNoteAt(map, ref, year), ref).toBeDefined();
		expect(stateNoteAt(map, 'h:Tibetan Empire', 640)).toBeUndefined();
	});

	it('has a place once for a currency known by several codes', () => {
		const zimbabwe = byEntry(map, (id) => ({ id: id === 'ZWR' ? 'X-ZWF' : id }));
		expect(areasAt(map, 'ZWR', 2009)).toHaveLength(1);
		expect(areasAt(zimbabwe, 'X-ZWF', 2009).map((a) => a[0])).toEqual(['c:552']);
		expect(currenciesAt(zimbabwe, 2009).get('X-ZWF')).toHaveLength(1);
	});

	it('uses the state of the time, and says where only today’s borders are known', () => {
		expect(refs('X-XRD', 100).toSorted()).toEqual([
			'h:Caucasian Albania',
			'h:Caucasian Iberia',
			'h:Kingdom of Armenia',
			'h:Roman Empire'
		]);
		// All over the empire, and somewhere within its neighbours.
		expect(
			areasAt(map, 'X-XRD', 100)
				.filter((a) => !a[3])
				.map((a) => a[0])
		).toEqual(['h:Roman Empire']);
		// A colony’s money never takes the empire's borders.
		expect(refs('X-NYC', 1750)).toEqual(['h:New York']);
		expect(rough('X-NYC', 1750)).toBe(false);
		expect(refs('X-NSC', 1770)).toEqual(['r:CA-NS']);
		expect(rough('X-NSC', 1770)).toBe(true);
		expect(refs('X-PLD', 1930)).toEqual(['c:291']);
	});

	it('keeps the Made Beaver to the Hudson’s Bay Company’s lands', () => {
		expect(refs('X-MBV', 1791)).toEqual(['r:X-RUPERT']);
		expect(refs('X-MBV', 1830).sort()).toEqual(['r:X-HBC-COLUMBIA', 'r:X-HBC-NW', 'r:X-RUPERT']);
		expect(refs('X-MBV', 1867)).toEqual(expect.arrayContaining(['r:X-HBC-YUKON', 'r:X-RUPERT']));
		expect(refs('X-MBV', 1900).sort()).toEqual(['r:X-HBC-NW', 'r:X-RUPERT-LATER']);
		for (const y of [1713, 1791, 1830, 1886, 1908]) expect(rough('X-MBV', y)).toBe(true);
	});

	it('borrows a state’s nearest borders for years in which the source has none, and says which', () => {
		const borrowed: [id: string, year: number, ref: string][] = [
			['X-XBS', -1140, 'h:Babylonia'],
			['X-EGB', -2100, 'h:Old Kingdom of Egypt'],
			['X-EGR', 100, 'h:Ptolemaic Kingdom']
		];
		for (const [id, year, ref] of borrowed) {
			const areas = areasAt(map, id, year);
			const area = areas.find((a) => a[0] === ref);
			expect(area?.[3], `${id} in ${year}`).toBe(1);
			expect(area![4]).not.toBe(year);
			expect(areas.filter(([r]) => r === 't:IQ' || r === 't:EG')).toEqual([]);
		}
		// Not for a colony, which never had the empire's borders.
		expect(refs('X-JMC', 1700)).toEqual(['t:JM']);
	});

	it('draws old money in the states of the time, not in today’s or later ones', () => {
		expect(refs('INR', 1840)).toEqual(['h:British East India Company']);
		expect(refs('X-XRG', 1544)).toContain('h:Holy Roman Empire Minor States');
		expect(refs('X-XRG', 1500)).toContain('h:Swiss Confederation');
		for (const id of ['X-XRG', 'X-DEI', 'X-DEN', 'X-DES'])
			for (const y of [1400, 1544, 1600, 1700]) expect(refs(id, y)).not.toContain('t:DE');
		expect(refs('X-IDG', 1700)).toEqual(['h:Dutch East India Company']);
		expect(refs('X-BRS', 1770)).toEqual(['h:Portuguese Empire']);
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
		expect(refs('RUB', 2013)).toEqual(['r:X-ABKHAZIA', 'r:X-OSSETIA-S', 't:RU']);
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
	it('dots the regions of Ukraine that Russia has held in part since 2022 with both', () => {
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
	it('has the pound and the lira in Northern Cyprus to 1983, then the lira', () => {
		const north = 'r:X-CYPRUS-N';
		expect(refs('TRL', 1973)).not.toContain(north);
		for (const year of [1974, 1983])
			for (const id of ['CYP', 'TRL']) expect(refs(id, year)).toContain(north);
		expect(refs('CYP', 1984)).not.toContain(north);
		expect(refs('TRL', 1984)).toContain(north);
		expect(refs('TRY', 2026)).toContain(north);
		expect(refs('EUR', 2026)).not.toContain(north);
	});
	it('has the rouble in Abkhazia and South Ossetia from 1993', () => {
		for (const ref of ['r:X-ABKHAZIA', 'r:X-OSSETIA-S']) {
			expect(refs('RUR', 1993)).toContain(ref);
			expect(refs('RUB', 2026)).toContain(ref);
		}
		const lari = (year: number) =>
			areasAt(map, 'GEL', year).find(([ref]) => ref === 'r:X-OSSETIA-S')?.[3];
		const rouble = (year: number) =>
			areasAt(map, 'RUB', year).find(([ref]) => ref === 'r:X-OSSETIA-S')?.[3];
		expect(rouble(2007)).toBe(1); // Akhalgori was Georgia’s until 2008
		expect(rouble(2008)).toBeUndefined();
		expect(lari(2010)).toBe(1);
		expect(lari(2011)).toBeUndefined();
	});
	it('has the mark, then the euro in Kosovo, with the dinar dotted', () => {
		for (const [id, year] of [
			['DEM', 2000],
			['EUR', 2005],
			['EUR', 2007]
		] as const)
			expect(areasAt(map, id, year)).toContainEqual([
				't:XK',
				expect.any(Number),
				expect.anything()
			]);
		for (const [id, year] of [
			['YUM', 2000],
			['CSD', 2005],
			['RSD', 2026]
		] as const)
			expect(areasAt(map, id, year).find(([ref]) => ref === 't:XK')?.[3], id).toBe(1);
	});
	it('has Tibet’s own money to 1959, and the renminbi all over from then', () => {
		for (const id of ['X-CNR', 'CNY'])
			for (let y = 1949; y < 1955; y++) expect(refs(id, y)).not.toContain('r:CN-XZ');
		// In Chamdo from 1955.
		expect(areasAt(map, 'CNY', 1958)).toContainEqual(['r:CN-XZ', 1955, 1958, 1]);
		expect(refs('CNY', 1959)).toContain('r:CN-XZ');
		expect(refs('X-XTS', 1945)).toEqual(['c:711']);
		expect(refs('X-XTS', 1955)).toEqual(['r:CN-XZ']);
		expect(areasAt(map, 'X-CNU', 1960)).toEqual([['r:CN-XZ', 1951, 1962, 1]]);
	});
	it('has the peseta, then the dirham and the Algerian dinar in Western Sahara', () => {
		expect(areasAt(map, 'ESP', 1970).find(([ref]) => ref === 't:EH')?.[3]).toBe(1);
		expect(refs('ESP', 1977)).not.toContain('t:EH');
		expect(refs('MAD', 2026)).toEqual(['r:X-SAHARA-W', 't:MA']);
		expect(refs('DZD', 2026)).toEqual(['r:X-SAHARA-E', 't:DZ']);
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
	it('dots Bosnia for the Yugoslav dinars its Serb-held areas used', () => {
		for (const id of ['YUR', 'X-YUO'])
			expect(map.areas[id]?.map((a) => [a[0], !!a[3]])).toEqual([
				['c:345', false],
				['c:346', true]
			]);
		// To 1998, when the convertible mark came.
		expect(areasAt(map, 'YUM', 1998)).toContainEqual(['c:346', 1994, 1998, 1]);
		expect(refs('YUM', 1999)).toEqual(['c:345', 't:XK']);
		expect(refs('X-YUG', 1994)).toEqual(['c:345']);
	});
	it('dots Bosnia for the Croatian money its Croat-held areas used', () => {
		expect(areasAt(map, 'HRD', 1993)).toContainEqual(['c:346', 1992, 1994, 1]);
		expect(areasAt(map, 'HRK', 1995)).toContainEqual(['c:346', 1994, 1998, 1]);
		expect(refs('HRK', 1999)).toEqual(['c:344']);
	});
	it('dots occupation money', () => {
		for (const id of ['X-IDJ', 'X-MYJ', 'X-XOP', 'X-PHJ', 'X-MMJ', 'X-CNM', 'X-CNJ'])
			expect(areasAt(map, id, 1943).every((a) => a[3] === 1)).toBe(true);
	});
});

describe('colonies that used the ruling power’s money (R-166)', () => {
	const at = (id: string, ref: string, year: number) =>
		areasAt(map, id, year).find(([r]) => r === ref);
	const solid = (id: string, ref: string, year: number) => {
		const area = at(id, ref, year);
		return !!area && !area[3];
	};
	const dotted = (id: string, ref: string, year: number) => at(id, ref, year)?.[3] === 1;

	it('has the franc in French Africa up to the CFA franc', () => {
		// The nine colonies of West Africa and four of Equatorial Africa (US handbook, 1930).
		for (const n of [432, 433, 434, 435, 436, 437, 438, 439, 481, 482, 483, 484])
			expect(solid('X-FRR', `c:${n}`, 1930), String(n)).toBe(true);
		expect(dotted('X-FRR', 'c:433', 1900)).toBe(true);
		for (const n of [432, 433, 434, 437, 438]) {
			expect(dotted('X-FRR', `c:${n}`, 1906), String(n)).toBe(true);
			expect(solid('X-FRR', `c:${n}`, 1907), String(n)).toBe(true);
		}
		// Mauritania reckoned in cloth, and Niger was hardly held: only the survey of 1930 says so.
		for (const n of [435, 436]) expect(dotted('X-FRR', `c:${n}`, 1929), String(n)).toBe(true);
		expect(dotted('X-FRR', 'c:481', 1916)).toBe(true);
		expect(dotted('X-FRR', 'c:580', 1899)).toBe(true); // beside others, until it was the only legal money
		expect(solid('X-FRR', 'c:580', 1900)).toBe(true);
		expect(at('X-FRR', 'c:433', 1945)).toBeUndefined();
		// Not French West Africa as France claimed it in 1900, to Morocco and Libya.
		expect(refs('X-FRR', 1900)).not.toContain('c:430');
		// Algeria and France itself are as they were.
		expect(refs('X-FRR', 1930)).toContain('c:220');
		expect(refs('X-FRR', 1930)).not.toContain('c:615');
	});
	it('has the mark, then the occupiers’ money, in the German colonies', () => {
		expect(solid('X-DEG', 'c:460', 1893)).toBe(true);
		expect(solid('X-DEG', 'c:565', 1901)).toBe(true);
		for (const id of ['X-FRR', 'X-XWP']) expect(dotted(id, 'c:460', 1916), id).toBe(true);
		expect(dotted('X-FRR', 'c:470', 1916)).toBe(true);
		// From 1919 CShapes 460 is the British part of Togoland alone.
		expect(at('X-FRR', 'c:460', 1919)).toBeUndefined();
		expect(solid('X-XWP', 'c:460', 1919)).toBe(true);
		expect(solid('X-FRR', 'c:471', 1921)).toBe(true);
		expect(solid('X-XWP', 'c:462', 1930)).toBe(true);
		expect(dotted('X-ZAP', 'c:565', 1918)).toBe(true);
		expect(solid('X-ZAP', 'c:565', 1919)).toBe(true);
	});
	it('has South Africa’s money in the territories around it, and sterling in the Rhodesias', () => {
		for (const n of [565, 570, 571, 572]) {
			expect(solid('X-ZAP', `c:${n}`, 1950), String(n)).toBe(true);
			expect(solid('ZAR', `c:${n}`, 1962), String(n)).toBe(true);
		}
		expect(dotted('X-ZAP', 'c:570', 1910)).toBe(true);
		for (const n of [551, 552, 553]) {
			expect(solid('GBP', `c:${n}`, 1930), String(n)).toBe(true);
			expect(at('GBP', `c:${n}`, 1940), String(n)).toBeUndefined();
			expect(refs('X-SRP', 1940)).toContain(`c:${n}`);
		}
	});
	it('dots the money of the occupations of Ethiopia and Eritrea', () => {
		expect(dotted('ITL', 'c:530', 1938)).toBe(true);
		expect(dotted('X-EAS', 'c:530', 1943)).toBe(true);
		expect(dotted('X-EAS', 'c:531', 1950)).toBe(true);
		expect(solid('ITL', 'c:531', 1930)).toBe(true);
	});
});

describe('Africa in the 19th century (R-166)', () => {
	const at = (id: string, ref: string, year: number) =>
		areasAt(map, id, year).find(([r]) => r === ref);
	const solid = (id: string, ref: string, year: number) => {
		const area = at(id, ref, year);
		return !!area && !area[3];
	};
	const dotted = (id: string, ref: string, year: number) => at(id, ref, year)?.[3] === 1;

	it('has the states of the time, before the colonies', () => {
		expect(solid('X-GHA', 'h:Ashanti Empire', 1860)).toBe(true); // gold dust, and nothing else
		expect(dotted('X-NGC', 'h:Sokoto Caliphate', 1850)).toBe(true);
		for (const ref of [
			'h:Bornu Empire',
			'h:Sokoto Caliphate',
			'h:Ethiopian Empire',
			'r:X-LAKE-CHAD'
		])
			expect(dotted('X-ATT', ref, 1870), ref).toBe(true);
		for (const id of ['X-FRR', 'MXP']) expect(dotted(id, 'h:Merina Kingdom', 1872), id).toBe(true);
		expect(dotted('X-OTL', 'h:Ottoman Tripolitania', 1870)).toBe(true);
		// Shendi took only Spain's dollars in 1814, not Austria's.
		expect(dotted('X-XSD', 'h:Funj Sultanate', 1814)).toBe(true);
		expect(refs('X-ATT', 1814)).not.toContain('h:Funj Sultanate');
	});
	it('has cowries in Buganda and guinée cloth on the Senegal, dotted, and not beyond', () => {
		for (const y of [1800, 1870, 1905]) {
			expect(refs('X-UGC', y)).toEqual(['r:X-BUGANDA']);
			expect(dotted('X-UGC', 'r:X-BUGANDA', y)).toBe(true);
		}
		expect(refs('X-UGC', 1906)).toEqual([]);
		expect(refs('X-SNG', 1820).sort()).toEqual(['r:X-MOORS', 'r:X-SENEGAL-VALLEY']);
		expect(refs('X-SNG', 1870).sort()).toEqual(['r:ML-1', 'r:X-MOORS', 'r:X-SENEGAL-VALLEY']);
		expect(refs('X-SNG', 1887)).toContain('r:X-BAMAKO');
		expect(refs('X-SNG', 1907).sort()).toEqual(['r:X-MOORS', 'r:X-SENEGAL-VALLEY']);
		for (const ref of refs('X-SNG', 1887)) expect(dotted('X-SNG', ref, 1887), ref).toBe(true);
	});
	it('has the rupee take over from the thaler on the East African coast', () => {
		expect(dotted('X-ATT', 'h:Omani coast of East Africa', 1851)).toBe(true);
		expect(at('INR', 'h:Sultanate of Zanzibar', 1862)).toBeUndefined();
		expect(dotted('INR', 'h:Sultanate of Zanzibar', 1863)).toBe(true);
		expect(dotted('INR', 'c:501', 1897)).toBe(true);
		expect(solid('INR', 'c:501', 1898)).toBe(true);
		expect(at('INR', 'c:501', 1906)).toBeUndefined(); // the East African rupee
	});
	it('has sterling beside foreign coins in West Africa, and alone where a law or survey says so', () => {
		for (const id of ['GBP', 'X-FRR', 'MXP']) expect(dotted(id, 't:GM', 1860), id).toBe(true);
		expect(at('MXP', 't:GM', 1880)).toBeUndefined(); // demonetised
		expect(dotted('GBP', 'c:452', 1888)).toBe(true); // gold dust was legal tender to 1889
		expect(solid('GBP', 'c:452', 1890)).toBe(true);
		expect(dotted('GBP', 'c:452', 1907)).toBe(true); // with Asante and the north
		expect(dotted('GBP', 't:SH', 1879)).toBe(true);
		expect(solid('GBP', 't:SH', 1880)).toBe(true);
		for (const year of [1914, 1920, 1942]) expect(solid('GBP', 'c:450', year)).toBe(true);
		expect(dotted('USD', 'c:450', 1940)).toBe(true); // the law of 1935 waited until 1943
		expect(at('GBP', 'c:450', 1943)).toBeUndefined();
	});
	it('has the Cape’s money in Bechuanaland and Basutoland from the years it was the only one', () => {
		expect(solid('X-GBP-ZA', 'c:5612', 1886)).toBe(true); // the crown colony, now in South Africa
		expect(dotted('X-GBP-ZA', 'c:571', 1890)).toBe(true);
		expect(solid('X-GBP-ZA', 'c:571', 1891)).toBe(true);
		expect(dotted('X-GBP-ZA', 'c:570', 1892)).toBe(true);
		expect(solid('X-GBP-ZA', 'c:570', 1893)).toBe(true);
	});
	it('leaves places blank for which no dated source was found', () => {
		const { places } = read<{ places: TimelinePlace[] }>('map/places.json');
		const blank = (code: string, year: number) =>
			!places
				.find((p) => p.ref === `t:${code}`)
				?.uses.some(([, from, to]) => from <= year && year <= (to ?? NOW));
		for (const code of ['MW', 'ZM', 'CF']) expect(blank(code, 1870), code).toBe(true);
		// Cowries and guinée cloth, in part of each
		for (const code of ['UG', 'MR']) expect(blank(code, 1870), code).toBe(false);
		for (const code of ['TD', 'GQ', 'LR', 'YT', 'SH']) {
			expect(blank(code, 1890), code).toBe(false);
			expect(blank(code, 1914), code).toBe(false);
		}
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

it('joins the codes of one currency', () => {
	const catalog = read<Catalog>('core/catalog.json');
	const index = new CurrencyIndex(catalog.currencies);
	const joined = byEntry(map, (id) => index.entry(id));
	expect(areasAt(joined, 'SUR', 1950).map((a) => a[0])).toEqual(['c:365']);
	expect(joined.areas['X-SUL']).toBeUndefined();
	const leftOut = (id: string) => onlyWhenChosen(index.get(id)!);
	expect(currenciesAt(joined, 1995, leftOut).has('MXV')).toBe(false);
	expect(currenciesAt(joined, 1900, leftOut).has('X-CNK')).toBe(false);
	// Units of account that stay with the other currencies.
	for (const [id, year] of [
		['X-VAT', 1700],
		['X-XWA', 1900]
	] as const) {
		expect(index.get(id)!.kind, id).toBe('account');
		expect(currenciesAt(joined, year, leftOut).has(id), id).toBe(true);
	}
	// A company's or a society's money is shown with the rest (R-191).
	for (const [id, year] of [
		['X-MBV', 1830],
		['X-LBN', 1833]
	] as const) {
		expect(index.get(id)!.kind, id).toBe('private');
		expect(currenciesAt(joined, year, leftOut).has(id), id).toBe(true);
	}
	expect(refs('MXV', 1995)).toEqual(['c:70']);
});

it('draws money the app has over more of the states that used it', () => {
	expect(refs('XAG', 1196)).toContain('h:Pagan Kingdom');
	expect(refs('XAG', 1195)).not.toContain('h:Pagan Kingdom');
	expect(areasAt(map, 'X-XAD', 850).map((a) => [a[0], !!a[3]])).toContainEqual([
		'h:Aghlabid Dynasty',
		false
	]);
	expect(refs('X-EGF', 1120)).toContain('h:Makuria');
	// Silver tankas like Delhi's, not its billon
	expect(refs('X-INT', 1400)).toContain('h:Bahmani Sultanate');
	expect(refs('X-IND', 1400)).toEqual([]);
	expect(refs('X-RUG', 1410)).toEqual([]);
});

it('says how people paid in a state without coins, where that is known', () => {
	expect(stateNoteAt(map, 'h:Inca Empire', 1500)?.text).toContain('labour');
	expect(stateNoteAt(map, 'h:Inca Empire', 1533)).toBeUndefined();
	// Angkor's fines were set in gold and silver from 889: that is drawn, and nothing is said.
	expect(stateNoteAt(map, 'h:Khmer Empire', 888)).toBeDefined();
	expect(stateNoteAt(map, 'h:Khmer Empire', 889)).toBeUndefined();
	expect(refs('XAG', 888)).not.toContain('h:Khmer Empire');
	for (const year of [889, 1296, 1439]) expect(refs('XAG', year)).toContain('h:Khmer Empire');
	// Gold to the last account of a fine in it
	for (const year of [889, 1349]) expect(refs('XAU', year)).toContain('h:Khmer Empire');
	expect(refs('XAU', 1350)).not.toContain('h:Khmer Empire');
	// A state whose money the app doesn't have has no note: that isn't the same.
	expect(stateNoteAt(map, 'h:Chola Empire', 1000)).toBeUndefined();
});

it('draws a unit of account over the countries that shared it', () => {
	const names = (id: string, year: number) =>
		refs(id, year)
			.map((ref) => name(ref, year))
			.sort();
	const nine = names('X-EUA', 1976);
	expect(nine).toHaveLength(9);
	expect(names('XEU', 1983)).toEqual(nine);
	// The drachma from 1984, the peseta and escudo from 1989; Austria, Finland and Sweden never.
	expect(names('XEU', 1984).filter((n) => !nine.includes(n))).toEqual(['Greece']);
	expect(names('XEU', 1998)).toHaveLength(12);
	expect(names('X-TRR', 1964)).toHaveLength(8);
	expect(names('X-TRR', 1973)).not.toContain('Cuba');
	expect(names('X-TRR', 1974)).toContain('Cuba');
	expect(names('X-TRR', 1977)).toHaveLength(10);
	expect(Object.keys(map.notes).sort()).toEqual([
		'X-BRC',
		'X-CND',
		'X-CNI',
		'X-CNV',
		'X-EUA',
		'X-GBT',
		'X-GBV',
		'X-GBY',
		'X-IDC',
		'X-IDM',
		'X-INR',
		'X-INU',
		'X-KGK',
		'X-KHM',
		'X-KHT',
		'X-MYC',
		'X-MYT',
		'X-NFC',
		'X-PHK',
		'X-PLE',
		'X-PTT',
		'X-TRR',
		'X-USG',
		'X-USP',
		'X-USR',
		'X-UST',
		'X-XAB',
		'X-XAN',
		'X-XAS',
		'X-XEK',
		'X-XHO',
		'X-XOV',
		'X-XSB',
		'X-YED',
		'XDR',
		'XEU'
	]);
});

it('draws the Kyrgyz sheep over today’s Kyrgyzstan in 1856–57 alone (R-180)', () => {
	for (const year of [1856, 1857]) expect(refs('X-KGK', year)).toEqual(['t:KG']);
	for (const year of [1855, 1858]) expect(refs('X-KGK', year)).toEqual([]);
});

it('draws the SDR over the IMF’s members in the scheme', () => {
	const names = (year: number) => refs('XDR', year).map((ref) => name(ref, year));
	// 105 took part from 1 January 1970, and five more by the end of it.
	expect(names(1970)).toHaveLength(110);
	for (const other of ['Kuwait', 'Portugal', 'Soviet Union', 'Switzerland', 'Cuba', 'China'])
		expect(names(1974), other).not.toContain(other);
	expect(refs('XDR', 1979)).toContain('c:713');
	expect(refs('XDR', 1979)).not.toContain('c:710');
	expect(refs('XDR', 1980)).toContain('c:710');
	expect(refs('XDR', 1980)).not.toContain('c:713');
	expect(names(1979)).not.toContain('Kuwait');
	// 191 members, Liechtenstein the last.
	expect(refs('XDR', 2024).filter((ref) => ref.startsWith('t:') && ref !== 't:EH')).toHaveLength(
		191
	);
	for (const none of ['CU', 'KP', 'MC', 'TW', 'VA'])
		expect(refs('XDR', 2026)).not.toContain(`t:${none}`);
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

it('has the large lakes, but not what older years didn’t have', () => {
	const today = read<Topology>('map/today.json');
	const lakes = (today.objects.lakes as GeometryCollection<{ id: string }>).geometries.map(
		(g) => (g.properties as { id: string }).id
	);
	for (const name of ['Superior', 'Michigan', 'Huron', 'Erie', 'Ontario', 'Victoria', 'Baikal'])
		expect(
			lakes.some((l) => l.includes(name)),
			name
		).toBe(true);
	expect(lakes.join()).not.toMatch(/Aral|Volta|Kariba|Nasser/);
});

it('names each disputed area, with its source’s note written out', () => {
	const today = read<Topology>('map/today.json');
	const areas = (
		today.objects.disputed as GeometryCollection<{ id: string; name: string; note?: string }>
	).geometries.map((g) => g.properties as { id: string; name: string; note?: string });
	const by = new Map(areas.map((a) => [a.id, a]));
	// One is there again for each time it was disputed: the Essequibo and Isla Aves.
	expect(areas.length - by.size).toBe(2);
	expect(by.get('B12')).toMatchObject({
		name: 'Falkland Islands',
		note: 'administered by the United Kingdom; claimed by Argentina'
	});
	// Not the short name of the state declared there (docs/sensitivities.md).
	expect(by.get('B20')!.name).toBe('Cyprus (northern part)');
	for (const { name, note } of areas) {
		expect(name).not.toMatch(/\uFEFF|\b(Is?|Ter|[NSW])\./);
		expect(note ?? '').not.toMatch(/admin\.|U\.[KS]|Azer\.|UAE/i);
	}
});

it('has silver and barley where they were the money before coins', () => {
	expect(refs('X-XBL', -2649)).toEqual(['h:Sumerian City-States']);
	expect(refs('X-XBS', -2649)).toEqual([]);
	expect(refs('X-XBS', -2199)).toEqual(['h:Akkadian Empire']);
	expect(refs('X-XBS', -2049)).toEqual(['h:Sumerian City-States']);
	expect(refs('X-XBS', -1749)).toEqual(['h:Babylonia']);
	expect(refs('XAG', -849)).toEqual(
		expect.arrayContaining(['h:Kingdom of Israel', 'h:Kingdom of Judah'])
	);
	expect(refs('XAG', -749)).not.toContain('h:Neo-Assyrian Empire');
	expect(refs('XAG', -699)).toContain('h:Neo-Assyrian Empire');
	expect(refs('XAG', 1950)).toEqual([]);
});

it('has rice and silk where coins were missing', () => {
	for (const y of [225, 450])
		expect(refs('X-CNW', y).filter((r) => refs('X-XSK', y).includes(r))).toEqual([]);
	expect(refs('X-XSK', 225)).toEqual(['h:Cao Wei']);
	expect(refs('X-XSK', 450)).toEqual(['h:Northern Wei', 'h:Rouran Khaganate']);
	expect(refs('X-XSK', 550)).toEqual([]);
	expect(refs('X-CNW', 450).toSorted()).toEqual([
		'h:Liu Song Dynasty',
		'h:Tarim Basin (Western Regions)'
	]);
	expect(refs('X-CNW', 500)).toContain('h:Northern Wei');
	expect(refs('X-XRI', 960)).toEqual(['h:Goryeo']);
	for (const id of ['X-XRI', 'X-XSK']) expect(refs(id, 1100)).toContain('h:Heian Japan');
	expect(refs('X-XRI', 1100)).toContain('h:Goryeo');
	// Beside the coins that lead
	expect(refs('X-CNW', 750)).toContain('h:Tang Dynasty');
	expect(rough('X-XSK', 750)).toBe(true);
	// Balhae's money was rice, cloth and furs, and it had few coins
	for (const id of ['X-XRI', 'X-XSK'])
		expect(areasAt(map, id, 800)).toContainEqual(['h:Balhae (Bohai)', 705, 925, 1]);
	expect(refs('X-CNW', 800)).not.toContain('h:Balhae (Bohai)');
});

it('has herds where the peoples of the steppe paid in them', () => {
	expect(refs('X-XOV', -100)).toEqual(['h:Xiongnu']);
	// On the Xiongnu's land until the borders give it to the Xianbei, who took it after 91
	expect(refs('X-XOV', 105).toSorted()).toEqual(['h:Xianbei', 'h:Xiongnu']);
	expect(refs('X-XOV', 106)).toEqual(['h:Xianbei']);
	expect(stateNoteAt(map, 'h:Xiongnu', 105)).toBeUndefined();
	for (const year of [106, 153]) expect(stateNoteAt(map, 'h:Xiongnu', year)).toBeDefined();
	// The Wusun's horses are known only as gifts to the Han court
	expect(refs('X-XHO', -50)).toEqual([]);
	expect(stateNoteAt(map, 'h:Wusun', -50)).toBeDefined();
	expect(refs('X-XHO', 570)).toEqual(['h:Göktürk Khaganate']);
	expect(refs('X-XHO', 600)).toEqual(['h:Eastern Göktürks']);
	expect(rough('X-XOV', -100)).toBe(true);
	expect(stateNoteAt(map, 'h:Xiongnu', -100)).toBeUndefined();
});

it('has herds on the steppe after antiquity, up to the bodo', () => {
	expect(refs('X-XOV', 850)).toEqual(['h:Yenisei Kyrgyz']);
	expect(refs('X-XHO', 922)).toEqual(['h:Oghuz Turks']);
	// The Kipchaks' and the Oirats' are known only as payments to outsiders
	for (const year of [1103, 1449]) expect(refs('X-XHO', year)).toEqual([]);
	expect(refs('X-XOV', 1558).toSorted()).toEqual(['h:Nogai Horde', 'h:Northern Yuan', 'h:Tümed']);
	expect(refs('X-XOV', 1571)).toEqual(['h:Nogai Horde']);
	expect(refs('X-XBD', 1571).toSorted()).toEqual(['h:Northern Yuan', 'h:Tümed']);
	expect(rough('X-XHO', 922)).toBe(true);
	for (const year of [1102, 1103, 1235])
		expect(stateNoteAt(map, 'h:Kimek-Kipchak confederation', year)).toBeDefined();
	expect(stateNoteAt(map, 'h:Four Oirats', 1449)).toBeDefined();
	expect(stateNoteAt(map, 'h:Nogai Horde', 1558)).toBeUndefined();
	expect(stateNoteAt(map, 'h:Nogai Horde', 1700)).toBeDefined();
});

it('has the eastern Chagatai khan’s own tanga, after Shah Rukh’s, in his reign alone', () => {
	for (const year of [1428, 1463]) expect(refs('X-XTT', year)).not.toContain('h:Chagatai Khanate');
	for (const year of [1429, 1462]) expect(refs('X-XTT', year)).toContain('h:Chagatai Khanate');
});

it('has gold, silver and silk in Tibet, then gold again, with none known between', () => {
	for (const year of [700, 800, 848]) expect(refs('XAU', year)).toContain('h:Tibetan Empire');
	expect(refs('XAG', 786)).not.toContain('h:Tibetan Empire');
	for (const year of [787, 848]) expect(refs('XAG', year)).toContain('h:Tibetan Empire');
	expect(refs('X-XSK', 800)).toContain('h:Tibetan Empire');
	for (const id of ['X-XBL', 'X-XHO']) expect(refs(id, 970)).not.toContain('h:Tibetans');
	expect(refs('XAU', 1000)).toContain('h:Tibetans');
	expect(stateNoteAt(map, 'h:Tibetans', 950)).toBeDefined();
});

it('has the coins of states that struck their own', () => {
	expect(refs('X-CNO', -336)).toEqual([]);
	expect(refs('X-CNO', -335)).toEqual(['h:Qin']);
	expect(rough('X-CNO', -335)).toBe(true);
	expect(refs('X-CNO', -118)).toEqual(['h:Han Dynasty']);
	expect(refs('X-CNW', -117)).toContain('h:Han Dynasty');
	expect(refs('XAU', -322)).not.toContain('h:Chu');
	expect(refs('XAU', -321)).toContain('h:Chu');
	expect(refs('X-AFB', -200)).toEqual(['h:Greco-Bactrian Kingdom']);
	expect(refs('X-XWS', 124)).not.toContain('h:Satavahana Dynasty');
	expect(refs('X-XWS', 125)).toContain('h:Satavahana Dynasty');
	expect(refs('X-CNW', 720)).toContain('h:Türgesh');
	expect(refs('X-XKH', 1000)).toContain('h:Chola Empire');
	expect(refs('X-PKJ', 1150)).toEqual(['h:Ghaznavid Empire']);
	expect(refs('X-INU', 1200)).toEqual(['h:Hoysala Kingdom', 'h:Yadava Dynasty']);
	expect(refs('X-INU', 1204)).not.toContain('h:Kakatiya Dynasty');
	for (const year of [1205, 1321]) expect(refs('X-INU', year)).toContain('h:Kakatiya Dynasty');
	expect(refs('X-INU', 1322)).not.toContain('h:Kakatiya Dynasty');
	expect(refs('X-UAC', 1445)).toEqual(['r:UA-43']);
	expect(refs('X-UAC', 1600)).toEqual(['h:Crimean Khanate']);
	expect(refs('X-UAC', 1780)).toEqual(['h:Crimean Khanate']); // independent from 1774 (R-207)
	expect(refs('X-CNV', -300)).toEqual(['h:Eastern Zhou', 'h:Han', 'h:Wei', 'h:Zhao']);
	expect(refs('X-CND', -300).sort()).toEqual(['h:Qi', 'h:Yan']);
	expect(stateNoteAt(map, 'h:Satavahana Dynasty', 100)?.text).toContain('lead');
	expect(stateNoteAt(map, 'h:Satavahana Dynasty', 150)).toBeUndefined();
});

it('has gold in Kent and East Anglia before the early penny, and dollars in Newfoundland', () => {
	expect(refs('X-XMS', 590)).toContain('h:Kingdom of East Anglia');
	expect(refs('X-XMS', 590)).not.toContain('h:Kingdom of Kent');
	expect(refs('X-XEE', 630)).toEqual(['h:Kingdom of Kent']);
	expect(refs('X-XEE', 660).toSorted()).toEqual(['h:Kingdom of East Anglia', 'h:Kingdom of Kent']);
	expect(rough('X-XEE', 660)).toBe(true);
	expect(refs('X-XEE', 676)).toEqual([]);
	expect(refs('X-XSD', 1774)).not.toContain('r:CA-NL');
	expect(refs('X-XSD', 1775)).toContain('r:CA-NL');
	expect(refs('X-XSD', 1825)).not.toContain('r:CA-NL');
	// Dried cod, in which debts were paid, before, beside and after them
	expect(refs('X-NFC', 1680)).toEqual([]);
	for (const year of [1681, 1790, 1901]) expect(refs('X-NFC', year)).toEqual(['r:CA-NL']);
	expect(rough('X-NFC', 1790)).toBe(true);
});

it('has Kashmir’s dinnāra to the Mughal conquest, Assyria’s copper, and dinars at Ghazna and Tahert (R-175)', () => {
	// Every year, though no shape of the borders' source holds the valley in 1236–1293
	for (let year = 855; year <= 1586; year++) expect(refs('X-INR', year)).not.toEqual([]);
	for (const year of [854, 1587]) expect(refs('X-INR', year)).toEqual([]);
	expect(refs('X-INR', 1000)).toEqual(['h:Kashmir']);
	expect(refs('X-INR', 1100)).toEqual(['h:Lohara Dynasty']);
	expect(refs('X-INR', 1275)).toEqual(['r:X-KASHMIR']);
	expect(refs('X-INR', 1450)).toEqual(['h:Kashmiri Sultanate']);
	expect(rough('X-INR', 1100)).toBe(true);
	// Bronze came before the copper and has no rate; silver joined it under Sargon
	for (const year of [-834, -787]) expect(refs('X-XAB', year)).toEqual(['h:Neo-Assyrian Empire']);
	for (const year of [-835, -786]) expect(refs('X-XAB', year)).toEqual([]);
	expect(refs('X-XAS', -803)).toEqual([]);
	for (const year of [-802, -724, -608])
		expect(refs('X-XAS', year)).toEqual(['h:Neo-Assyrian Empire']);
	for (const year of [1177, 1209]) expect(refs('X-XAD', year)).toContain('h:Ghurid Dynasty');
	expect(refs('X-XAD', 1176)).not.toContain('h:Ghurid Dynasty');
	for (const year of [894, 908]) expect(refs('X-XAD', year)).toContain('h:Rustamid Dynasty');
	expect(refs('X-XAD', 893)).not.toContain('h:Rustamid Dynasty');
});

it('has dirhams at Kashgar while its khans ruled the east, and Persian silver at al-Hira under its last king', () => {
	expect(refs('X-XEK', 1045)).toEqual([]);
	for (const year of [1046, 1096, 1138])
		expect(refs('X-XEK', year)).toEqual(['h:Eastern Kara-Khanids']);
	expect(rough('X-XEK', 1096)).toBe(true);
	for (const year of [580, 601]) expect(refs('X-XSN', year)).toContain('h:Lakhmid Kingdom');
	for (const year of [579, 629]) expect(refs('X-XSN', year)).not.toContain('h:Lakhmid Kingdom');
});

it('has the sultans’ own coins on the Strait of Malacca, and dollars beside Aceh’s (R-175)', () => {
	for (const [id, state, from, to] of [
		['X-MYC', 'h:Sultanate of Malacca', 1456, 1511],
		['X-IDS', 'h:Samudera Pasai Sultanate', 1416, 1520],
		['X-IDM', 'h:Sultanate of Aceh', 1530, 1820]
	] as const) {
		for (const year of [from, to]) expect(refs(id, year)).toEqual([state]);
		for (const year of [from - 1, to + 1]) expect(refs(id, year)).toEqual([]);
		expect(rough(id, from)).toBe(true);
	}
	expect(refs('X-XSD', 1687)).not.toContain('h:Sultanate of Aceh');
	for (const year of [1688, 1826]) expect(refs('X-XSD', year)).toContain('h:Sultanate of Aceh');
	// Gold dust, in which most payments were made by then
	for (const year of [1783, 1811]) expect(refs('XAU', year)).toContain('h:Sultanate of Aceh');
	for (const year of [1782, 1812]) expect(refs('XAU', year)).not.toContain('h:Sultanate of Aceh');
});

it('has gold at Makassar and Chinese cloth at Sulu, for the years they are described', () => {
	expect(refs('X-IDC', 1614)).toEqual([]);
	for (const year of [1615, 1669]) expect(refs('X-IDC', year)).toEqual(['h:Sultanate of Gowa']);
	expect(refs('X-PHK', 1760)).toEqual([]);
	expect(refs('X-PHK', 1761)).toEqual(['h:Sultanate of Sulu']);
	expect(refs('X-PHK', 1776).toSorted()).toEqual([
		'h:Sultanate of Maguindanao',
		'h:Sultanate of Sulu'
	]);
	expect(refs('X-PHK', 1777)).toEqual([]);
	expect(rough('X-PHK', 1776)).toBe(true);
	expect(refs('X-XSD', 1775)).toContain('h:Sultanate of Maguindanao');
});

it('has gold and cowries in Orissa, cowries in Lavo and early Siam, and ganza in Pegu (R-175)', () => {
	for (const year of [1113, 1407])
		expect(refs('XAU', year)).not.toContain('h:Eastern Ganga Kingdom');
	for (const year of [1114, 1406]) expect(refs('XAU', year)).toContain('h:Eastern Ganga Kingdom');
	expect(refs('X-INW', 1139)).not.toContain('h:Eastern Ganga Kingdom');
	for (const year of [1140, 1439]) expect(refs('X-INW', year)).toContain('h:Eastern Ganga Kingdom');
	expect(refs('X-THC', 1329)).not.toContain('h:Lavo Kingdom');
	for (const year of [1330, 1394]) expect(refs('X-THC', year)).toContain('h:Lavo Kingdom');
	expect(refs('X-THC', 1352)).toContain('h:Ayutthaya Kingdom');
	expect(refs('X-XGZ', 1512)).toEqual(['h:Hanthawaddy Kingdom']);
	expect(refs('X-XGZ', 1538)).not.toContain('h:Toungoo Dynasty');
	for (const year of [1539, 1727]) expect(refs('X-XGZ', year)).toContain('h:Toungoo Dynasty');
});

it('has dollars in Aceh to 1885, and Chinese cash in Sulu in 1878–1879 (R-175)', () => {
	expect(refs('X-XSD', 1826)).toContain('h:Sultanate of Aceh');
	expect(refs('MXP', 1826)).not.toContain('h:Sultanate of Aceh');
	for (const year of [1827, 1885]) expect(refs('MXP', year)).toContain('h:Sultanate of Aceh');
	expect(refs('X-CNW', 1877)).not.toContain('h:Sultanate of Sulu');
	for (const year of [1878, 1879]) expect(refs('X-CNW', year)).toContain('h:Sultanate of Sulu');
});

it('has silver by weight in Laos from its first king, and in Lan Na beside cowries (R-175)', () => {
	for (const year of [1363, 1500, 1501, 1708]) expect(refs('XAG', year)).toContain('h:Lan Xang');
	for (const year of [1709, 1827]) expect(refs('XAG', year)).toContain('h:Kingdom of Vientiane');
	for (const year of [1709, 1885])
		expect(refs('XAG', year)).toContain('h:Kingdom of Luang Phrabang');
	expect(refs('XAG', 1374)).not.toContain('h:Lan Na Kingdom');
	for (const year of [1375, 1563]) {
		expect(refs('XAG', year)).toContain('h:Lan Na Kingdom');
		expect(refs('X-THC', year)).toContain('h:Lan Na Kingdom');
	}
	for (const year of [1395, 1446]) expect(refs('XAG', year)).not.toContain('h:Shan States');
	for (const year of [1396, 1445]) expect(refs('XAG', year)).toContain('h:Shan States');
	expect(refs('X-THS', 1865)).not.toContain('h:Kingdom of Champasak');
	for (const year of [1866, 1885]) {
		expect(refs('X-THS', year)).toEqual(
			expect.arrayContaining(['h:Kingdom of Champasak', 'h:Rattanakosin Kingdom'])
		);
	}
});

it('has Cambodia’s own silver from 1595, after silver by weight (R-175)', () => {
	expect(refs('XAG', 1594)).toContain('h:Cambodia');
	expect(refs('XAG', 1595)).not.toContain('h:Cambodia');
	for (const year of [1595, 1846]) expect(refs('X-KHM', year)).toEqual(['h:Cambodia']);
	for (const year of [1594, 1847]) expect(refs('X-KHM', year)).toEqual([]);
	for (const year of [1847, 1865]) expect(refs('X-KHT', year)).toEqual(['h:Cambodia']);
	for (const year of [1866, 1869]) expect(refs('X-KHT', year)).toEqual(['t:KH']);
	expect(rough('X-KHM', 1636)).toBe(true);
	// Vietnam’s zinc cash there, and still at home
	expect(refs('X-VNQ', 1846)).not.toContain('h:Cambodia');
	for (const year of [1847, 1865]) {
		expect(refs('X-VNQ', year)).toContain('h:Cambodia');
		expect(refs('X-VNQ', year)).toContain('h:Nguyễn Dynasty');
	}
	expect(refs('X-XSD', 1824)).not.toContain('h:Cambodia');
	expect(refs('X-XSD', 1825)).toContain('h:Cambodia');
});

it('says what Qocho used after silk, which has no value here', () => {
	expect(refs('X-XSK', 1000)).toContain('h:Qocho Kingdom');
	for (const year of [1001, 1138]) expect(refs('X-CNI', year)).toEqual(['h:Qocho Kingdom']);
});

it('has early pennies about the North Sea until the broad ones, and metal for the Cholas and Funan', () => {
	const pennies = ['Kent', 'Sussex', 'Mercia', 'Wessex', 'East Anglia', 'Northumbria'];
	// At 730, as the borders give Kent and Sussex to their neighbours for some years about 700
	expect(refs('X-XSC', 730).toSorted()).toEqual(
		[
			...pennies.map((k) => `h:Kingdom of ${k}`),
			'h:Magna Frisia',
			'h:Scandinavian minor kingdoms'
		].toSorted()
	);
	expect(rough('X-XSC', 730)).toBe(true);
	expect(refs('X-XSC', 780).toSorted()).toEqual([
		'h:Kingdom of Northumbria',
		'h:Scandinavian minor kingdoms'
	]);
	expect(refs('X-XEP', 780)).toContain('h:Kingdom of East Anglia');
	for (const year of [791, 840, 878])
		expect(refs('X-GBY', year)).toEqual(['h:Kingdom of Northumbria']);
	for (const year of [907, 984, 1018, 1118]) expect(refs('XAU', year)).toContain('h:Chola Empire');
	for (const year of [906, 1000, 1119]) expect(refs('XAU', year)).not.toContain('h:Chola Empire');
	for (const metal of ['XAU', 'XAG']) {
		expect(refs(metal, 300)).toContain('h:Funan');
		expect(refs(metal, 264)).not.toContain('h:Funan');
	}
	expect(stateNoteAt(map, 'h:Makuria', 975)?.text).toContain('cattle');
	expect(stateNoteAt(map, 'h:Makuria', 1101)).toBeUndefined();
	expect(stateNoteAt(map, 'h:Scythia', -499)?.text).toContain('arrowheads');
	expect(stateNoteAt(map, 'h:Tuyuhun', 500)?.text).toContain('merchants');
});

it('has money in Korea, the Pyu cities, Himyar and Bornu, and silver and gold further out', () => {
	expect(refs('X-KRC', 600)).toEqual(expect.arrayContaining(['h:Goguryeo (Gaogouli)', 'h:Baekje']));
	expect(refs('X-KRC', 600)).not.toContain('t:KR');
	expect(refs('X-KRC', 1300)).toEqual(expect.arrayContaining(['t:KP', 't:KR']));
	expect(rough('X-KRC', 1300)).toBe(true);
	expect(refs('X-MMP', 600)).toEqual(expect.arrayContaining(['h:Pyu City-States', 'h:Funan']));
	expect(refs('X-MMP', 700)).toEqual(['h:Pyu City-States']);
	expect(refs('X-YEH', 110)).toEqual(['h:Himyarite Kingdom']);
	expect(refs('X-NGK', 1350)).toEqual(['h:Empire of Kanem']);
	expect(refs('X-NGK', 1650)).toEqual(['h:Bornu Empire']);
	for (const year of [1324, 1340]) expect(refs('X-MLC', year)).toEqual(['h:Mali Empire']);
	expect(refs('X-MLC', 1323)).toEqual([]);
	// Paid to the Avars, and not known as money among them (Bollók)
	expect(refs('X-XRS', 600)).not.toContain('h:Avar Khaganate');
	expect(refs('X-YES', -200)).toEqual(expect.arrayContaining(['h:Sabaeans', 'h:Qataban']));
	expect(refs('X-YES', -100)).toEqual(['h:Qataban']);
	expect(refs('X-TDT', 1873)).toEqual(['h:Wadai Empire']);
	expect(refs('X-XAL', -320)).toEqual(['h:Macedonian Empire']);
	expect(refs('X-JPK', 750)).toEqual(['h:Nara Japan']);
	expect(refs('X-JPK', 900)).toEqual(['h:Heian Japan']);
	expect(rough('X-YER', 1300)).toBe(false);
	expect(rough('X-YER', 1450)).toBe(true);
	expect(refs('X-CNS', -1020)).toEqual(['t:CN']);
	expect(rough('X-CNS', -1020)).toBe(true);
	expect(refs('X-CNS', -950)).toEqual(['h:Zhou Dynasty']);
	expect(refs('X-CNS', -850)).toEqual([]);
	expect(refs('X-THC', 1420)).toEqual(
		expect.arrayContaining(['h:Sukhothai Kingdom', 'h:Lan Na Kingdom', 'h:Ayutthaya Kingdom'])
	);
	expect(refs('X-MMA', 1650)).toEqual(['h:Kingdom of Mrauk U']);
	// Taxes in gold to the king of Ghana (al-Bakri); cash in Sunda and Java (Pires), and in Palembang (Ma Huan)
	expect(refs('XAU', 1060)).toContain('h:Ghana Empire');
	expect(refs('X-CNW', 1535)).toEqual(
		expect.arrayContaining([
			'h:Sunda Kingdom',
			'h:Demak Sultanate',
			'h:Sultanate of Banten',
			'h:Sultanate of Palembang'
		])
	);
	expect(refs('XAG', 1500)).toContain('h:Chámpa');
	expect(refs('X-XAD', 950)).toContain('h:Sind-Habbari Dynasty');
	expect(refs('X-MYT', 1420)).toEqual(['h:Sultanate of Malacca']);
	expect(refs('X-MYT', 1456)).toEqual([]);
	expect(refs('X-CNW', 950)).toContain('h:Liao Dynasty');
	expect(refs('XAG', -1700)).toContain('h:Elam');
	expect(refs('XAG', -600)).toContain('h:Median Kingdom');
	expect(refs('XAG', 1400)).toContain('h:Chámpa');
	// Zhou Qufei, 1178, has shells there only as ornament (Pelliot)
	expect(refs('X-CNB', 1100)).toEqual([]);
});

it('has coins in the Deccan, among the Indo-Greeks and in Sri Lanka', () => {
	expect(refs('X-XIG', -100)).toEqual(['h:Indo-Greeks']);
	expect(refs('X-INZ', 560)).toEqual(['r:IN-MH']);
	expect(refs('X-INZ', 700)).toEqual(['h:Chalukya Dynasty']);
	expect(rough('X-INZ', 700)).toBe(true);
	expect(refs('X-INC', 850)).toEqual(['h:Rashtrakuta Dynasty']);
	expect(refs('X-XRN', 400)).toEqual(['h:Eastern Roman Empire', 'h:Western Roman Empire']);
	expect(refs('X-XRN', 424)).not.toContain('h:Anurādhapura');
	expect(refs('X-XRN', 500)).toContain('h:Anurādhapura');
	expect(refs('X-XRN', 638)).not.toContain('h:Anurādhapura');
});

it('has sable in Sibir, with Russian kopeks beside it from 1555', () => {
	expect(refs('X-XSB', 1450)).toEqual(['h:Khanate of Sibir']);
	expect(refs('X-XSB', 1587)).toEqual(['h:Khanate of Sibir']);
	expect(refs('X-RUM', 1554)).not.toContain('h:Khanate of Sibir');
	expect(refs('X-RUM', 1555)).toContain('h:Khanate of Sibir');
	expect(rough('X-XSB', 1450)).toBe(true);
	expect(stateNoteAt(map, 'h:Khanate of Sibir', 1450)).toBeUndefined();
});

it('gives no island to a neighbour whose outline is not on it', () => {
	const file = read<Topology>('map/1886.json');
	const states = (
		file.objects.states as GeometryCollection<{ id: string; from: number; to: number }>
	).geometries.map((g) => ({ ...g.properties!, shape: feature(file, g) }));
	const holding = (at: [number, number]) =>
		states
			.filter((s) => s.from! <= 1929 && s.to! >= 1929 && geoContains(s.shape, at))
			.map((s) => s.id);
	// Dominica, north, middle and south; Jersey.
	for (const at of [
		[-61.42, 15.58],
		[-61.35, 15.42],
		[-61.35, 15.26],
		[-2.13, 49.21]
	])
		expect(holding(at as [number, number]), String(at)).toEqual([]);
	expect(holding([-61.6, 16.1])).toEqual(['65']); // Guadeloupe
	expect(holding([-61, 14.65])).toEqual(['66']); // Martinique
	expect(holding([103.82, 1.36])).toEqual(['827']); // Singapore, in the Straits Settlements
});

describe('goods that were money in a part of a country (R-136)', () => {
	it('are drawn there, and not over the whole of today’s country', () => {
		// Massachusetts's corn covered all the United States, with Alaska and Hawaii.
		expect(refs('X-MAI', 1650)).toEqual(['r:US-MA']);
		for (const [id, areas] of Object.entries(map.areas)) {
			if (id === 'XDR' || id === 'UAH') continue; // members; Crimea named apart
			for (const [whole, from, to] of areas)
				for (const [part, since, until] of areas)
					if (
						whole.startsWith('t:') &&
						part.startsWith(`r:${whole.slice(2)}-`) &&
						since <= (to ?? Infinity) &&
						from <= (until ?? Infinity)
					)
						expect.fail(`${id} is drawn on ${part} and on all of ${whole}`);
		}
	});
	it('are cut to the river, the channel or the valley where they were used', () => {
		expect(refs('X-USY', 1851)).toEqual(['r:X-KLAMATH']);
		expect(refs('X-USB', 1890)).toEqual(['r:X-CLAM-BEADS']);
		expect(refs('X-USM', 1823)).toEqual(['r:X-CHUMASH']);
		expect(refs('X-ECQ', 1595)).toEqual(['r:EC-N']);
		expect(refs('X-COQ', 1570)).toEqual(['r:CO-NAR']);
		expect(refs('X-BRC', 1997)).toEqual(['r:BR-SP']);
		expect(refs('X-USG', 1967).sort()).toEqual(['r:US-CA', 'r:US-MI']);
		expect(refs('X-UST', 1908).sort()).toEqual([
			'r:US-AL',
			'r:US-KY',
			'r:US-TN',
			'r:US-VA',
			'r:US-WV'
		]);
	});
});

describe('the thirteen colonies', () => {
	it('have the money of each all over it, in the borders of the time', () => {
		expect(refs('X-VAC', 1770)).toEqual(['h:Virginia']);
		expect(areasAt(map, 'X-NYC', 1680)[0]![3]).toBeUndefined();
		for (const id of ['X-CTC', 'X-GAC', 'X-MAC', 'X-NYC', 'X-PAC', 'X-VAC'])
			for (const area of areasAt(map, id, 1770)) expect(area[3], id).toBeUndefined();
		// Before the first counties, the nearest year's stand in.
		expect(areasAt(map, 'X-VAT', 1620)[0]![3]).toBe(1);
	});
	it('have wampum in the northern ones only', () => {
		expect(refs('X-USW', 1650)).toContain('h:New Netherland');
		expect(refs('X-USW', 1650)).not.toContain('t:US');
	});
});

it('keeps the money of a town or a province to its own part of today’s country', () => {
	for (const [id, year, ref] of [
		['X-ITU', 1830, 'r:IT-LU'],
		['X-DEH', 1700, 'r:DE-HH'],
		['X-ESY', 1500, 'r:X-BALEARICS'],
		['X-INP', 1750, 'r:IN-GA'],
		['X-PTI', 1800, 'r:X-AZORES']
	] as const) {
		expect(refs(id, year), id).toEqual([ref]);
		expect(rough(id, year), id).toBe(true);
	}
	expect(refs('X-IEB', 1200).sort()).toEqual(['r:X-NIR', 't:IE']);
	expect(refs('CAD', 1860).sort()).toEqual(['r:X-ONTARIO-S', 'r:X-QUEBEC-S']);
	expect(refs('MXP', 1870).sort()).toEqual(
		['h:Merina Kingdom', 'h:Mexico', 'h:Sultanate of Aceh', 't:GM', 't:SL'].sort()
	);
});

it('has money with no known worth where it was used (R-175)', () => {
	expect(refs('X-CNV', -549)).toEqual(['h:Zheng']);
	for (const year of [-499, -404]) expect(refs('X-CNV', year)).toContain('h:Jin');
	for (const state of ['h:Zhao', 'h:Wei', 'h:Han']) expect(refs('X-CNV', -403)).toContain(state);
	expect(refs('X-CNV', -224)).toEqual(['h:Wei']);
	expect(refs('X-CND', -399)).toEqual(['h:Yan']);
	for (const year of [-385, -220]) expect(refs('X-CND', year)).toContain('h:Qi');
	expect(stateNoteAt(map, 'h:Qi', -386)?.text).toContain('knives');
	expect(stateNoteAt(map, 'h:Qi', -385)).toBeUndefined();
	for (const year of [-1349, -1049]) expect(refs('X-XAN', year)).toEqual(['h:Assyria']);
	for (const year of [-299, 305]) expect(refs('X-YED', year)).toEqual(['h:Hadhramaut']);
	expect(rough('X-CNV', -300)).toBe(true);
});
