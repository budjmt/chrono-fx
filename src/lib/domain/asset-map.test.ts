import { describe, expect, it } from 'vitest';
import file from '../../../static/data/packs/asset-map.json' with { type: 'json' };
import {
	bandsIn,
	disputedRules,
	firstMapYear,
	midYear,
	ruleAt,
	seizedBy,
	spanText,
	STATUS_INFO,
	statusesIn,
	symbolsFor,
	type AssetMapData,
	type AssetStatus
} from './asset-map.js';

const data = file as unknown as AssetMapData;
const at = (asset: string, place: string, year: number) =>
	ruleAt(data, asset, place, midYear(year))?.status;
const among = (asset: string, year: number, status: AssetStatus) =>
	(statusesIn(data, asset, year).get(status) ?? []).map((p) => p.place).sort();

describe('where an asset was allowed (R-176)', () => {
	it('keeps a ban on holding apart from one on use or trade', () => {
		expect(among('BTC', 2026, 'hold')).toEqual(['DZ', 'NP']);
		expect(among('BTC', 2026, 'use')).toEqual(['BD', 'CD', 'CN', 'EG', 'KW', 'MA', 'SD']);
		// Nepal's reached holding in April 2024.
		expect([at('BTC', 'NP', 2023), at('BTC', 'NP', 2024)]).toEqual(['use', 'hold']);
	});

	it('fills in nothing: no source is “not known”, never legal', () => {
		expect(at('BTC', 'GL', 2026)).toBeUndefined();
		expect(at('BTC', 'BR', 2017)).toBeUndefined();
		expect(at('BTC', 'DZ', 2015)).toBeUndefined();
		expect(at('BTC', 'IN', 2026)).toBe('nofound');
		expect(STATUS_INFO.nofound.means).toBe('not the same as legal');
	});

	it('takes what was found for one day for that day alone', () => {
		const found = data.rules.find((r) => r.place === 'SV' && r.status === 'nofound')!;
		expect(found.to).toBe(found.from);
		expect(at('BTC', 'SV', 2019)).toBeUndefined();
	});

	it('dates the changes in the large countries read last', () => {
		const course = (place: string, ...years: number[]) => years.map((y) => at('BTC', place, y));
		expect(course('CA', 2019, 2021)).toEqual(['nofound', 'legal']);
		expect(course('AU', 2021, 2022)).toEqual(['nofound', 'legal']);
		expect(course('BR', 2021, 2023)).toEqual(['nofound', 'legal']);
		expect(course('KR', 2020, 2021)).toEqual(['restricted', 'legal']);
		// Uzbekistan let residents only sell for a time.
		expect(course('UZ', 2019, 2021, 2022)).toEqual(['legal', 'restricted', 'legal']);
		// Banks and payments alone, which isn't a ban.
		for (const place of ['IR', 'MX', 'CO', 'UA']) expect(at('BTC', place, 2026)).toBe('restricted');
		expect(course('SD', 2022, 2023)).toEqual([undefined, 'use']);
		const ethiopia = [...statusesIn(data, 'BTC', 2026).values()].flat();
		expect(ethiopia.find((p) => p.place === 'ET')?.later?.status).toBe('use');
	});

	it('has no blank years between the rules of a large country', () => {
		const first: Record<string, number> = { AR: 2014, BR: 2018, CL: 2018, UA: 2015, US: 2014 };
		Object.assign(first, { GB: 2018, TR: 2014, IN: 2018, KZ: 2018, MY: 2014 });
		for (const [place, from] of Object.entries(first))
			for (let year = from; year <= 2026; year++)
				expect([place, year, at('BTC', place, year) ?? 'blank']).not.toContain('blank');
		// Brokers, and then banks, were barred, which isn't a ban on everyone.
		expect([at('BTC', 'TR', 2017), at('BTC', 'TR', 2018)]).toEqual(['nofound', 'restricted']);
		expect([at('BTC', 'KZ', 2019), at('BTC', 'KZ', 2021)]).toEqual(['restricted', 'use']);
	});

	it('keeps rules on Bitcoin alone to Bitcoin', () => {
		expect([at('BTC', 'SV', 2026), at('ETH', 'SV', 2026)]).toEqual(['tender', undefined]);
		expect([at('BTC', 'CN', 2015), at('LTC', 'CN', 2015)]).toEqual(['restricted', undefined]);
		// Germany's named the group only from 2020.
		expect([at('BTC', 'DE', 2016), at('ETH', 'DE', 2016), at('ETH', 'DE', 2021)]).toEqual([
			'legal',
			undefined,
			'legal'
		]);
	});

	it('takes a rule about the asset itself first, and a union’s where a member has none', () => {
		expect([at('USDC', 'FR', 2026), at('USDT', 'FR', 2026)]).toEqual(['legal', 'restricted']);
		expect([at('USDC', 'CA', 2026), at('USDT', 'CA', 2026), at('BTC', 'CA', 2026)]).toEqual([
			'legal',
			'restricted',
			'legal'
		]);
		expect(ruleAt(data, 'BTC', 'FR', midYear(2026))!.place).toBe('EU');
	});

	it('shows the administrator’s rule in a place in dispute, and from when it was that', () => {
		const place = (name: string) => data.disputed.find((d) => d.name === name)!;
		const shown = (name: string, year: number) =>
			disputedRules(data, 'BTC', place(name), midYear(year))[0]?.rule;
		expect(shown('Crimea', 2022)).toBe(ruleAt(data, 'BTC', 'RU', midYear(2022)));
		expect(shown('Golan Heights', 2026)?.place).toBe('IL');
		expect(shown('Western Sahara, west of the sand wall', 2026)?.status).toBe('use');
		// Those that administer themselves, and Donetsk before Russia's rule.
		for (const name of ['Abkhazia', 'South Ossetia', 'Cyprus (northern part)'])
			expect(shown(name, 2026), name).toBeUndefined();
		const donetsk = 'Donetsk region (part held since 2014)';
		expect([shown(donetsk, 2022), shown(donetsk, 2023)?.place]).toEqual([undefined, 'RU']);
	});

	it('shows both rules where two hold a part each, and the country’s own before that', () => {
		const kherson = data.disputed.find((d) => d.name === 'Kherson region')!;
		const held = (year: number) =>
			disputedRules(data, 'BTC', kherson, midYear(year)).map((h) => [h.by, h.rule?.status]);
		expect(held(2015)).toEqual([['UA', 'restricted']]);
		expect(held(2023)).toEqual([
			['RU', 'restricted'],
			['UA', 'restricted']
		]);
		// Bands only where the two differ: Russia allowed trading from September 2026.
		expect(bandsIn(data, 'BTC', midYear(2023))).toEqual([]);
		expect(bandsIn(data, 'BTC', '2026-12-31')).toEqual([['legal', 'restricted']]);
	});

	it('says what changed later in the year shown', () => {
		const places = [...statusesIn(data, 'BTC', 2026).values()].flat();
		const russia = places.find((p) => p.place === 'RU')!;
		expect([russia.rule?.status, russia.later?.status, russia.later?.from]).toEqual([
			'restricted',
			'legal',
			'2026-09-01'
		]);
		// Nothing was known of Transnistria until that October.
		const later = places.find((p) => p.place === 'X-PMR')!;
		expect([later.rule, later.later?.status]).toEqual([undefined, 'restricted']);
	});
});

describe('what authorities took', () => {
	it('counts coins in symbols of one worth, never in sizes', () => {
		expect(symbolsFor('BTC', 194_775)).toEqual([...Array<number>(19).fill(4), 2]);
		expect(symbolsFor('BTC', 27.66)).toEqual([1]);
		expect(symbolsFor('BTC', 5_000)).toEqual([2]);
	});

	it('has no return to Bitfinex of the coins seized in 2022, which a court refused', () => {
		const { seizures } = seizedBy(data, 'BTC', 2026);
		const returned = [...seizures.values()].flat().filter((s) => s.kind === 'returned');
		expect(returned.map((s) => s.amount).sort((a, b) => a - b)).toEqual([4.8, 27.66270285]);
	});

	it('shows only what had happened by the end of the year', () => {
		expect([...seizedBy(data, 'BTC', 2014).seizures.keys()]).toEqual(['US']);
		expect(seizedBy(data, 'BTC', 2014).named.has('TH')).toBe(false);
	});
});

it('dates in words', () => {
	expect(spanText('2014-06-27', '2014-12-04')).toBe('27 June 2014 to 4 December 2014');
	expect(spanText('2017-04-01', '2017-04-30')).toBe('April 2017');
	expect(spanText('2015-03-05')).toBe('5 March 2015');
});

it('begins with the first year an asset had prices by 1 July', () => {
	expect(['2010-07-18', '2014-01-23'].map(firstMapYear)).toEqual([2011, 2014]);
});
