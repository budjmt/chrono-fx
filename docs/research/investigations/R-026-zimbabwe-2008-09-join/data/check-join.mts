// Run with pnpm exec tsx from the repository root. Trial index values exist only in memory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { monthPointAt, pointAt } from '../../../../../src/lib/domain/history.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import { parsePeriod } from '../../../../../src/lib/domain/period.ts';
import type {
	Catalog,
	ConversionMethod,
	ConversionResult,
	History,
	Monthly,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string): T => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const base = { history, monthly, snapshot, lineage };
const factor = (0.5201 / 0.5383) * (103.1568 / 71.9312);
const localMonths = monthly.cpi.ZW!;
const trialMonths = {
	...localMonths,
	values: [...localMonths.values],
	segments: [...localMonths.segments]
};
const illustrativeScale = 1.053729;
assert.equal(trialMonths.values[23], null);
assert.equal(trialMonths.values[24], null);
const trialSource = {
	id: 'rbz-cpi-trial',
	name: 'Reserve Bank CPI, research replay',
	url: 'https://www.rbz.co.zw/documents/mps/mpsjan2010.pdf#page=21'
};
trialMonths.values[23] = 100 * illustrativeScale;
trialMonths.values[24] = 97.7 * illustrativeScale;
trialMonths.segments.push([23, 24, monthly.sources.length, 'C']);
const trial = {
	...base,
	monthly: {
		...monthly,
		sources: [...monthly.sources, trialSource],
		cpi: { ...monthly.cpi, ZW: trialMonths }
	}
};

function run(
	ctx: typeof base,
	from: string,
	fromDate: string,
	to: string,
	toDate: string,
	method: ConversionMethod
) {
	return convert(
		{
			amount: 100,
			from: { currency: from, pin: parsePeriod(fromDate)! },
			to: { currency: to, pin: parsePeriod(toDate)! },
			method
		},
		ctx
	);
}

function show(r: ConversionResult) {
	if (!r.ok) return r;
	return {
		value: r.amount,
		tier: r.tier,
		inflation: r.steps.filter((s) => s.operation === 'inflate').map((s) => s.basis),
		fx: r.steps.filter((s) => s.operation === 'fx').map((s) => s.basis)
	};
}

for (const [from, start, to, end, method] of [
	['ZWD', '1990', 'USD', '2012', 'itc'],
	['ZWD', '1990', 'USD', '2012', 'cti'],
	['USD', '2012', 'ZWD', '1990', 'cti'],
	['ZWR', '2008-11-14', 'ZWR', '2008-11-30', 'itc'],
	['ZWR', '2008-11-30', 'ZWR', '2008-12', 'itc'],
	['ZWR', '2008-12', 'ZWR', '2009-01', 'itc'],
	['ZWR', '2008-12', 'USD', '2008-12', 'cti'],
	['ZWR', '2009-01', 'USD', '2009-01', 'cti'],
	['X-USD-ZW', '2009-01', 'X-USD-ZW', '2009-02', 'itc'],
	['X-USD-ZW', '2008-12', 'X-USD-ZW', '2009-01', 'itc']
] as const) {
	const before = show(run(base, from, start, to, end, method));
	const after = show(run(trial, from, start, to, end, method));
	console.log(from, start, to, end, method, JSON.stringify(before));
	if (JSON.stringify(before) !== JSON.stringify(after))
		console.log('unsafe trial', JSON.stringify(after));
}

const amounts = history.cpi.ZW!;
console.log({
	history: history.version,
	catalog: catalog.version,
	monthly: monthly.version,
	factor,
	storedRatio: (factor * 2.5e27) / 10.0137,
	annualThen: [2007, 2008, 2009, 2010].map((year) => [year, pointAt(amounts, year)]),
	monthlyThen: ['2008-11', '2008-12', '2009-01'].map((date) => [
		date,
		monthPointAt(localMonths, parsePeriod(date)!)
	]),
	affectedAnnual: amounts.values.slice(0, 2009 - amounts.start).filter((v) => v !== null).length,
	affectedMonthly: localMonths.values.slice(0, 24).filter((v) => v !== null).length
});
