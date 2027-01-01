import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { AssetMapData, AssetRule } from '../../src/lib/domain/asset-map.js';
import { citation, joined, rulesOf } from './build-asset-map.js';
import { checkAssetMap } from './validate-asset-map.js';

const data = JSON.parse(readFileSync('static/data/packs/asset-map.json', 'utf8')) as AssetMapData;
const row = {
	place: 'Nepal',
	named: 'virtual currencies as a group',
	status: 'Banned, even to hold',
	forbidden_or_allowed: 'Holding them is a crime.',
	from: '2024-04-12',
	to: '',
	source: 'A law',
	url: 'https://example.org',
	locator: 's. 262A',
	tier: 'B'
};

describe('the digital assets’ map', () => {
	it('is valid as built', () => expect(checkAssetMap(data)).toEqual([]));

	it('carries none of its sources’ own words', () => {
		const text = JSON.stringify({ ...data, shapes: {}, rest: '' });
		expect(text).not.toContain('"quote"');
		expect(text).not.toContain('"translation"');
	});

	it('refuses rules that clash, and one without a sentence', () => {
		const first = data.rules[0]!;
		expect(checkAssetMap({ ...data, rules: [first, { ...first, what: 'Banks' }] })).toEqual([
			expect.stringContaining('at the same time'),
			expect.stringContaining('isn’t a sentence'.replace('’', "'"))
		]);
	});

	it('reads a row, and refuses a status or place it doesn’t know', () => {
		expect(rulesOf(row)).toEqual([
			{
				place: 'NP',
				status: 'hold',
				what: 'Holding them is a crime.',
				from: '2024-04-12',
				source: 'A law, s. 262A',
				url: 'https://example.org',
				tier: 'B'
			}
		]);
		expect(() => rulesOf({ ...row, status: 'Banned' })).toThrow('no status');
		expect(() => rulesOf({ ...row, place: 'Atlantis' })).toThrow('no code');
	});

	it('cites without the notes for whoever checks a row', () => {
		expect(citation('Loi n° 2024-01, art. 58', 'Art. 58')).toBe('Loi n° 2024-01, art. 58');
		expect(citation('Loi n° 2024-01, art. 58', 'Art. 58, PDF p. 39 (scan)')).toBe(
			'Loi n° 2024-01, art. 58, PDF p. 39'
		);
		expect(citation('Assessment, p. 9', 'Page 9')).toBe('Assessment, p. 9');
		expect(citation('Law 5', 'Art. 1, 10 and 22')).toBe('Law 5, art. 1, 10 and 22');
		expect(citation('Press release', 'First paragraph; module CRA-1.1.1 (bh_cra2022.pdf)')).toBe(
			'Press release, first paragraph; module CRA-1.1.1'
		);
		expect(citation('A notice', 'The notice, one page (scan)')).toBe(
			'A notice, the notice, one page'
		);
	});

	it('joins a rule renewed the day after it ends', () => {
		const rule: AssetRule = { ...rulesOf(row)[0]!, from: '2020-01-01', to: '2020-12-31' };
		const renewed = { ...rule, from: '2021-01-01', to: '2021-12-31' };
		expect(joined([renewed, rule])).toEqual([{ ...rule, to: '2021-12-31' }]);
		expect(joined([rule, { ...renewed, status: 'legal' }])).toHaveLength(2);
	});
});
