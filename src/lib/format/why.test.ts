import { describe, expect, it } from 'vitest';
import type { ConversionResult, LineageLink, Step } from '#lib/domain/types.js';
import { clauseFor, rangesAt, resultSummary, stepReasons, type WhyContext } from './why.js';

const ctx: WhyContext = {
	sourceName: (id) =>
		({ 'bis-fx': 'BIS, US dollar exchange rates (WS_XRU)', wikipedia: 'Wikipedia' })[id] ?? id,
	economyName: (id) => ({ US: 'United States' })[id] ?? id
};

const link = (from: string, to: string): LineageLink => ({
	from,
	to,
	date: '1990',
	ratio: 1000,
	tier: 'B',
	source: 'wikipedia',
	citation: `Wikipedia, “${to}”`
});
const redenominate = (from: string, to: string): Step => ({
	operation: 'redenominate',
	from,
	to,
	rate: 1000,
	link: link(to, from),
	tier: 'B'
});

describe('clauseFor', () => {
	it('keeps the clause about the tier', () => {
		const note =
			'B before 1960 (back data). C for official rates under exchange controls; D in years when prices more than doubled.';
		expect(clauseFor(note, 'B')).toBe('B before 1960 (back data).');
		expect(clauseFor(note, 'D')).toBe('D in years when prices more than doubled.');
		expect(clauseFor('Only some years.', 'C')).toBe('Only some years.');
	});
});

describe('stepReasons', () => {
	it('names the inputs at the step’s tier, with their years and notes', () => {
		const step: Step = {
			operation: 'fx',
			from: 'BRZ',
			to: 'USD',
			rate: 1,
			period: { year: 1948 },
			sources: ['bis-fx'],
			basis: [
				{
					series: 'fx',
					key: 'BRZ',
					from: 1948,
					to: 1948,
					source: 'bis-fx',
					tier: 'B',
					note: 'Converted.'
				}
			],
			tier: 'B'
		};
		expect(stepReasons(step, ctx)).toEqual([
			expect.objectContaining({ text: 'BRZ exchange rate, 1948: BIS, US dollar exchange rates' })
		]);
		expect(stepReasons(step, ctx)[0]!.detail).toMatch(/^Converted\./);
	});
});

describe('resultSummary', () => {
	it('groups a run of changeovers into one line, in conversion order', () => {
		const r: ConversionResult = {
			ok: true,
			amount: 1,
			factor: 1,
			tier: 'B',
			steps: [redenominate('BRL', 'BRR'), redenominate('BRR', 'BRE'), redenominate('BRE', 'BRN')]
		};
		expect(resultSummary(r, ctx)).toEqual([
			{ text: '3 changeover ratios (BRL → BRR → BRE → BRN): Wikipedia' }
		]);
	});
});

describe('rangesAt', () => {
	it('joins consecutive years with the same reasons', () => {
		const why = [{ text: 'x' }];
		const other = [{ text: 'y' }];
		expect(
			rangesAt('C', 1900, ['C', 'C', 'A', 'C', 'C'], [why, why, undefined, why, other])
		).toEqual([
			{ from: 1900, to: 1901, reasons: why },
			{ from: 1903, to: 1903, reasons: why },
			{ from: 1904, to: 1904, reasons: other }
		]);
	});
});
