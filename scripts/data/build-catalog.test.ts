import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Currency } from '../../src/lib/domain/types.js';
import {
	assignSubregions,
	infoboxSymbol,
	leadSign,
	localSymbol,
	preferredSign,
	territoryNotation,
	wikidataSymbol
} from './build-catalog.js';
import { EXTRA_PERIODS } from './lineage.js';

describe('currency symbols', () => {
	it('takes CLDR’s symbol in the issuer’s own language, narrow first', () => {
		expect(localSymbol('CHF', ['CH'])).toBe('Fr.');
		expect(localSymbol('BGN', ['BG'])).toBe('лв.');
		// Direction marks dropped (CLDR ends Arabic symbols with U+200F).
		expect(localSymbol('AED', ['AE'])).toBe('د.إ.');
		// Cape Verde's is an invisible placeholder: none.
		expect(localSymbol('CVE', ['CV'])).toBeUndefined();
	});

	it('prefers Wikidata’s symbol for every language, then the issuer’s language', () => {
		const list = [
			{ symbol: 'дин', lang: 'sr' },
			{ symbol: 'din', lang: 'mul' }
		];
		expect(wikidataSymbol('RSD', ['RS'], list)).toBe('din');
		expect(wikidataSymbol('RSD', ['RS'], list.slice(0, 1))).toBe('дин');
		// Signs too new for fonts, and the code itself, are skipped.
		expect(
			wikidataSymbol(
				'AED',
				['AE'],
				[
					{ symbol: '⃃', lang: 'mul' },
					{ symbol: 'AED', lang: 'mul' },
					{ symbol: 'DH', lang: 'mul' }
				]
			)
		).toBe('DH');
	});

	it('reads a single short symbol from an infobox', () => {
		expect(infoboxSymbol('AZM', '[[Azerbaijani manat sign|₼]]')).toBe('₼');
		expect(infoboxSymbol('RUB', '{{big|₽}}')).toBe('₽');
		expect(infoboxSymbol('MZE', '?')).toBeUndefined();
		expect(infoboxSymbol('ILR', '[[File:Old Sheqel sign.svg|28px]]')).toBeUndefined();
		expect(infoboxSymbol('TRL', 'TL, [[Turkish lira sign|₺]]')).toBeUndefined();
	});
});

describe('home notation', () => {
	it('gives the side a sign is seen on, also from right-to-left patterns', () => {
		const left = { position: 'before', space: true };
		for (const [t, code] of [
			['SA', 'SAR'],
			['KW', 'KWD'],
			['IL', 'ILS'],
			['IR', 'IRR']
		] as const)
			expect(territoryNotation(t, code), t).toEqual(left);
		expect(territoryNotation('SE', 'SEK')).toEqual({ position: 'after', space: true });
		expect(territoryNotation('US', 'USD')).toEqual({ position: 'before' });
	});
});

describe('signs named by Wikipedia leads', () => {
	it('reads the first form of the sign a lead names', () => {
		expect(leadSign('The Yemeni rial (sign: ﷼; code: YER) is the currency')).toBe('﷼');
		expect(leadSign('The afghani (sign: ؋ or Af (plural: Afs) code: AFN)')).toBe('؋');
		expect(leadSign('The rupee (symbol: रु; code: NPR)')).toBe('रु');
		// A sign too new for fonts is left to the sign font.
		expect(leadSign('The Saudi riyal (symbol: ⃁; code: SAR)')).toBeUndefined();
	});

	it('prefers a dedicated sign or the issuer’s script over an abbreviation', () => {
		expect(preferredSign('ریال', '﷼')).toEqual({ symbol: '﷼', source: 'wikipedia' });
		expect(preferredSign('Rs', 'रु')).toEqual({ symbol: 'रु', source: 'wikipedia' });
		expect(preferredSign('Rs', '₨')).toEqual({ symbol: '₨', source: 'wikipedia' });
		// A sign already, or a lead naming only letters: unchanged.
		expect(preferredSign('₹', 'Rs')).toBeUndefined();
		expect(preferredSign('kr', 'kr.')).toBeUndefined();
	});
});

describe('the countries a currency is listed under', () => {
	const { currencies } = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as {
		currencies: Currency[];
	};
	const issuers = (id: string) => currencies.find((c) => c.id === id)?.issuers;

	it('include Guinea and Mauritania for the CFA franc they left in 1960 and 1973', () => {
		expect(issuers('XOF')).toEqual(expect.arrayContaining(['GN', 'MR']));
	});

	it('include every country given years of use that CLDR lacks', () => {
		const missing = EXTRA_PERIODS.filter((p) => !issuers(p.id)?.includes(p.area));
		expect(missing).toEqual([]);
	});
});

it('names the region of Chad and Angola Central Africa, not UN M49’s Middle Africa', () => {
	const currencies = [
		{ id: 'AOA', issuers: ['AO'] },
		{ id: 'XAF', issuers: ['CM', 'CF', 'CG', 'GA', 'GQ', 'TD'] },
		{ id: 'BWP', issuers: ['BW'] }
	] as Currency[];
	assignSubregions(currencies);
	expect(currencies.map((c) => c.subregion)).toEqual([
		{ code: '017', name: 'Central Africa' },
		{ code: '017', name: 'Central Africa' },
		{ code: '018', name: 'Southern Africa' }
	]);
});
