import { describe, expect, it } from 'vitest';
import { CURRENCY_EVENTS } from './currency-events.js';

const find = (currency: string, date: string) =>
	CURRENCY_EVENTS.find((e) => e.currency === currency && e.date === date);

describe('currency events (R-100)', () => {
	it('pins a few, with their rates and tiers', () => {
		expect(find('GBP', '1949-09-19')).toMatchObject({
			kind: 'devaluation',
			against: 'USD',
			tier: 'B'
		});
		expect(1 / find('GBP', '1949-09-19')!.rate!).toBeCloseTo(2.8, 10);
		expect(find('HKD', '1983-10-17')).toMatchObject({ kind: 'peg', rate: 7.8, against: 'USD' });
		expect(find('CHF', '2011-09-06')).toMatchObject({ kind: 'floor', rate: 1.2, against: 'EUR' });
		expect(find('XAF', '1994-01-12')).toMatchObject({ rate: 100, against: 'FRF' });
		expect(find('USD', '1971-08-15')).toMatchObject({ kind: 'inconvertible' });
	});

	it('takes the IMF’s par values and their changes, at the date they took effect', () => {
		expect(find('GBP', '1972-06-23')).toMatchObject({
			kind: 'float',
			tier: 'A',
			source: 'event-imf'
		});
		expect(find('CAD', '1949-09-19')).toMatchObject({ rate: 1.1, against: 'USD', tier: 'A' });
		// November 1967: sterling and the currencies that followed it.
		for (const [c, d] of [
			['GBP', '1967-11-18'],
			['IEP', '1967-11-18'],
			['NZD', '1967-11-20'],
			['ESP', '1967-11-20'],
			['DKK', '1967-11-21']
		])
			expect(find(c!, d!), `${c} ${d}`).toMatchObject({ kind: 'devaluation', tier: 'A' });
		expect(find('NZD', '1967-11-21')).toBeUndefined();
		expect(find('X-FRR', '1948-01-26')).toMatchObject({ rate: 214.392, against: 'USD' });
		expect(find('JPY', '1971-12-20')!.rate).toBeCloseTo(308, 0);
		// The Deutsche Mark's revaluations by when they took effect (the bpb's dates were the decisions).
		expect(find('DEM', '1969-10-26')).toMatchObject({
			rate: 3.66,
			tier: 'A',
			source: 'event-imf'
		});
		expect(find('DEM', '1969-10-24')).toBeUndefined();
		expect(find('DEM', '1971-12-21')).toMatchObject({ rate: 3.2225, tier: 'A' });
		// The peso's par value of 2 held until 1965; 1962 freed the market rate.
		expect(find('PHP', '1962')).toMatchObject({ kind: 'float' });
		expect(find('PHP', '1962')!.rate).toBeUndefined();
		expect(find('PHP', '1965-11-08')).toMatchObject({ kind: 'devaluation', rate: 3.9, tier: 'A' });
	});

	it('takes the changes of 1969–1971 from the IMF’s reports for 1970 and 1971', () => {
		expect(find('FRF', '1969-08-10')).toMatchObject({
			rate: 5.55419,
			tier: 'A',
			source: 'event-imf'
		});
		expect(find('XAF', '1969-08-11')).toMatchObject({ kind: 'devaluation', rate: 277.71 });
		expect(find('DEM', '1969-09-30')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('DEM', '1971-05-10')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('TRL', '1970-08-09')).toMatchObject({ kind: 'devaluation', rate: 15 });
		expect(find('CAD', '1970-06-01')).toMatchObject({
			kind: 'float',
			tier: 'A',
			source: 'event-imf'
		});
	});

	it('takes later pegs and floats from Wikipedia, rated B', () => {
		expect(find('AUD', '1973-09-09')).toMatchObject({
			kind: 'revaluation',
			tier: 'B',
			against: 'USD'
		});
		expect(find('SKK', '2005-11-28')).toMatchObject({ kind: 'peg', rate: 38.455, against: 'EUR' });
		expect(find('JOD', '1995-10-23')).toMatchObject({ kind: 'peg', rate: 0.709, against: 'USD' });
		expect(find('ISK', '2008-10-08')).toMatchObject({ kind: 'float' });
	});

	it('marks entries to ERM II, from the ECB, and later changes, from Wikipedia', () => {
		expect(find('LVL', '2005-05-02')).toMatchObject({ kind: 'peg', rate: 0.702804, tier: 'A' });
		expect(find('HRK', '2020-07-10')).toMatchObject({ kind: 'peg', rate: 7.5345, against: 'EUR' });
		expect(find('ARS', '2023-08-14')).toMatchObject({
			kind: 'devaluation',
			rate: 350,
			against: 'USD'
		});
		expect(find('X-SYL', '2007')).toMatchObject({ kind: 'peg' });
	});

	it('puts the Reichsmark on gold in 1924 at the old mark’s parity', () => {
		expect(find('X-DER', '1924-08-30')).toMatchObject({
			kind: 'peg',
			tier: 'B',
			rate: 4.198,
			against: 'USD',
			source: 'event-fed-bms'
		});
	});

	it('takes the changes after 1972 that the IMF’s reports date', () => {
		expect(find('USD', '1973-10-18')).toMatchObject({ kind: 'devaluation', tier: 'A' });
		expect(find('DEM', '1973-06-29')).toMatchObject({ kind: 'revaluation' });
		expect(find('DKK', '1979-11-30')).toMatchObject({ kind: 'devaluation', source: 'event-imf' });
	});

	it('takes the devaluations, pegs and floats of 1980–1999 from the IMF’s exchange-arrangements reports', () => {
		expect(find('TTD', '1985-12-18')).toMatchObject({
			kind: 'devaluation',
			rate: 3.6,
			against: 'USD',
			tier: 'A',
			source: 'event-imf'
		});
		expect(find('SEK', '1992-11-19')).toMatchObject({ kind: 'float', tier: 'A' });
		// Dated to the day, in place of Wikipedia's year or announcement.
		expect(find('FIM', '1991-06-07')).toMatchObject({ kind: 'peg', tier: 'A' });
		expect(find('FIM', '1991')).toBeUndefined();
		expect(find('AUD', '1983-12-12')).toMatchObject({ kind: 'float', source: 'event-imf' });
		expect(find('AUD', '1983-12-09')).toBeUndefined();
		expect(find('PKR', '1982-01-08')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('PKR', '1982')).toBeUndefined();
		expect(find('INR', '1991-07-03')).toMatchObject({ rate: 25.95, against: 'USD', tier: 'A' });
		expect(find('MYR', '1998-09-02')).toMatchObject({ rate: 3.8, against: 'USD', tier: 'A' });
		expect(find('AED', '1980')).toMatchObject({ kind: 'peg', tier: 'A' });
		expect(find('AED', '1997')).toBeUndefined();
		// A replacement doesn't keep a rate its own source doesn't give.
		expect(find('AED', '1980')!.rate).toBeUndefined();
		expect(CURRENCY_EVENTS.filter((e) => e.currency === 'THB' && e.rate === 25)).toEqual([]);
		expect(find('ZAR', '1975-06-27')).toMatchObject({ kind: 'peg', tier: 'A' });
		expect(find('X-GRC', '1953-04-09')).toMatchObject({ rate: 30000, against: 'USD', tier: 'A' });
	});

	it('takes the pegs of Hong Kong, Belize and Botswana, and the yen’s float, from official histories', () => {
		expect(find('JPY', '1973-02-14')).toMatchObject({
			kind: 'float',
			tier: 'A',
			source: 'event-mof-japan'
		});
		expect(find('HKD', '1972-07-06')).toMatchObject({ kind: 'peg', rate: 5.65, against: 'USD' });
		expect(find('HKD', '1974-11-25')).toMatchObject({ kind: 'float' });
		expect(find('BZD', '1976-05-11')).toMatchObject({ kind: 'peg', rate: 2, tier: 'A' });
		expect(find('BZD', '1978')).toBeUndefined();
		expect(find('BWP', '1979')).toBeUndefined();
		expect(find('IEP', '1993-02-01')).toMatchObject({ kind: 'devaluation', tier: 'A' });
	});

	it('dates the returns to gold of the 1920s from the League’s 1929 year-book', () => {
		expect(find('INR', '1927-04-01')).toMatchObject({ kind: 'peg', against: 'GBP', tier: 'B' });
		expect(find('INR', '1927-04-01')!.rate).toBeCloseTo(240 / 18, 3);
		expect(find('X-FRR', '1928-06-25')).toMatchObject({ kind: 'peg', source: 'event-league' });
		expect(find('X-FRR', '1928')).toBeUndefined();
		expect(find('ITL', '1927-12-21')).toMatchObject({ rate: 19, against: 'USD' });
	});

	it('marks suspensions, resumptions and parities before 1914 (R-116)', () => {
		expect(find('GBP', '1797-02-27')).toMatchObject({
			kind: 'inconvertible',
			tier: 'B',
			source: 'event-cannan-1919-intro'
		});
		expect(find('GBP', '1821-05-01')).toMatchObject({ kind: 'peg' });
		expect(find('USD', '1861')).toMatchObject({
			kind: 'inconvertible',
			source: 'event-conant-1915'
		});
		expect(find('USD', '1879-01-01')).toMatchObject({ kind: 'peg' });
		expect(find('X-FRR', '1870-08-12')).toMatchObject({ kind: 'inconvertible' });
		// Not 1883, which the Banco de España's study calls symbolic (the user's decision).
		expect(find('ESP', '1891')).toMatchObject({ kind: 'inconvertible', tier: 'B' });
		expect(find('ESP', '1883')).toBeUndefined();
		expect(find('ITL', '1866-04-30')).toMatchObject({ kind: 'inconvertible' });
		// Pence to the unit: India 16, the Straits 28, Chile 18, Brazil 27 to 1,000 réis.
		for (const [c, d, p] of [
			['INR', '1899', 16],
			['X-SSD', '1906-01-29', 28],
			['X-CLS', '1895-06-01', 18],
			['X-BRS', '1846', 0.027]
		] as const) {
			expect(find(c, d)).toMatchObject({ against: 'GBP', tier: 'B' });
			expect(240 / find(c, d)!.rate!, c).toBeCloseTo(p, 6);
		}
		// 2⅔ francs to the rouble; the Julian date stays in the text, so dated by the year.
		expect(1 / find('X-RUE', '1897')!.rate!).toBeCloseTo(8 / 3, 10);
		expect(find('X-RUE', '1897-11-14')).toBeUndefined();
	});

	it('marks a metal dropped with no new parity as a change of standard (R-116)', () => {
		const standard = CURRENCY_EVENTS.filter((e) => e.kind === 'standard');
		expect(standard.map((e) => `${e.currency} ${e.date}`).sort()).toEqual([
			'BEF 1878-11-05',
			'CHF 1878-11-05',
			'ESP 1878',
			'GBP 1816',
			'INR 1893-06-26',
			'ITL 1878-11-05',
			'NLG 1847-11-26',
			'USD 1873-02-12',
			'X-AHG 1879',
			'X-DEG 1907-10-01',
			'X-FRR 1876-08-06',
			'X-GRR 1878-11-05',
			'X-ITN 1818-04-20',
			'X-OTL 1881',
			'X-ROE 1890',
			'X-XFL 1815'
		]);
		for (const e of standard) {
			// No parity was set, and the text says which metal went.
			expect(e.rate, e.currency).toBeUndefined();
			expect(e.text, e.currency).toMatch(/dropped .*(silver|gold)/);
		}
		// Silver to gold at a parity is a peg.
		expect(find('NLG', '1875-06-06')).toMatchObject({ kind: 'peg' });
		expect(find('JPY', '1897-10-01')).toMatchObject({ kind: 'peg' });
	});

	it('marks the European currencies that have ended and had none (R-125)', () => {
		// The rouble's two rates in francs, then one in US dollars.
		expect(find('X-SUB', '1936-04-01')).toMatchObject({
			kind: 'devaluation',
			rate: 1 / 3,
			against: 'X-FRR',
			tier: 'B',
			source: 'event-league'
		});
		expect(find('X-SUB', '1936-10-27')).toMatchObject({ kind: 'peg', rate: 1 / 4.25 });
		expect(find('X-SUB', '1937-07-17')).toMatchObject({ rate: 5.3, against: 'USD' });
		expect(find('SUR', '1961-01-01')).toMatchObject({ rate: 0.9, against: 'USD', tier: 'A' });
		expect(find('DDM', '1953-10-29')).toMatchObject({
			kind: 'peg',
			rate: 1 / 1.8,
			against: 'X-SUL',
			source: 'event-central-banks'
		});
		// Occupation pegs: units of the currency to the Reichsmark.
		for (const [code, date, rate] of [
			['X-CZB', '1939-03-22', 10],
			['X-PLG', '1940-04-08', 2],
			['X-RSO', '1941-05-29', 20],
			['X-HRN', '1941-07-07', 20],
			['X-UAO', '1942-07-06', 10]
		] as const)
			expect(find(code, date), code).toMatchObject({ rate, against: 'X-DER', tier: 'B' });
		// Slovakia kept the old parity from the start, and was never devalued in 1940.
		expect(find('X-SKS', '1939-04-04')).toMatchObject({
			kind: 'peg',
			rate: 11.62,
			against: 'X-DER',
			tier: 'A'
		});
		expect(find('X-SKS', '1940-10-01')).toBeUndefined();
		expect(find('X-ALF', '1939-04-20')).toMatchObject({
			rate: 1 / 6.25,
			against: 'ITL',
			tier: 'A'
		});
		expect(find('X-ROW', '1831-07-13')).toMatchObject({ kind: 'peg', tier: 'B' });
		expect(find('X-ITN', '1818-04-20')).toMatchObject({ kind: 'standard', tier: 'B' });
		expect(find('X-XVL', '1807')).toMatchObject({ kind: 'peg', source: 'event-shaw-1895' });
		expect(find('X-ITV', '1823-11-01')).toMatchObject({ kind: 'peg', source: 'wikipedia' });
		expect(find('X-ITV', '1848')).toMatchObject({ kind: 'inconvertible', tier: 'B' });
		expect(find('X-MTS', '1825-06-25')).toMatchObject({ rate: 12, against: 'GBP', tier: 'B' });
		expect(find('X-PLM', '1924-01-08')).toMatchObject({ kind: 'peg', tier: 'B' });
		// The sovereign in the Azores’ weaker réis (Portugal’s own had it at 4,500 from 1854).
		expect(find('X-PTI', '1830-03-16')).toMatchObject({ rate: 5175, against: 'GBP' });
		expect(find('X-PTI', '1859-04-16')).toMatchObject({ rate: 5600, against: 'GBP', tier: 'B' });
		expect(find('X-PLD', '1935-05-02')).toMatchObject({ rate: 1, against: 'X-PLL' });
		expect(find('X-PLB', '1947-09-01')).toMatchObject({ rate: 400, against: 'USD', tier: 'A' });
		// The National Bank of Yugoslavia's official rate, by the day of its first list.
		for (const [code, date, rate, against] of [
			['YUN', '1992-01-26', 65, 'DEM'],
			['YUN', '1992-02-04', 84.2, 'DEM'],
			['YUN', '1992-04-14', 200, 'DEM'],
			['YUR', '1992-11-17', 750, 'USD'],
			['YUR', '1993-04-11', 29716, 'DEM'],
			['YUR', '1993-06-17', 667555, 'DEM'],
			['YUR', '1993-07-24', 7986828, 'DEM'],
			['X-YUO', '1993-11-10', 416170.29, 'DEM'],
			['YUM', '1995-11-26', 3.3, 'DEM'],
			['YUM', '1998-04-02', 6, 'DEM']
		] as const)
			expect(find(code, date), `${code} ${date}`).toMatchObject({
				kind: 'devaluation',
				rate,
				against,
				tier: 'A',
				source: 'event-nbs-official'
			});
		expect(find('BYB', '1995')).toMatchObject({ kind: 'peg', rate: 11_500, against: 'USD' });
		expect(find('BYB', '1996-01-17')).toMatchObject({ kind: 'peg', tier: 'B' });
		expect(find('BYB', '1997-02-03')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('X-SUD', '1922-10-11')).toMatchObject({ rate: 0.1, against: 'X-RUE', tier: 'B' });
		expect(find('X-ITM', '1778')).toMatchObject({ kind: 'devaluation', tier: 'B' });
		expect(find('X-ITM', '1672-09-23')).toMatchObject({
			kind: 'devaluation',
			tier: 'A',
			source: 'event-gridario-osuna-1672'
		});
		expect(find('X-ITM', '1678-04-02')).toMatchObject({
			kind: 'devaluation',
			tier: 'A',
			source: 'event-gridario-ligne-1678'
		});
		for (const day of ['1400-03-01', '1436-10-24', '1465-10-31'])
			expect(find('X-ITM', day)).toMatchObject({ kind: 'revaluation', tier: 'B' });
		expect(find('X-LVU', '1922-05-05')).toMatchObject({ kind: 'peg', against: 'XAU', tier: 'B' });
		expect(find('X-LVU', '1922-05-05')!.rate).toBeCloseTo(5356.7, 1);
		expect(find('BAN', '1994-07-15')).toMatchObject({ kind: 'peg', rate: 100, against: 'DEM' });
		// The first notes, from two newspapers of the time.
		expect(find('BAD', '1992-08-17')).toMatchObject({
			kind: 'peg',
			rate: 350,
			against: 'DEM',
			tier: 'B',
			source: 'event-infobiro'
		});
		// The National Bank's official rates, from Kreso (1997) through a thesis. Liganda's two pegs of 1993
		// (30,000 and 650,000) are gone: the bank had 6,800 in April 1993, and 650,000 only in June 1994.
		for (const [day, rate, tier] of [
			['1992-10-22', 550, 'B'],
			['1993-02-08', 2240, 'B'],
			['1994-01-01', 120_000, 'C']
		] as const)
			expect(find('BAD', day)).toMatchObject({
				kind: 'devaluation',
				rate,
				against: 'DEM',
				tier
			});
		expect(find('BAD', '1993-04-11')).toBeUndefined();
		expect(find('BAD', '1993-06-17')).toBeUndefined();
		expect(find('YUM', '1994-01-24')).toMatchObject({ kind: 'peg', rate: 1, against: 'DEM' });
		expect(find('X-ITR', '1865')).toMatchObject({ kind: 'inconvertible', tier: 'B' });
		expect(find('YUR', '1992-07-01')).toMatchObject({
			kind: 'devaluation',
			rate: 130.91,
			against: 'DEM',
			tier: 'A',
			source: 'event-nbs-official'
		});
		expect(find('X-YUA', '1939')).toMatchObject({ kind: 'peg', rate: 55, against: 'USD' });
		expect(find('X-HUK', '1924-08-01')).toMatchObject({ rate: 346000, against: 'GBP' });
		expect(find('X-LTS', '1922-10-02')).toMatchObject({ rate: 10, source: 'wikipedia' });
		expect(find('UAK', '1993-12-05')).toMatchObject({
			rate: 12600,
			tier: 'A',
			source: 'event-imf'
		});
		expect(find('MTP', '1949-09-18')).toMatchObject({ rate: 0.357143, tier: 'A' });
		expect(find('X-NOR', '1842-04-23')).toMatchObject({ kind: 'peg', tier: 'A' });
		expect(find('X-RUA', '1839')).toMatchObject({ rate: 3.5, source: 'event-conant-1915' });
		// The krone's notes were never payable in gold by law: the bank's duty to hold its rate ended.
		expect(find('X-AHK', '1914-08-04')).toMatchObject({ kind: 'float' });
		// Tuscany's two discount banks, February to July 1849.
		expect(find('X-XTF', '1849-02-08')).toMatchObject({
			kind: 'inconvertible',
			tier: 'B',
			source: 'event-volpi-2019'
		});
		// Before 1800, legal cuts in the silver behind a money of account (as X-OTK 1789).
		for (const [code, dates] of [
			['X-DEA', ['1454', '1511']],
			['X-ESB', ['1640', '1654', '1674']],
			['X-ESV', ['1522', '1554', '1610', '1682', '1693', '1733']],
			['X-ESY', ['1562', '1600']]
		] as const) {
			const events = CURRENCY_EVENTS.filter((e) => e.currency === code);
			expect(events.map((e) => e.date)).toEqual(dates);
			for (const e of events) expect(e).toMatchObject({ kind: 'devaluation', tier: 'B' });
		}
		// No event of their own: at par with another currency throughout (the lineage shows it), or a
		// basket. The report of R-125 gives the reason for each.
		for (const code of ['ADP', 'MCF', 'X-ESE', 'X-LTA', 'XEU', 'X-EUA', 'CSD'])
			expect(CURRENCY_EVENTS.filter((e) => e.currency === code)).toEqual([]);
	});

	it('gives the ended Asian and African currencies their pegs and devaluations (R-126)', () => {
		// Sterling colonies: the IMF's schedules of 1947 and 1950.
		for (const [id, first, second] of [
			['X-XWP', 0.248139, 0.357143],
			['X-SRP', 0.248139, 0.357143],
			['X-EAS', 4.96278, 7.14286]
		] as const) {
			expect(find(id, '1946-12-18')).toMatchObject({ kind: 'peg', rate: first, tier: 'A' });
			expect(find(id, '1949-09-18')).toMatchObject({
				kind: 'devaluation',
				rate: second,
				against: 'USD',
				tier: 'A',
				source: 'event-imf'
			});
		}
		// The boards' own laws and reports. The rupee's order of 2 March 1920 was 8½ to the pound; 2s was the florin's.
		for (const [id, date, rate, against] of [
			['X-XWP', '1913-06-26', 1, 'GBP'],
			['X-SRP', '1940-03-01', 1, 'GBP'],
			['YDD', '1965-04-01', 1, 'GBP'],
			['X-KER', '1906', 15, 'GBP'],
			['X-KER', '1920-03-02', 8.5, 'GBP'],
			['X-SOM', '1950-05-22', 20, 'GBP'],
			['X-EAS', '1922-01-01', 20, 'GBP'],
			['X-RNP', '1956-04-01', 1, 'GBP'],
			['X-EAF', '1920', 10, 'GBP'],
			['X-TZZ', '1908-03-11', 1, 'INR']
		] as const)
			expect(find(id, date), id).toMatchObject({ rate, against, tier: 'A' });
		expect(find('X-MYD', '1939')).toMatchObject({ against: 'GBP', tier: 'A' });
		expect(find('X-MYD', '1939')!.rate).toBeCloseTo(8.5714, 4);
		expect(find('X-XMB', '1953')).toMatchObject({ against: 'GBP', tier: 'A' });
		expect(find('X-XMB', '1953')!.rate).toBeCloseTo(8.5714, 4);
		// Sarawak's first notes were payable in Mexican dollars; the Straits dollar came in 1904.
		expect(find('X-SKD', '1880')).toMatchObject({ rate: 1, against: 'MXP', tier: 'B' });
		expect(find('X-SKD', '1904-11-30')).toMatchObject({ rate: 1, against: 'X-SSD' });
		expect(find('X-MYD', '1946-12-18')!.rate).toBeCloseTo(2.1269, 4);
		expect(find('AOK', '1977-01-08')).toMatchObject({ rate: 29.918, tier: 'A' });
		expect(find('GQE', '1980-06-21')).toMatchObject({ rate: 2, against: 'ESP', tier: 'A' });
		// The month is the League's; the mark rate of 1904 is 15 rupien to 20 marks, not the reverse.
		expect(find('X-CNU', '1935-11-03')).toMatchObject({ kind: 'peg', source: 'event-league' });
		expect(find('X-TZR', '1904')).toMatchObject({ rate: 0.75, against: 'X-DEG' });
		expect(find('KRH', '1955-08-15')).toMatchObject({ rate: 500, tier: 'A' });
		expect(find('X-IDP', '1952-02-04')).toMatchObject({ rate: 11.4, tier: 'A' });
		// The IMF's tables of official rates, 1954–1981, carry these; Schuler has most of the days.
		for (const [code, date, rate] of [
			['YDD', '1972-01-12', 0.383772],
			['X-IDP', '1959-08-25', 45],
			['KRH', '1953-02-15', 60],
			['KRH', '1961-02-02', 1250],
			['X-SVP', '1955-11-17', 35],
			['X-SVP', '1966-06-18', 80],
			['X-KHL', '1969', 55.54],
			['X-LRK', '1964-01-01', 240],
			['X-LRK', '1972-04-03', 600],
			['X-LRK', '1975-03-31', 750],
			['X-LAL', '1976-06-15', 200],
			['X-LAL', '1978-05-01', 400],
			['GNS', '1973-02-13', 20.463],
			['MVP', '1979', 7.5]
		] as const) {
			expect(find(code, date), `${code} ${date}`).toMatchObject({ tier: 'A', source: 'event-imf' });
			expect(find(code, date)!.rate).toBeCloseTo(rate, 4);
		}
		expect(find('RHD', '1975-09-22')).toMatchObject({ tier: 'B', source: 'event-schuler' });
		expect(find('X-ZAR', '1826-01-01')!.rate).toBeCloseTo(13.3333, 4);
		// UN rates put the riel's fall in 1969, with the franc's, not in 1968.
		expect(find('X-KHL', '1969')).toMatchObject({ kind: 'devaluation', rate: 55.54 });
		expect(find('X-KHL', '1968-08-18')).toBeUndefined();
		expect(find('X-HKJ', '1942')).toMatchObject({ kind: 'revaluation', rate: 0.25 });
		// The League has the Nanking yuan in yen: 0.18, not 18 yuan to the yen. The IMF has 1.85 đồng.
		expect(find('X-CNN', '1942')!.rate).toBeCloseTo(5.5556, 4);
		expect(find('X-VNL', '1976-01-16')).toMatchObject({ rate: 1.85, tier: 'B' });
		expect(find('X-INP', '1881-05-01')).toMatchObject({ rate: 1, against: 'INR', tier: 'B' });
		expect(find('X-XMB', '1967')!.rate).toBeCloseTo(3.5714, 4);
		// Hyderabad's rate was held from 1904; it still swung in 1901–1902.
		expect(find('X-INO', '1904')).toMatchObject({ kind: 'peg', tier: 'A' });
	});

	it('takes the years since 2000, and the currencies that had none, from central banks and the IMF (R-117)', () => {
		expect(find('ALL', '1992-01-20')).toMatchObject({ kind: 'devaluation', rate: 62, tier: 'A' });
		expect(find('ARS', '2002-01-10')).toMatchObject({ rate: 1.4, against: 'USD', tier: 'A' });
		expect(find('ARS', '2002-02-11')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('ARS', '2002')).toBeUndefined();
		expect(find('BOB', '2026-06-29')).toMatchObject({ kind: 'float', tier: 'A' });
		expect(find('SRD', '2020-09-22')).toMatchObject({ rate: 14.29, against: 'USD' });
		expect(find('EGP', '2016-11-03')).toMatchObject({ kind: 'float', source: 'event-imf' });
		expect(find('CZK', '2013-11-07')).toMatchObject({ kind: 'floor', rate: 27, against: 'EUR' });
		expect(find('UZS', '2017-09-05')).toMatchObject({ rate: 8100, source: 'event-central-banks' });
		expect(find('XOF', '1999-01-01')).toMatchObject({ rate: 655.957, against: 'EUR' });
		// The central bank's day for the return to a basket, not Wikipedia's.
		expect(find('KWD', '2007-05-20')).toMatchObject({ kind: 'peg', tier: 'A' });
		expect(find('KWD', '2007-06-16')).toBeUndefined();
		// The ECB's central rate, in place of a wrong one.
		expect(find('SKK', '2008-05-29')).toMatchObject({ rate: 30.126, against: 'EUR', tier: 'A' });
		expect(find('SKK', '2008-05-28')).toBeUndefined();
		// Ukraine confirmed a float in February 2000; it devalued nothing.
		expect(find('UAH', '2000-02-22')).toMatchObject({ kind: 'float' });
		expect(find('UAH', '2000-02-22')!.rate).toBeUndefined();
		expect(CURRENCY_EVENTS.filter((e) => e.currency === 'UAH' && e.date === '2000')).toEqual([]);
	});

	it('are in date order, each once, each quoted from a source', () => {
		const dates = CURRENCY_EVENTS.map((e) => e.date);
		expect(dates).toEqual([...dates].sort());
		const keys = CURRENCY_EVENTS.map((e) => `${e.currency} ${e.date} ${e.kind}`);
		expect(new Set(keys).size).toBe(keys.length);
		for (const e of CURRENCY_EVENTS)
			expect(e.citation && e.url, `${e.currency} ${e.date}`).toBeTruthy();
	});

	it('dates events from central banks’ own accounts and laws (R-100, R-113)', () => {
		expect(find('HKD', '1973-02-14')).toMatchObject({ rate: 5.085, against: 'USD', tier: 'A' });
		expect(find('HKD', '1973-02-14')!.text).toMatch(/US dollar was devalued/);
		expect(find('JPY', '1949-04-25')).toMatchObject({ rate: 360, against: 'USD', tier: 'A' });
		expect(find('USD', '1934-01-31')).toMatchObject({ rate: 35, against: 'XAU', tier: 'A' });
		expect(find('GBP', '1925-04-28')!.rate).toBeCloseTo(4.24773, 5);
		expect(find('AUD', '1974-09-25')).toMatchObject({ kind: 'devaluation', tier: 'A' });
		expect(find('SEK', '1977')).toBeUndefined();
		for (const [c, d] of [
			['SEK', '1977-08-29'],
			['NOK', '1978-02-13'],
			['DKK', '1933-01-31'],
			['NGN', '2015-02-18']
		] as const)
			expect(find(c, d)).toMatchObject({ kind: 'devaluation', tier: 'A' });
		expect(find('VND', '2009-11-26')).toMatchObject({ rate: 17_961, tier: 'B' });
		expect(find('CRC', '2006-10-17')).toMatchObject({ kind: 'peg', tier: 'B' });
		for (const [c, d, kind, tier] of [
			['NOK', '1931-09-27', 'inconvertible', 'A'],
			['SEK', '1931-09-27', 'inconvertible', 'A'],
			['X-AUP', '1925-04-28', 'peg', 'B'],
			['X-ZAP', '1925-07-01', 'peg', 'A'],
			['ZAR', '1974-06-24', 'float', 'A'],
			['BWP', '2004-02-05', 'devaluation', 'B'],
			['BWP', '2005-05-29', 'devaluation', 'B']
		] as const)
			expect(find(c, d)).toMatchObject({ kind, tier });
		expect(find('TRL', '1958')).toMatchObject({ rate: 9, against: 'USD', tier: 'B' });
		for (const [c, year, d, kind, tier] of [
			['ATS', '1976', '1976-07-13', 'peg', 'A'],
			['SAR', '1986', '1986-06-01', 'devaluation', 'B'],
			['GHC', '1990', '1990-04-27', 'float', 'B'],
			['ZMK', '1971', '1971-12-06', 'peg', 'B'],
			['CLP', '1979', '1979-06-30', 'peg', 'B'],
			['IRR', '1975', '1975-02-12', 'peg', 'B']
		] as const) {
			expect(find(c, d), c).toMatchObject({ kind, tier });
			expect(find(c, year), c).toBeUndefined();
		}
		// Ghana left the peg in June 1978 and fixed a new rate in August.
		expect(find('GHC', '1978-06-19')).toMatchObject({ kind: 'float', tier: 'B' });
		expect(find('GHC', '1978-08-25')).toMatchObject({ rate: 2.75, against: 'USD', tier: 'B' });
	});
});
