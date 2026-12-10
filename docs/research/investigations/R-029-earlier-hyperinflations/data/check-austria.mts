// Run with pnpm exec tsx from the repository root. Production files are read-only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
	episodesOf,
	highYears,
	peakOf,
	rateMonth,
	scalePrices,
	yearMean
} from '../../../../../scripts/data/monthly.ts';
import { AUSTRIA_CPI } from '../../../../../scripts/data/sources/oenb-cpi.ts';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { pointAt } from '../../../../../src/lib/domain/history.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import { monthNumber, periodOf } from '../../../../../src/lib/domain/period.ts';
import type {
	Catalog,
	History,
	Monthly,
	MonthlySeries,
	RateSnapshot,
	Tier
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const catalog = read<Catalog>('static/data/core/catalog.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const input = readFileSync(new URL('older-episode-months.csv', import.meta.url), 'utf8')
	.trim()
	.split('\n');
const observations = input.slice(1).map((line) => {
	// The first eleven fields are unquoted scalars. Later locators can contain commas.
	const [, date, , , , raw, , , , cents] = line.split(',', 11);
	const { year, month } = periodOf(date!);
	return {
		date: date!,
		month: monthNumber(year, month!),
		price: Number(raw),
		cents: Number(cents) || undefined
	};
});

const annual = history.cpi.AT!;
const annualPoints = new Map(
	annual.values.flatMap((_, i) => {
		const year = annual.start + i;
		const point = pointAt(annual, year);
		return point
			? [
					[
						year,
						{ value: point.value, tier: point.tier, source: history.sources[point.source]!.id }
					] as const
				]
			: [];
	})
);
const priceSource = {
	id: 'hubmann-jobst-maier-v1-trial',
	name: 'Austrian historical CPI replication',
	url: 'https://doi.org/10.15456/vswg.2020009.155049'
};
const fxSource = {
	id: 'fed-bulletin-1928-trial',
	name: 'Federal Reserve Bulletin, January 1928',
	url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1920s/frb_011928.pdf#page=61'
};
const candidate = {
	source: priceSource.id,
	values: new Map(observations.map((p) => [p.month, p.price])),
	tier: () => 'B' as const
};
const observed = { economy: 'AT', from: 1921, to: 1924 };
const scaled = scalePrices(observed, annualPoints, [candidate]);
assert.ok(scaled);
assert.equal(scaled.points.size, 48);
const scaledValues = new Map([...scaled.points].map(([month, p]) => [month, p.value]));
for (const year of [1921, 1922, 1923, 1924]) {
	assert.ok(Math.abs(yearMean(scaledValues, year)! - annualPoints.get(year)!.value) < 1e-12);
}
// The builder detects episodes before rounding the output. The source's exact 1916 ratio is 2.
const episodePoints = new Map(
	[...annualPoints].map(([year, point]) => [
		year,
		{ ...point, value: AUSTRIA_CPI[year] ?? point.value }
	])
);
const affectedEpisodes = (extra: number[]) =>
	episodesOf(
		'AT',
		new Set([...highYears(episodePoints, [candidate]), ...extra]),
		episodePoints
	).filter((episode) => episode.from <= 1924 && episode.to >= 1921);
console.log(scaled.report, 'peak', peakOf(scaled.points));
console.log(
	'Detected episode with candidate',
	affectedEpisodes([]),
	'and curated window',
	affectedEpisodes([1921, 1922, 1923, 1924])
);

const trial = structuredClone(monthly);
const priceIndex = trial.sources.push(priceSource) - 1;
const fxIndex = trial.sources.push(fxSource) - 1;
function append(
	series: MonthlySeries,
	value: number | null,
	source: number,
	tier: Tier,
	note?: string
) {
	const index = series.values.push(value) - 1;
	if (value === null) return;
	const key = note ? trial.notes.push(note) - 1 : undefined;
	series.segments.push(
		key === undefined ? [index, index, source, tier] : [index, index, source, tier, key]
	);
}

const cpi: MonthlySeries = { start: '1921-01', values: [], segments: [] };
const fx: MonthlySeries = { start: '1921-01', values: [], segments: [] };
for (const row of observations) {
	const price = scaled.points.get(row.month)!;
	append(cpi, price.value, priceIndex, price.tier, price.note);
	const previous = candidate.values.get(row.month - 1);
	const rate = rateMonth(
		{
			tier: 'B' as Tier,
			note: 'New York noon cable buying rate, printed monthly mean of cents per krone inverted.'
		},
		previous === undefined ? 1 : row.price / previous
	);
	append(fx, row.cents ? 100 / row.cents : null, fxIndex, rate.tier, rate.note);
}
trial.cpi.AT = cpi;
trial.fx['X-ATK'] = fx;

function run(from: string, start: string, to: string, end: string, data: Monthly) {
	const result = convert(
		{
			amount: 100,
			from: { currency: from, pin: periodOf(start) },
			to: { currency: to, pin: periodOf(end) },
			method: 'itc'
		},
		{ snapshot, history, monthly: data, lineage }
	);
	return result.ok ? { amount: result.amount, tier: result.tier } : { reason: result.reason };
}
const examples = [
	['X-ATK', '1922-08', 'X-ATK', '1922-09'],
	['USD', '1922-08', 'X-ATK', '1922-08'],
	['USD', '1922-09', 'X-ATK', '1922-09'],
	['USD', '1921-01', 'X-ATK', '1921-01'],
	['X-ATK', '1922-08', 'X-ATC', '1925'],
	['X-ATK', '1922', 'X-ATC', '1925'],
	['USD', '1924', 'X-ATK', '1924']
] as const;
for (const [from, start, to, end] of examples) {
	const before = run(from, start, to, end, monthly);
	const after = run(from, start, to, end, trial);
	if (start.length === 4 && end.length === 4) assert.deepEqual(after, before);
	console.log([from, start, to, end].join(' '), before, after);
}
