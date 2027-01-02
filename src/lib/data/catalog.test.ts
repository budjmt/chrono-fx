import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '#lib/domain/types.js';
import { CurrencyIndex, eraAt, firstYear, isValidIn, normalize } from './catalog.js';
import { multipleValue } from '#lib/format/multiples.js';
import { formatSubunits, readSubunits, subunitsOf } from '#lib/format/subunits.js';
import { moneyOf, shortSymbol, subdivisionNotes } from '#lib/format/currency.js';
import { formatMoney } from '#lib/format/number.js';

const catalog = JSON.parse(
	readFileSync(new URL('../../../static/data/core/catalog.json', import.meta.url), 'utf8')
) as Catalog;
const index = new CurrencyIndex(catalog.currencies);
const top = (q: string, filter?: Parameters<CurrencyIndex['search']>[1]) =>
	index.search(q, filter)[0]?.id;

describe('normalize', () => {
	it('lowercases and strips diacritics', () => {
		expect(normalize('  Bolívar ')).toBe('bolivar');
	});
	it('ignores apostrophes, so typed and typographic ones match', () => {
		expect(normalize('Côte d’Ivoire')).toBe('cote divoire');
		expect(normalize("Cote d'Ivoire")).toBe('cote divoire');
	});
	it('folds letters NFKD leaves alone, and decomposes symbols', () => {
		expect(normalize('złoty')).toBe('zloty');
		expect(normalize('Øre')).toBe('ore');
		expect(normalize('₨')).toBe('rs');
	});
});

describe('CurrencyIndex.search (S1)', () => {
	it.each([
		['DEM', 'DEM'],
		['dem', 'DEM'],
		['Germany', 'EUR'],
		['₰', 'DEM'],
		['yen', 'JPY'],
		['€', 'EUR'],
		['sterling', 'GBP'],
		['bolivar', 'VES']
	])('%s → %s', (q, id) => {
		expect(top(q)).toBe(id);
	});

	it.each([
		['AUP', 'X-AUP'], // pre-ISO currencies by the code the list shows
		['NZP', 'X-NZP'],
		['DER', 'X-DER'],
		['Reichsmark', 'X-DER'],
		['x-aup', 'X-AUP'],
		['złoty', 'PLN'],
		['円', 'JPY'],
		['российский рубль', 'RUB']
	])('%s → %s', (q, id) => {
		expect(top(q)).toBe(id);
	});

	it.each([
		['Ceylon', 'LKR'],
		['Turkey', 'TRY'],
		['Persia', 'IRR'],
		['Swaziland', 'SZL'],
		['Burma', 'MMK'],
		['Belgian Congo', 'CDF'], // R-058
		['Portuguese Timor', 'TPE'],
		["Cote d'Ivoire", 'XOF'],
		['₨', 'PKR'],
		// Signs the app no longer shows: documents write đ, δρχ. and ptas.
		['₫', 'VND'],
		['₯', 'GRD'],
		['₧', 'ESP'],
		['рубль', 'RUB'] // CLDR names in the issuer's languages (Belarus's rouble matches too)
	])('finds %s among the results (%s)', (q, id) => {
		expect(index.search(q).map((c) => c.id)).toContain(id);
	});

	// One search of the whole catalogue for each symbol, so over the usual 5 s on a busy machine.
	it('finds every currency by each of its symbols, with or without full stops and spaces', () => {
		const found = new Map<string, Set<string>>();
		const finds = (q: string, id: string) => {
			if (!found.has(q)) found.set(q, new Set(index.search(q).map((c) => c.id)));
			return found.get(q)!.has(id);
		};
		const missed = catalog.currencies
			// An asset's symbol only as written: Litecoin's Ł is not an l.
			.filter((c) => !c.asset)
			.flatMap((c) =>
				[
					c.symbol,
					c.sign?.char,
					...(c.symbolsBefore ?? []).map((s) => s.symbol),
					c.notation?.plural,
					...(c.preDecimal ?? []).flatMap((p) => p.prefixes ?? [])
				]
					.filter((s) => s !== undefined)
					.flatMap((s) => [s, s.replace(/[.\s]/g, '').toLowerCase()])
					.filter((q) => !finds(q, c.familyOf ?? c.id))
					.map((q) => `${c.id}: ${q}`)
			);
		expect(missed).toEqual([]);
	}, 20_000);

	it.each([
		['Mk', 'X-DEL'], // Mk.
		['ptas', 'ESP'], // ptas.
		['pta', 'ESP'],
		['TL', 'TRY'], // before ₺
		['⃁', 'SAR'],
		['رس', 'SAR'], // ر.س.
		['mrk b', 'X-DEH'],
		['грн', 'X-RUK'], // грⷡн, its в raised
		['гр\u2de1н', 'X-RUG'],
		['грн', 'UAH']
	])('finds the symbol %s, however it is typed (%s)', (q, id) => {
		expect(index.search(q).map((c) => c.id)).toContain(id);
	});

	it('takes letters that look alike for each other: Latin "com" for the Cyrillic "сом"', () => {
		expect(top('com')).toBe('KGS');
		expect(index.search('c').map((c) => c.id)).toContain('TJS'); // с.
		expect(top('\u041a\u041c')).toBe('BAM'); // KM, typed in Cyrillic
	});

	it('finds the letters on a badge, not a mark drawn there', () => {
		expect(index.search('Kr').map((c) => c.id)).toContain('X-IRQ');
		expect(index.search('،').map((c) => c.id)).not.toContain('X-XIK');
	});

	it('puts the most looked for first for a symbol many share', () => {
		expect(index.search('$').slice(0, 3)).toEqual(['USD', 'CAD', 'AUD'].map((c) => index.get(c)));
		expect(top('£')).toBe('GBP');
		expect(top('Rs')).toBe('INR'); // before ₹
		expect(top('₤')).toBe('ITL');
	});

	it('finds DEM by partial name among the top results', () => {
		expect(
			index
				.search('mark')
				.slice(0, 5)
				.map((c) => c.id)
		).toContain('DEM');
	});

	it('doesn’t put a currency first because its sign is the word searched for', () => {
		for (const [word, id] of [
			['mark', 'X-PLE'],
			['peso', 'X-DOR'],
			['rupee', 'X-MMJ']
		] as const)
			expect(
				index
					.search(word)
					.slice(0, 5)
					.map((c) => c.id),
				word
			).not.toContain(id);
		expect(index.search('lek')[0]!.id).toBe('ALL');
	});

	it('finds historical currencies by country', () => {
		expect(index.search('Germany').map((c) => c.id)).toEqual(
			expect.arrayContaining(['EUR', 'DEM', 'DDM'])
		);
	});

	it('orders current before historical on ties', () => {
		const results = index.search('franc').map((c) => c.id);
		expect(results.indexOf('CHF')).toBeLessThan(results.indexOf('FRF'));
	});

	it('applies filters', () => {
		const current = (c: { validTo?: number }) => c.validTo === undefined;
		expect(top('mark', current)).not.toBe('DEM');
	});

	it('lists every entry when the query is empty: earlier codes only through their currency', () => {
		const entries = catalog.currencies.filter((c) => !c.familyOf);
		expect(index.search('')).toHaveLength(entries.length);
		expect(index.all.map((c) => c.id)).not.toContain('AFA');
	});

	it('finds a currency by an earlier code', () => {
		expect(top('AFA')).toBe('AFN');
		expect(top('TRL')).toBe('TRY');
	});
});

describe('issuers', () => {
	it('gives every currency an issuer: only commodities and units of value have none', () => {
		// The SDR's issuer is the IMF, which has no country code.
		const none = catalog.currencies.filter(
			(c) => !c.issuers.length && c.kind !== 'other' && c.id !== 'XDR'
		);
		expect(none.map((c) => c.id)).toEqual([]);
		expect(index.get('X-XBS')!.issuers).toEqual(['X-BAB']);
	});

	it('files earlier states under the countries they lie within, without their flags', () => {
		const venice = index.get('X-XVD')!;
		expect(venice.issuers).toEqual(['IT']);
		expect(venice.notation).toEqual({ position: 'before', space: true });
		// As its own charters write it, not in the Portuguese style of today.
		expect(index.get('X-PTL')!.notation).toEqual({ position: 'after', space: true });
		expect(index.get('X-XAR')!.issuers).toEqual(['GR']);
		expect(index.get('X-XLT')!.icon?.kind).toBe('coin');
	});

	it('gives the Protectorate’s koruna its own flag, not the country’s of today', () => {
		const koruna = index.get('X-CZB')!;
		expect(koruna.icon).toMatchObject({
			kind: 'era-flag',
			alt: 'Flag of the Protectorate of Bohemia and Moravia, 1939–1945'
		});
		expect(koruna.images?.some((i) => i.alt.startsWith('Flag of Czechia'))).toBe(false);
		expect(koruna.notation).toMatchObject({ position: 'after' });
	});

	it('shows the occupation złoty without Poland’s flag, but written the Polish way', () => {
		const zloty = index.get('X-PLG')!;
		expect(zloty.issuers).toEqual(['PL']);
		expect(zloty.images?.some((i) => i.kind === 'flag' || i.kind === 'era-flag')).toBe(false);
		expect(zloty.icon?.kind).toBe('note');
		expect(zloty.notation).toMatchObject({ position: 'after', space: true });
	});

	it('corrects who used a currency, and whose flag it has (R-163)', () => {
		// CLDR has Bosnia alone; its Serb-held part used it, by notes of its own at par.
		expect(index.get('YUR')?.issuers).toEqual(['YU', 'ME', 'RS', 'BA']);
		expect(index.get('X-YUO')?.issuers).toEqual(['YU', 'BA']);
		expect(index.get('YUM')?.issuers.at(-1)).toBe('BA');
		expect(index.get('X-YUG')?.issuers).toEqual(['YU']);
		for (const id of ['HRD', 'HRK']) expect(index.get(id)?.issuers, id).toEqual(['HR', 'BA']);
		for (const id of ['YUR', 'X-YUO'])
			expect(index.get(id)?.aliases, id).toContain('Republika Srpska dinar');
		for (const id of ['SUR', 'X-SUB', 'X-SUL'])
			expect(index.get(id)?.issuers, id).toEqual(
				expect.arrayContaining(['SU', 'RU', 'KZ', 'MD', 'TJ', 'UZ', 'EE'])
			);
		expect(index.get('RUR')?.issuers).toEqual(expect.arrayContaining(['RU', 'KZ', 'MD', 'UZ']));
		const flags = (id: string) =>
			index.get(id)!.images!.filter((i) => i.kind === 'flag' || i.kind === 'era-flag');
		expect(flags('X-TWY')).toEqual([]);
		expect(flags('X-TWL').map((i) => i.alt)).toEqual([
			'Flag of the Republic of China, used in Taiwan from 1945'
		]);
		expect(index.get('X-PHJ')?.icon?.kind).toBe('note');
		expect(flags('X-PHJ')).toEqual([]);
		// Neither CLDR's Turkish name for Cyprus's pound nor a person as a unit of value.
		expect(index.get('CYP')?.aliases).toContain('Kıbrıs lirası');
		expect(JSON.stringify(index.get('CYP')?.aliases)).not.toContain('Güney');
		expect(index.get('X-IEB')?.multiples?.[0]).toMatchObject({ name: 'cumal', also: ['cumhal'] });
	});
	it('names the polities no country stands for', () => {
		expect(index.get('X-XRS')!.issuers).toEqual(['X-ROM', 'X-BYZ']);
		expect(catalog.territoryNames).toMatchObject({
			'X-BAB': 'Babylonia',
			'X-ROM': 'Ancient Rome',
			'X-BYZ': 'Byzantine Empire'
		});
	});
});

describe('currencies known by several codes', () => {
	it('joins a code change that kept the name, with each code’s first year', () => {
		const afn = index.get('AFN')!;
		expect(afn.eras).toEqual([
			{ id: 'AFA', from: 1927 },
			{ id: 'AFN', from: 2003 }
		]);
		expect(index.get('AFA')!.familyOf).toBe('AFN');
		expect(index.entry('AFA')?.id).toBe('AFN');
		expect(index.get('BYN')!.eras!.map((e) => e.id)).toEqual(['BYB', 'BYR', 'BYN']);
	});

	it('gives the code in use in a year, and the currency’s whole span', () => {
		const afn = index.get('AFN')!;
		expect(eraAt(afn, 1990)).toBe('AFA');
		expect(eraAt(afn, 2002)).toBe('AFA');
		expect(eraAt(afn, 2003)).toBe('AFN');
		expect(eraAt(afn, 1800)).toBe('AFA');
		expect(eraAt(index.get('USD')!, 1990)).toBe('USD');
		expect(firstYear(afn)).toBe(1927);
		expect(isValidIn(afn, 1990)).toBe(true);
	});

	it('keeps renamed currencies apart', () => {
		// The cruzado replaced the cruzeiro: a different currency, not a new code.
		expect(index.get('BRC')!.familyOf).toBeUndefined();
		expect(index.get('DEM')!.familyOf).toBeUndefined();
	});
});

describe('catalog data', () => {
	it('has validity info for key historical currencies', () => {
		const dem = index.get('DEM')!;
		expect(dem.validTo).toBe(2002);
		expect(isValidIn(dem, 1975)).toBe(true);
		expect(isValidIn(dem, 2010)).toBe(false);
	});

	it('includes the ECU as a unit of account', () => {
		expect(index.get('XEU')).toMatchObject({ kind: 'account', validFrom: 1979 });
	});

	it('uses ISO minor units', () => {
		expect(index.get('JPY')?.minorUnits).toBe(0);
		expect(index.get('KWD')?.minorUnits).toBe(3);
	});
});

describe('named multiples (multiples.ts)', () => {
	const at = (id: string, name: string, year: number | undefined) => {
		const m = index.get(id)?.multiples?.find((x) => x.name === name);
		return m && multipleValue(m, year);
	};
	it('give the guinea’s worth in pounds from 1663, with each value’s tier', () => {
		expect(at('GBP', 'guinea', 1663)).toMatchObject({ value: 1, tier: 'C' });
		expect(at('GBP', 'guinea', 1667)).toMatchObject({ value: 1.225, tier: 'D' });
		// Horsefield (R-072): the premium over 20s rising evenly to 21s 6d in 1688 (derived, D).
		expect(at('GBP', 'guinea', 1670)?.value).toBeCloseTo((20 * (1 + (0.075 * 7) / 25)) / 20);
		expect(at('GBP', 'guinea', 1670)?.tier).toBe('D');
		expect(at('GBP', 'guinea', 1688)?.value).toBeCloseTo(1.075);
		expect(at('GBP', 'guinea', 1690)).toMatchObject({ value: 1.075, tier: 'C' });
		// The means of London's monthly prices: 22s in 1694, 27s 6½d in 1695.
		expect(at('GBP', 'guinea', 1694)?.value).toBeCloseTo(22.0326 / 20);
		expect(at('GBP', 'guinea', 1694)?.tier).toBe('B');
		expect(at('GBP', 'guinea', 1695)?.value).toBeCloseTo(27.5444 / 20);
		expect(at('GBP', 'guinea', 1695)?.tier).toBe('C');
		expect(at('GBP', 'guinea', 1697)).toMatchObject({ value: 1.1, tier: 'B' });
		expect(at('GBP', 'guinea', 1710)?.value).toBeCloseTo(1.075);
		expect(at('GBP', 'guinea', 1710)?.tier).toBe('B');
		expect(at('GBP', 'guinea', 1800)).toMatchObject({ value: 1.05, tier: 'A' });
		expect(at('GBP', 'guinea', undefined)).toMatchObject({ value: 1.05, tier: 'A' });
		expect(at('AUD', 'guinea', undefined)?.value).toBe(2.1);
	});
	it('give the purse of 500 kuruş (R-075)', () => {
		expect(at('X-OTK', 'kese', 1701)).toMatchObject({ value: 500, tier: 'D' });
		expect(at('X-OTK', 'kese', 1768)).toMatchObject({ value: 500, tier: 'C' });
		expect(at('X-OTL', 'kese', 1890)).toMatchObject({ value: 5, tier: 'C' });
		expect(at('X-OTL', 'kese', 1891)).toBeUndefined();
	});
	it('give Mexico’s escudo at 2 pesos until decimalisation (R-075)', () => {
		expect(at('MXP', 'escudo', 1840)).toMatchObject({ value: 2, tier: 'C' });
		expect(at('MXP', 'escudo', 1863)).toBeUndefined();
	});
	it('give the moidore at 4$800 réis, 1688–1800 (R-075)', () => {
		expect(at('X-PTR', 'moidore', 1750)).toMatchObject({ value: 4800, tier: 'B' });
		expect(at('X-PTR', 'moidore', 1687)).toBeUndefined();
		expect(at('X-PTR', 'moidore', 1801)).toBeUndefined();
	});
	it('give the louis d’or and écu in livres tournois', () => {
		expect(at('X-XLT', 'louis d’or', 1650)).toMatchObject({ value: 10, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1691)?.value).toBe(12.5);
		// 1700–1739 from Wailly's table of the decrees, the value in force on 1 July (R-073).
		expect(at('X-XLT', 'louis d’or', 1704)).toMatchObject({ value: 15, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1712)).toMatchObject({ value: 20, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1715)).toMatchObject({ value: 14.5, tier: 'C' });
		expect(at('X-XLT', 'louis d’or', 1717)).toMatchObject({ value: 30, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1720)).toMatchObject({ value: 45, tier: 'D' });
		expect(at('X-XLT', 'louis d’or', 1725)).toMatchObject({ value: 16, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1730)).toMatchObject({ value: 24, tier: 'B' });
		expect(at('X-XLT', 'louis d’or', 1780)).toMatchObject({ value: 24, tier: 'B' });
		expect(at('X-XLT', 'écu', 1695)?.value).toBeCloseTo(3.4);
		// 3 l. 6 s. from 1689: Shaw's "3 livres b sols" (R-073).
		expect(at('X-XLT', 'écu', 1690)?.value).toBeCloseTo(3.3);
		expect(at('X-XLT', 'écu', 1780)?.value).toBe(6);
		// 1700–1725 from Wailly's tables, the newest écu on 1 July (R-073).
		expect(at('X-XLT', 'écu', 1705)).toMatchObject({ value: 3.9, tier: 'C' });
		expect(at('X-XLT', 'écu', 1711)).toMatchObject({ value: 5, tier: 'B' });
		expect(at('X-XLT', 'écu', 1715)?.value).toBeCloseTo(3.625);
		expect(at('X-XLT', 'écu', 1720)).toMatchObject({ value: 7.5, tier: 'D' });
		expect(at('X-XLT', 'écu', 1722)).toMatchObject({ value: 7.5, tier: 'B' });
		// Brazil's escudo at 4$000 by the gold standard of 1846, to 1888 (R-075).
		expect(at('X-BRS', 'gold escudo', 1870)).toMatchObject({ value: 4000, tier: 'C' });
		expect(at('X-BRS', 'gold escudo', 1890)).toBeUndefined();
		// The Ottoman kese of 50,000 akçe in the seventeenth century (R-075).
		expect(at('X-OTA', 'kese', 1650)).toMatchObject({ value: 50_000, tier: 'C' });
		expect(at('X-OTA', 'kese', 1550)).toBeUndefined();
		// Bengal's sicca rupee, about 6% more silver than the Bombay and Madras rupees (R-042).
		expect(at('X-INM', 'sicca rupee', 1820)?.value).toBeCloseTo(175.923 / 165.62, 6);
		expect(at('X-INM', 'sicca rupee', 1834)?.tier).toBe('C');
		expect(at('X-INM', 'sicca rupee', 1790)).toBeUndefined();
		// Prussia proper before 1821: 3 Polish gulden or 90 schilling to the thaler (R-074).
		expect(at('X-DET', 'Polish gulden', 1800)).toMatchObject({ value: 1 / 3, tier: 'B' });
		expect(at('X-DET', 'schilling', 1800)?.value).toBeCloseTo(1 / 90);
		expect(at('X-DET', 'Polish gulden', 1830)).toBeUndefined();
		// The pistole, about 10 livres while the louis d'or was (R-075).
		expect(at('X-XLT', 'pistole', 1660)).toMatchObject({ value: 10, tier: 'D' });
		expect(at('X-XLT', 'pistole', 1700)).toBeUndefined();
		// Venice's ducat of account and coins in lire (R-075).
		expect(at('X-XVL', 'ducat of account', 1500)?.value).toBeCloseTo(6.2);
		expect(at('X-XVL', 'ducat of account', 1400)).toBeUndefined();
		expect(at('X-XVL', 'zecchino', 1780)?.value).toBe(22);
		expect(at('X-XVL', 'scudo', 1760)?.value).toBeCloseTo(12.4);
		// Réis: the mil-réis, the conto and the gold escudo (R-075).
		expect(at('X-PTR', 'conto', 1850)?.value).toBe(1_000_000);
		expect(at('X-PTR', 'mil-réis', 1850)?.value).toBe(1000);
		expect(at('X-PTR', 'gold escudo', 1800)?.value).toBe(1600);
		expect(at('X-PTR', 'gold escudo', 1840)?.value).toBe(2000);
		expect(at('X-BRS', 'gold escudo', 1840)?.value).toBe(2500);
		// The pound Scots' merk and bawbee (R-040).
		expect(at('X-GBS', 'merk', 1650)?.value).toBeCloseTo(2 / 3);
		expect(at('X-GBS', 'bawbee', 1600)?.value).toBeCloseTo(6 / 240);
		expect(at('X-GBS', 'bawbee', 1500)).toBeUndefined();
		// The guinea in Irish money: 22s 9d from 1737 (R-072).
		expect(at('X-IEO', 'guinea', 1780)?.value).toBeCloseTo(22.75 / 20);
		expect(at('X-IEO', 'guinea', 1780)?.tier).toBe('B');
		expect(at('X-IEO', 'guinea', 1730)).toBeUndefined();
	});
	it('give the doubloons in Spanish dollars from 1642, each under its own name', () => {
		expect(at('X-XSD', 'escudo', 1700)).toMatchObject({ value: 2, tier: 'C' });
		// Before 1642 in maravedís, from Shaw's table: 350, 400 from 1586, 440 from 1609 (R-075).
		expect(at('X-XSD', 'escudo', 1550)?.value).toBeCloseTo(350 / 272, 6);
		expect(at('X-XSD', 'escudo', 1600)?.value).toBeCloseTo(400 / 272, 6);
		expect(at('X-XSD', 'doubloon', 1640)).toMatchObject({ tier: 'C' });
		expect(at('X-XSD', 'doubloon', 1640)?.value).toBeCloseTo(880 / 272, 6);
		expect(at('X-XSD', 'escudo', 1530)).toBeUndefined();
		expect(at('X-XSD', 'doubloon', 1700)).toMatchObject({ value: 4, tier: 'C' });
		expect(at('X-XSD', 'doubloon', 1780)).toMatchObject({ value: 4, tier: 'B' });
		expect(at('X-XSD', 'doubloon of four', 1780)?.value).toBe(8);
		expect(at('X-XSD', 'doubloon of eight', 1780)).toMatchObject({ value: 16, tier: 'B' });
		// Every Portuguese escudo writes a $ in the decimal's place, Angola's of 1958–1977 too.
		for (const id of [
			'PTE',
			'CVE',
			'MZE',
			'GWE',
			'TPE',
			'X-AOE',
			'X-AOP',
			'X-STE',
			'X-INE',
			'X-AOG'
		])
			expect(index.get(id), id).toMatchObject({ symbol: '$', notation: { decimal: '$' } });
		// One stroke on the pages found for these (R-081).
		for (const id of ['CVE', 'TPE', 'X-AOE', 'X-AOG'])
			expect(index.get(id)?.drawn, id).toBeUndefined();
		// Two strokes, read on pages of their own years (R-081).
		for (const id of ['X-PTR', 'X-BRS', 'PTE', 'MZE', 'GWE', 'X-AOP', 'X-INE', 'X-STE'])
			expect(index.get(id)?.drawn, id).toMatch(/two strokes/);
		// The $ cited to Cajori's reading of the manuscripts, with the ps it grew from (R-059).
		expect(index.get('X-XSD')).toMatchObject({ symbol: '$', symbolSource: 'document' });
		expect(index.get('X-XSD')?.symbolNote).toMatch(/ps or p/);
	});
	it('give the fixed ones throughout', () => {
		expect(at('GBP', 'mark', 1300)?.value).toBeCloseTo(2 / 3);
		expect(at('X-XRD', 'sestertius', 0)?.value).toBe(0.25);
		expect(at('X-XAR', 'talent', -400)?.value).toBe(6000);
		expect(at('X-XBS', 'mina', -1800)?.value).toBe(60);
		expect(at('X-JPC', 'kan', 1700)).toMatchObject({ value: 1000, tier: 'C' });
	});
	it('give the three sterling-area pounds their shillings and pence', () => {
		for (const id of ['X-JMP', 'SHP', 'X-ZAP'])
			expect(
				index.get(id)?.preDecimal?.[0]?.units.map((u) => u.sign),
				id
			).toEqual(['s', 'd']);
		expect(index.get('SHP')?.preDecimal?.[0]?.until).toBe(1970);
	});
});

describe('golden: older sub-unit systems (R-074, 2026-12-11)', () => {
	const read = (id: string, year: number, text: string) => {
		const s = subunitsOf(index.get(id), year);
		return s && readSubunits(text, s, 'en');
	};
	const write = (id: string, year: number, v: number) => {
		const s = subunitsOf(index.get(id), year);
		return s && formatSubunits(v, s, 'en')?.text;
	};
	it('read and write amounts in each system', () => {
		expect(read('X-XLT', 1700, '₶3 6s 8d')).toBeCloseTo(3 + 6 / 20 + 8 / 240, 12);
		expect(read('X-XVL', 1500, '2 10 soldi')).toBeCloseTo(2.5, 12);
		expect(read('X-XSD', 1780, '2 3r')).toBeCloseTo(2.375, 12);
		expect(read('X-DKR', 1850, '1 48sk')).toBeCloseTo(1.5, 12);
		expect(read('X-NOR', 1850, '60 skilling')).toBeCloseTo(0.5, 12);
		expect(read('X-SER', 1800, 'rdr 1 24sk 6rst')).toBeCloseTo(1 + 24 / 48 + 6 / 576, 12);
		expect(read('X-OTL', 1900, '1 50kr 20pa')).toBeCloseTo(1 + 50 / 100 + 20 / 4000, 12);
		expect(read('X-AHG', 1800, 'fl. 1 30kr')).toBeCloseTo(1.5, 12);
		expect(read('NLG', 1700, 'ƒ 2 10st')).toBeCloseTo(2.5, 12);
		expect(read('X-XAR', -400, '3ob')).toBeCloseTo(0.5, 12);
		expect(read('X-XAR', -400, '2 3ob 4ch')).toBeCloseTo(2 + 3 / 6 + 4 / 48, 12);
		expect(write('X-XAR', -400, 1.25)).toBe('1 1ob 4ch');
		expect(write('X-XLT', 1700, 2.375)).toBe('2 7s 6d');
		expect(write('X-NOR', 1850, 2.375)).toBe('2 45sk');
		expect(write('X-SER', 1800, 2.25)).toBe('2 12sk');
	});
	it('change with the period: the thaler in 1821, the denarius about 141 BCE', () => {
		expect(read('X-DET', 1800, '1 12gr')).toBeCloseTo(1.5, 12);
		expect(read('X-DET', 1850, '1 15sgr 6pf')).toBeCloseTo(1 + 15 / 30 + 6 / 360, 12);
		expect(read('X-XRD', -200, '5as')).toBeCloseTo(0.5, 12);
		expect(read('X-XRD', 100, '1 2HS 3as')).toBeCloseTo(1 + 2 / 4 + 3 / 16, 12);
		expect(write('X-XRD', 100, 1.8125)).toBe('1 3HS 1as');
	});
	it('cite every source a period has: the riksdaler, English and Swedish Wikipedia', () => {
		expect(subdivisionNotes(index.get('X-SER')!)[0]!.sources.map((s) => s.citation)).toEqual([
			'Wikipedia, “Swedish riksdaler”',
			'Wikipedia (Swedish), “Skilling”'
		]);
	});
	it('end where the source says they did', () => {
		expect(subunitsOf(index.get('NLG'), 1817)).toBeUndefined();
		expect(subunitsOf(index.get('X-AHG'), 1858)).toBeUndefined();
		expect(subunitsOf(index.get('X-XVL'), 1806)).toBeUndefined();
		expect(subunitsOf(index.get('X-XRD'), 276)).toBeUndefined();
		expect(subunitsOf(index.get('X-SER'), 1855)).toBeUndefined();
	});
});

describe('older currencies’ signs, from writing of their own years (CITED_SYMBOLS)', () => {
	it('quote a document of the time', () => {
		const signs = {
			'X-INU': 'ಗ',
			'X-INY': 'ಗ',
			'X-INV': 'द्र',
			'X-INC': 'द्र',
			'X-XMA': '𑼪𑼴',
			'X-PLK': 'gr.',
			'X-DEF': 'pf.',
			'X-XLP': 'l. p.',
			'X-ATP': 'tal.',
			'X-CZG': 'gr.',
			'X-HUD': 'fl.',
			'X-XRP': 'ypp.',
			'X-ITP': 'lib.',
			'X-BEG': '℔',
			'X-XFF': 'f.',
			'X-IDG': 'ƒ',
			'X-BZC': '£',
			'X-ITA': 'L.',
			'X-ITC': 'L.',
			'X-SEM': 'marc.',
			'X-BRA': '@',
			'X-DEO': 'd.',
			'X-NFC': 'qtl.',
			'X-XIS': '𐨯',
			'X-ESN': 'd.',
			'X-RUK': 'грⷡн',
			'X-RUG': 'грⷡн',
			'X-INJ': 'Rs.',
			'X-ITU': 'L.',
			'X-IDV': 'Rop.',
			'X-XTA': 'ἄσπ.',
			'X-XAD': 'د',
			'X-XUD': 'νᵒ',
			'X-INT': 'टंका',
			'X-OTA': 'اقچه',
			'X-YER': 'درهم',
			'X-XAH': 'درهم',
			'X-EGA': 'أشرفي',
			'X-MMS': 'ကျပ်',
			'X-NOP': 'den.',
			'X-XPA': 'δρ.',
			'X-XCB': 'besans',
			'X-IDM': 'امس',
			'X-XAM': 'دينار',
			'X-XCO': 'درهم',
			'X-XDH': 'درهم',
			'X-XAK': 'دينار',
			'X-XHF': 'دينار',
			'X-XIK': 'دینار',
			'X-MAM': 'مثقال',
			'X-MAF': 'فلوس',
			'X-AMT': 'դրամ',
			'X-RSM': 'динар',
			'X-BEB': 'gr.',
			'X-XVT': 'tremisse',
			'X-XFD': 'den.',
			'X-UZB': 'تنگه',
			'X-TTS': 'dol.',
			'X-TNC': '𐤔𐤒𐤋',
			'X-XLC': '𐊖𐊆𐊜𐊍𐊀',
			'X-EGR': '𐆌',
			'X-AFB': 'δρχ',
			'X-INQ': 'Rs.',
			'X-XMS': 'sol.',
			'X-XPS': '𐡔',
			'X-XNB': '𐢖𐢑𐢗𐢍𐢔',
			'X-XWS': '𑀓𑀸𑀳𑀸𑀧𑀡',
			'X-INA': '𑀓𑀸𑀳𑀸𑀧𑀦𑀸',
			'X-YES': '𐩬',
			'X-INZ': 'रूपक',
			'X-ING': '𑀤𑀻𑀦𑀸𑀭',
			'X-NVD': 'денгі',
			'X-PTL': 'libras',
			'X-XGH': 'دنك',
			'X-TZZ': 'Rs.',
			'X-UAN': 'карб.',
			'X-LRL': '$',
			'X-PTR': '$',
			'X-PLM': 'mk.',
			'X-PLD': 'G',
			'X-INO': 'O.S. Rs.',
			'X-INE': '$',
			'X-IEO': '£',
			'X-XWP': '£',
			'X-NGP': '£',
			'X-NSD': '$',
			'X-PEC': '£',
			'X-NSC': '£',
			'X-GHN': '£',
			ZWD: '$',
			'X-XMB': '$',
			CLE: 'Eº',
			ARP: '$a',
			ARA: '₳',
			BRB: 'Cr$',
			BRC: 'Cz$',
			BRN: 'NCz$',
			BRR: 'CR$',
			BRE: 'Cr$',
			BRZ: 'Cr$',
			HTG: 'G.',
			CUP: '$',
			VEB: 'Bs.',
			'X-BRS': '$',
			CYP: '£',
			'X-NIG': 'ƒ',
			'X-ICP': '$',
			'X-CLS': '$',
			ARM: '$ m/n',
			PEI: 'I/.',
			'X-NFD': '$',
			'X-SKD': '$',
			'X-NFP': '£',
			'X-MYN': '$',
			'X-TNF': 'fr.',
			'X-DZR': 'fr.',
			'X-HUP': 'P',
			'X-CZB': 'K',
			'X-DER': 'RM',
			'X-HIP': '$',
			'X-FJP': '£',
			FJD: '$',
			'X-MWP': '£',
			XEU: 'ECU',
			SLL: 'Le',
			ZMK: 'K',
			'X-GBP-AU': '£',
			'X-AUP': '£',
			'X-GBP-NZ': '£',
			'X-NZP': '£',
			'X-ZAP': '£',
			'X-BMP': '£',
			'X-JMC': '£',
			'X-GBP-ZA': '£',
			'X-JMP': '£',
			'X-XWD': '$',
			'X-IDP': 'Rp',
			'X-PEL': 'Lp.',
			'X-CAP': '£',
			UZS: 'soʻm',
			MOP: 'MOP',
			ALL: 'Lek',
			TWD: 'NT$',
			TOP: '$',
			WST: '$',
			TND: 'DT',
			SSP: 'SSP',
			BYN: 'руб.',
			VEF: 'Bs.F.',
			'X-CNU': '元',
			'X-DEG': 'M',
			'X-DEP': 'M',
			'X-CWG': 'ƒ',
			'X-DEB': 'Thlr.',
			'X-DEN': 'Thlr.',
			'X-COB': '$',
			'X-AHK': 'K',
			'X-EGB': '𓄲𓐰𓈖',
			'X-EGG': '𓄲𓐰𓈖',
			ECV: 'UVC',
			'X-TZS': 'ريال',
			'X-UAO': 'KARBOWANEZ',
			GQE: 'EKUELE',
			'X-PLF': 'M',
			'X-MMJ': 'RUPEE',
			MDC: 'CUPON',
			TJR: 'рубл',
			'X-CNK': '關平',
			MXV: 'UDI',
			UYI: 'UI',
			UYW: 'UP',
			'X-BRU': 'URV',
			'X-COA': 'UPAC',
			'X-SAH': 'ريال',
			'X-XWA': '$',
			'X-SBP': '£',
			'X-PMF': 'fr.',
			'X-EGM': 'دينار',
			'X-EGF': 'ــر',
			'X-EGD': '𐅂',
			'X-XAR': '𐅂',
			'X-KRJ': '兩',
			'X-ETM': 'ብር',
			'X-VNQ': 'q.',
			'X-OTK': 'غروش',
			'X-KRW': '圓',
			'X-TXD': '$',
			'X-CAL': 'liv.',
			'X-RUS': 'руб.',
			'X-IRT': 'تومان',
			'X-ITH': 'L.',
			'X-ITR': 'sc.',
			'X-ITV': 'A. L.',
			'X-MTS': 'Sc.',
			'X-ESR': 'rs.',
			'X-DEI': 'Rthlr.',
			'X-SRC': 'ƒ',
			'X-CWP': 'Ps.',
			'X-VEP': '$',
			'X-PEP': 'ps.',
			'X-XCA': 'ps.',
			'X-CRM': 'ps',
			'X-DOS': '$',
			'X-KER': 'Rs.',
			'X-LVT': 'Ls',
			'X-LUR': 'fr.',
			'X-LTS': 'Lt',
			'X-AHG': 'fl.',
			'X-GRR': 'δρχ.',
			BGO: 'лв.',
			'X-YUA': 'Din',
			'X-PLO': 'złp.',
			'X-PLL': 'zł',
			'X-PLG': 'zł',
			'X-HUK': 'K',
			'X-YUF': 'din.',
			YUD: 'din.',
			ISJ: 'kr.',
			'X-EER': 'kr.',
			'X-XCD': '$',
			'X-GYB': '$',
			'X-UYN': '$',
			'X-PLB': 'zł',
			'X-SVP': 'đ',
			'X-NIR': 'C$',
			MCF: 'F',
			'X-HTB': 'g.',
			ALK: 'Lek',
			'X-HTA': 'g.',
			YUN: 'din',
			'X-ALF': 'Fr. ar',
			VNN: 'đ',
			'X-KPA': '원',
			'X-LSP': 'L.L.S.',
			'X-MGC': 'fr. CFA',
			'X-DET': 'Thlr.',
			'X-DES': 'fl.',
			'X-DKR': 'Rbd.',
			'X-SER': 'rdr',
			'X-RSN': 'дин.',
			'X-RUE': 'руб.',
			'X-SUB': 'руб.',
			BOL: 'Bs.',
			'X-NOR': 'Spd.',
			'X-LTA': 'auks.',
			'X-CSO': 'Kč',
			'X-CSR': 'Kčs',
			'X-MMR': 'Rs.',
			'X-ROE': 'lei',
			'X-ITN': 'D.',
			'X-SOM': 'So.',
			'X-GTP': '$',
			'X-SVO': '$',
			'X-CRP': '$',
			'X-HNP': '$',
			'X-NIP': '$',
			'X-PYP': '$',
			'X-PRP': '$',
			'X-VEV': 'V.',
			'X-EGQ': 'P. T.',
			'X-TZR': 'Rp.',
			MAF: 'fr.',
			'X-SSD': '$',
			'X-MYD': '$',
			'X-RUA': 'руб.',
			'X-SUL': 'руб.',
			'X-SUA': 'руб.',
			'X-INP': 'Rs.',
			'X-MDC': '£',
			'X-PAC': '£',
			'X-NYC': '£',
			'X-VAC': '£',
			'X-MAC': '£',
			'X-SCC': '£',
			'X-CTC': '£',
			'X-NJC': '£',
			'X-NHC': '£',
			'X-RIC': '£',
			'X-NCC': '£',
			'X-GAC': '£',
			'X-DEC': '£',
			'X-TTD': '$',
			'X-ZAR': 'Rds.',
			'X-LKR': 'Rds.',
			'X-HTL': 'liv.',
			'X-ITM': 'lir.',
			'X-PHF': '$',
			'X-AOM': '$',
			'X-CVR': '$',
			'X-ITG': 'lir.',
			'X-XVL': 'L.',
			'X-XFL': 'lir.',
			'X-FRA': 'liv.',
			'X-GYG': 'ƒ',
			'X-DKC': 'Rdlr.',
			'X-VIR': 'Rd.',
			'X-INF': 'Rs.',
			'X-MZR': '$',
			'X-GWR': '$',
			'X-STR': '$',
			'X-SED': 'Dalr.',
			'X-DEH': '₻',
			GEK: 'კუპ.',
			CSD: 'din.',
			'X-ROU': 'lei',
			'X-INH': 'Pags.',
			UGS: 'Shs.',
			'X-XVD': 'duc.',
			'X-XEP': 'đ.',
			'X-DEA': 'Alb.',
			'X-ESB': 'll.',
			'X-ESV': 'lib.',
			'X-XRG': 'fl.',
			'X-RUM': 'рублев',
			'X-CNG': '金圓',
			'X-CNN': '元',
			'X-CNF': '元',
			'X-CNM': '圓',
			'X-TWY': '圓',
			'X-CNT': '兩',
			'X-CNW': '文',
			'X-CNZ': '貫',
			'X-PLT': 'm.',
			'X-CNJ': '圓',
			'X-CNL': '兩',
			'X-JPC': '文',
			'X-JPR': '両',
			'X-JPM': '匁',
			'X-ESM': 'mrs.',
			KRO: '圓',
			'X-MUD': '$',
			AOK: 'Kz',
			GWP: 'PG',
			NIC: 'C$',
			'X-GPF': 'fr.',
			'X-VID': '$',
			'X-YUG': 'дин',
			'X-YUO': 'дин.',
			YUM: 'дин.',
			YUR: 'дин.',
			KRH: '환',
			'X-EUA': 'EUA',
			'X-VNL': 'đ',
			'X-ESE': 'Escs.',
			'X-MQF': 'fr.',
			'X-PTI': 'reis',
			'X-PGM': 'Mark',
			'X-ROW': 'lei',
			'X-THS': 'Tls.',
			'X-EAF': 'Fls.',
			'X-FRM': 'liv.',
			'X-KHL': 'riels',
			'X-ESY': 'lib.',
			'X-INM': 'Rs.',
			LTT: 'tal.',
			'X-SUC': 'руб.',
			'X-SUD': 'черв.',
			'X-USC': 'dol.',
			'X-USN': 'doll.',
			'X-XTF': 'Fior.',
			'X-ECP': '$',
			'X-IRQ': 'قران',
			'X-OMS': 'ريال',
			'X-GUR': 'روبية',
			'X-TNR': 'ريال',
			'X-AFR': 'روپیه',
			'X-GNR': 'francs',
			BAD: 'BHD',
			BAN: 'BHD',
			HRD: 'dinara',
			'X-RSO': 'дин.',
			'X-ERT': 'talleri',
			'X-SOR': 'R.',
			'X-REF': 'fr.',
			'X-DKM': 'Marck',
			'X-AOG': '$',
			'X-MAR': 'douros',
			'X-QDR': 'ريال',
			TJS: 'с.'
		};
		for (const [id, symbol] of Object.entries(signs))
			expect(index.get(id), id).toMatchObject({ symbol, symbolSource: 'document' });
		// The piastre's đ follows the amount, unspaced, as Saigon's papers print it.
		expect(index.get('X-SVP')?.notation).toMatchObject({ position: 'after', space: false });
		expect(index.get('X-HTB')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('ALK')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-HTA')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-ALF')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('VNN')?.notation).toMatchObject({ position: 'after', space: false });
		expect(index.get('X-KPA')?.notation).toMatchObject({ position: 'after', space: false });
		expect(index.get('SDP')?.symbol).toBe('L.S.');
		expect(index.get('X-DES')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-MMR')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-ITN')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-SOM')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-PRP')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('X-TZR')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('MAF')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-SSD')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('X-MYD')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('X-RUA')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-SUL')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-SUA')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-INP')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-MDC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-PAC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-NYC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-VAC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-MAC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-SCC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-CTC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-NJC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-NHC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-RIC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-NCC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-GAC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-DEC')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-TTD')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('X-ZAR')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-LKR')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-HTL')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-ITM')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-PHF')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-AOM')?.notation).toMatchObject({ decimal: '$', decimalScale: 1000 });
		expect(index.get('X-CVR')?.notation).toMatchObject({ decimal: '$', decimalScale: 1000 });
		expect(index.get('X-ITG')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-XVL')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-XFL')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-FRA')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-GYG')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('X-DKC')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-VIR')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-INF')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-MZR')?.notation).toMatchObject({ decimal: '$', decimalScale: 1000 });
		expect(index.get('X-GWR')?.notation).toMatchObject({ decimal: '$', decimalScale: 1000 });
		expect(index.get('X-STR')?.notation).toMatchObject({ decimal: '$', decimalScale: 1000 });
		expect(index.get('X-SED')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-DEH')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('GEK')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('CSD')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-ROU')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-INH')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('UGS')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-XVD')?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-DEA')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-ESB')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-ESV')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-XRG')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-RUM')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-CNG')?.notation).toMatchObject({ position: 'before' });
		expect(index.get('X-CNN')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNF')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNM')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-TWY')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNT')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNW')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNZ')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-PLT')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-CNJ')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-CNL')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-JPC')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-JPR')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-JPM')?.notation).toMatchObject({ position: 'after' });
		expect(index.get('X-ESM')?.notation).toMatchObject({ position: 'after', space: true });
		expect(index.get('X-MUD')?.notation).toMatchObject({ position: 'before', space: true });
		for (const id of ['X-EAF', 'X-INM', 'X-XTF', 'X-SOR'])
			expect(index.get(id)?.notation).toMatchObject({ position: 'before', space: true });
		for (const id of [
			'X-MQF',
			'X-PTI',
			'X-PGM',
			'X-ROW',
			'X-THS',
			'X-FRM',
			'X-KHL',
			'X-ESY',
			'X-USC',
			'X-USN',
			'X-IRQ',
			'X-OMS',
			'X-GUR',
			'X-TNR',
			'X-AFR',
			'X-ERT',
			'X-REF',
			'X-DKM',
			'X-MAR',
			'X-QDR',
			'X-XEP',
			'TJS'
		])
			expect(index.get(id)?.notation).toMatchObject({ position: 'after', space: true });
		for (const id of ['KRH', 'X-VNL'])
			expect(index.get(id)?.notation).toMatchObject({ position: 'after', space: false });
		expect(index.get('X-EUA')?.notation).toMatchObject({ position: 'after', space: true });
		for (const id of ['AOK', 'GWP'])
			expect(index.get(id)?.notation).toMatchObject({ position: 'before', space: true });
		expect(index.get('X-VID')?.notation).toMatchObject({ position: 'before', space: false });
		expect(index.get('KRO')?.notation).toMatchObject({ position: 'after' });
		// Units that never had a sign take a pictograph (decided 2026-12-21).
		for (const [id, symbol] of Object.entries({
			'X-USW': '📿',
			'X-IEB': '🐄',
			'X-XOX': '🐂',
			'X-MLC': '🐚',
			'X-NGC': '🐚',
			'X-UGC': '🐚',
			'X-XRI': '🍚',
			'X-XOV': '🐑',
			'X-XHO': '🐎',
			'X-XCT': '🐄',
			'X-GHA': '☉',
			'X-MXC': '🫘',
			// Goods that were money (R-057, 2026-12-31).
			'X-AOZ': '🐚',
			'X-BOC': '🌿',
			'X-BRK': '🫘',
			'X-BRP': '🧵',
			'X-CLT': '🪵',
			'X-COQ': '📿',
			'X-COT': '🧵',
			'X-ECQ': '📿',
			'X-ETS': '🧂',
			'X-MAI': '🌽',
			'X-MXH': '🪓',
			'X-MXQ': '🧵',
			'X-NGK': '🧵',
			'X-SNG': '🧵',
			'X-TDT': '🧵',
			'X-USB': '📿',
			'X-USH': '🦌',
			'X-USK': '🦌',
			'X-USL': '🦌',
			'X-USM': '📿',
			'X-USS': '🦌',
			'X-USY': '📿',
			'X-VER': '🦪',
			'X-XBD': '🐄',
			'X-XDF': '🧵',
			'X-XZD': '🧵',
			'X-XKS': '🐑',
			'X-KGK': '🐑',
			'X-XSB': '🐾'
		}))
			expect(index.get(id), id).toMatchObject({ symbol, symbolSource: 'emoji' });
		expect(index.get('X-MXC')?.drawn).toContain('Matrícula de Tributos');
		for (const id of ['X-EGB', 'X-EGG']) expect(index.get(id)?.drawn, id).toContain('ÄM 8032');
	});

	it('reads the signs of 15 more currencies on their notes, coins and pages (R-057, 2026-12-31)', () => {
		const shown = (id: string) =>
			formatMoney(5, moneyOf(index.get(id)!), 'en-US').replaceAll('\u00a0', ' ');
		const signs = {
			'X-CNO': '半兩',
			'X-CNH': '貫',
			'X-XTB': 'ཊམ',
			'X-XTS': 'སྲང',
			MVP: 'ރުފިޔާ',
			'X-RUN': 'руб.',
			'X-SOL': 'L.',
			'X-ZAT': '£',
			'X-JPS': '石',
			'X-KRC': '匹',
			'X-XSK': '匹',
			'X-BBS': 'lb.',
			'X-AGS': 'lb.',
			'X-CNB': '貝',
			'X-INW': '貝'
		};
		for (const [id, symbol] of Object.entries(signs))
			expect(index.get(id), id).toMatchObject({ symbol, symbolSource: 'document' });
		expect(shown('X-ZAT')).toMatch(/^£5/);
		expect(shown('X-SOL')).toMatch(/^L\. 5/);
		expect(shown('X-RUN')).toMatch(/ руб\.$/);
		expect(shown('X-JPS')).toMatch(/\d石$/);
		expect(shown('X-BBS')).toMatch(/ lb\.$/);
	});

	it('writes short signs where only whole words were known (R-057, 2026-12-31)', () => {
		const shown = (id: string) =>
			formatMoney(5, moneyOf(index.get(id)!), 'en-US')
				.replaceAll('\u00a0', ' ')
				.replace('.00', '');
		for (const [id, amount] of Object.entries({
			'X-MNZ': '$5',
			'X-CHR': '5 fr.',
			'X-CHG': 'fl. 5',
			'X-CDK': '5 fr.',
			'X-ARF': '$f. 5',
			'X-SVR': '5 rs.',
			'X-VNO': '5đ',
			'X-VNH': '5đ',
			'X-ITE': 'L. c. 5',
			'X-GEA': '5 მან',
			'X-XRU': '5f',
			AZM: '5 m.',
			'X-LYM': '5 M.A.L.',
			TMM: '5 m',
			'X-YUL': '5 L.',
			'X-GQP': '5 PTAS.',
			'X-AMR': '5 ՐԲ',
			// These had no sign before.
			'X-CNQ': '5貫',
			'X-XBA': '5錠',
			'X-JPK': '5文',
			'X-CNS': '貝5',
			'X-THC': '5貝',
			// In front, as every money with units other than hundredths is written (moneyParts).
			'X-DEL': 'Mk. 5'
		})) {
			expect(shown(id), id).toBe(amount);
			expect(index.get(id)?.symbolSource, id).toBe('document');
		}
		expect(index.get('X-DEL')?.drawn).toContain('Lübeck');
		// Drawn over the word, as its own printers wrote it.
		expect(index.get('X-DKM')).toMatchObject({ symbol: 'Marck', symbolSource: 'document' });
		expect(index.get('X-DKM')?.drawn).toContain('1576');
		// Short signs for the badge alone: amounts have the word (R-057).
		for (const [id, word, badge] of [
			['X-IRQ', 'قران', { text: 'Kr' }],
			['X-IRT', 'تومان', { text: 'ت' }],
			['X-XIK', 'دینار', { text: '،', drawn: true }]
		] as const)
			expect(index.get(id), id).toMatchObject({ symbol: word, badge });
		// Its text is letters, which can be copied and typed back.
		const lubeck = index.get('X-DEL')!;
		expect(formatMoney(5.5, moneyOf(lubeck), 'en-US')).toBe('Mk.\u00a05 8ß');
		expect(readSubunits('Mk. 5 8ß', subunitsOf(lubeck, 1859)!)).toBe(5.5);
		// Hamburg's sign stands before the sum with a space, as printed, and both writings are read.
		const banco = index.get('X-DEH')!;
		expect(formatMoney(5.5, moneyOf(banco, 1777), 'en-US')).toBe('₻\u00a05 8ß');
		for (const text of ['₻ 5 8ß', 'Mrk. B. 5 8ß'])
			expect(readSubunits(text, subunitsOf(banco, 1777)!), text).toBe(5.5);
		// But no space from today's Tonga for its old pound.
		expect(formatMoney(5.5, moneyOf(index.get('X-TON')!, 1950), 'en-US')).toBe('£5 10s');
		expect(index.get('X-ISV')).toMatchObject({ symbol: '🧵', symbolSource: 'emoji' });
		expect(index.get('X-ECQ')).toMatchObject({ symbol: '📿', symbolSource: 'emoji' });
	});

	it('shows the changed signs beside an amount and in the badge (R-056)', () => {
		const shown = (id: string, v = 1234.5, year?: number) =>
			formatMoney(v, moneyOf(index.get(id)!, year), 'en-US').replaceAll('\u00a0', ' ');
		expect(shown('PEI')).toBe('I/. 1,234.50');
		expect(shown('ARM')).toBe('$ m/n 1,234.50');
		expect(shown('HTG')).toBe('G. 1,234.50');
		expect(shown('X-XWD')).toBe('$1,234.50');
		expect(shown('X-DER')).toBe('1,234.50 RM');
		expect(shown('XEU')).toBe('ECU 1,234.50');
		expect(shown('X-BRS', 1700)).toBe('Rs 1$700');
		expect(shown('X-DZR')).toBe('1,234.50 fr.');
		expect(shown('X-TNF')).toBe('1,234.50 fr.');
		expect(shown('CYP')).toBe('£1,234.50');
		expect(shown('ALL')).toBe('1,235 Lek');
		const badge = (id: string) => shortSymbol(index.get(id)?.symbol);
		expect(['PEI', 'HTG', 'X-XWD', 'X-DER', 'XEU', 'X-BRS', 'X-DZR', 'ALL'].map(badge)).toEqual([
			'I/',
			'G',
			'$',
			'RM',
			'ECU',
			'$',
			'fr',
			'Lek'
		]);
		// Too long for a badge, which shows the code instead.
		expect(badge('ARM')).toBeUndefined();
		// The signs they replace still find them.
		expect(index.get('ARM')?.aliases).toContain('m$n');
		expect(index.get('X-DER')?.aliases).toContain('ℛℳ');
		expect(index.get('X-XWD')?.aliases).toContain('BWI$');
	});

	it('cites each page once per sign, as the lists of sources are keyed by it (R-122)', () => {
		for (const c of catalog.currencies) {
			const urls = [c.symbolCite, ...(c.symbolAlso ?? [])].flatMap((x) => (x ? [x.url] : []));
			expect(new Set(urls).size, c.id).toBe(urls.length);
		}
	});
});

describe('who issued a currency (R-163)', () => {
	const by = (id: string) => catalog.currencies.find((c) => c.id === id)!;

	it('calls the country a place, not the issuer, where another state issued it', () => {
		for (const id of [
			'X-PLD',
			'X-CDK',
			'X-NGB',
			'X-RUC',
			'X-RUF',
			'RHD',
			'X-CNM',
			'X-TWY',
			'X-FJP'
		])
			expect(by(id).placeToday, id).toBe(true);
		// Kashmir’s lie in two countries today, so neither is “the place today” (the user, 2027-01-02)
		for (const id of ['X-INJ', 'X-INR']) {
			expect(by(id).issuers, id).toEqual(['IN', 'PK']);
			expect(by(id).placeToday, id).toBeUndefined();
		}
		expect(by('X-INJ').issuedBy?.text).toBe('State of Jammu and Kashmir');
		for (const id of ['X-DER', 'X-FRA', 'X-USC', 'IEP', 'X-YUA', 'X-SUA', 'X-XTB', 'TRY'])
			expect(by(id).placeToday, id).toBeUndefined();
		for (const c of catalog.currencies) if (c.placeToday) expect(c.issuers, c.id).toHaveLength(1);
	});

	it('names every occupation’s issuer alike, with a source', () => {
		for (const id of [
			...['X-CNM', 'X-CNF', 'X-CNJ', 'X-CNN', 'X-HKJ', 'X-IDJ', 'X-MMJ', 'X-MYJ', 'X-PHJ', 'X-XOP'],
			...['X-CZB', 'X-PLG', 'X-RSO', 'X-UAO', 'X-LYM']
		]) {
			expect(by(id).issuedBy?.text, id).toMatch(/, during the .*occupation/);
			expect(by(id).issuedBy!.sources.length, id).toBeGreaterThan(0);
		}
	});

	it('keeps the Soviet flags to the galleries, with their years', () => {
		for (const id of ['SUR', 'X-SUB', 'X-SUL']) {
			expect(by(id).icon?.kind, id).toBe('note');
			expect(
				by(id).images!.some((i) => i.kind === 'era-flag' && /, 19\d\d–19\d\d$/.test(i.alt)),
				id
			).toBe(true);
		}
	});

	it('tags company and private money, and names who issued it', () => {
		const ids = catalog.currencies.filter((c) => c.kind === 'private').map((c) => c.id);
		expect(ids.sort()).toEqual([
			'X-BRC',
			'X-GBT',
			'X-GBV',
			'X-LBN',
			'X-MBV',
			'X-PTT',
			'X-USG',
			'X-USP',
			'X-USR',
			'X-UST'
		]);
		expect(by('X-MBV').issuedBy?.text).toContain('Hudson’s Bay Company');
		expect(by('X-LBN').issuedBy?.text).toContain('Robert Owen');
		expect(by('X-GBV').issuedBy?.text).toContain('No one');
		for (const id of ids) expect(by(id).issuedBy!.sources.length, id).toBeGreaterThan(0);
	});

	it('tags the Łódź ghetto’s receipts as ghetto money, under no flag', () => {
		expect(catalog.currencies.filter((c) => c.kind === 'camp').map((c) => c.id)).toEqual(['X-PLE']);
		expect(by('X-PLE').issuedBy?.text).toContain('Ordered by the German authorities');
		expect(by('X-PLE').issuers).toEqual(['PL']);
	});

	it('names who issued the money of Biafra, Chita and the Far Eastern Republic', () => {
		expect(by('X-NGB').issuedBy?.text).toContain('Bank of Biafra');
		expect(by('X-RUC').issuedBy?.text).toContain('Semenov');
		expect(by('X-RUF').issuedBy?.text).toContain('Far Eastern Republic');
	});

	it('finds the Malvinas and Rijeka, and names Palestine', () => {
		for (const id of ['X-ITJ', 'X-YUL']) expect(by(id).aliases, id).toContain('Rijeka');
		expect(by('X-ITJ').name).toBe('Fiume krone');
		expect(by('FKP').aliases).toContain('Malvinas');
		expect(catalog.territoryNames?.PS).toBe('Palestine');
	});
});

describe('search by region', () => {
	const c = (id: string, name: string, code: string, region: string) =>
		({
			id,
			name,
			aliases: [],
			issuers: [],
			minorUnits: 2,
			subregion: { code, name: region }
		}) as unknown as Catalog['currencies'][number];
	const small = new CurrencyIndex([
		c('AOA', 'Angolan Kwanza', '017', 'Central Africa'),
		c('XAF', 'Central African CFA Franc', '017', 'Central Africa'),
		c('BWP', 'Botswanan Pula', '018', 'Southern Africa')
	]);
	const ids = (q: string) => small.search(q).map((x) => x.id);

	it('finds a region’s currencies by its whole name, after those named so', () => {
		expect(ids('Central Africa')).toEqual(['XAF', 'AOA']);
		expect(ids('southern africa')).toEqual(['BWP']);
		expect(ids('southern')).toEqual([]);
	});

	it.each([
		['Middle Africa', '017'],
		['Middle America', '013'],
		['Middle Asia', '143']
	])('finds the central region as %s too', (name, code) => {
		const found = index.search(name);
		expect(found.length).toBeGreaterThan(10);
		expect(new Set(found.map((x) => x.subregion?.code))).toEqual(new Set([code]));
	});
});
