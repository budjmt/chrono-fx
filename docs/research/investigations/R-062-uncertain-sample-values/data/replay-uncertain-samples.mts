// From the repository root: pnpm exec tsx <this file> > uncertain-samples.csv.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const audit = readFileSync('docs/currency-audit-report.md', 'utf8');
const section = audit.split('### Uncertain (38)')[1]?.split('\n## Symbols in real use')[0];
assert.ok(section);
const samples = [...section.matchAll(/^\| ([A-Z-]+) (\d{4})\s*\| ([^|]+)\| ([^|]+)\| /gm)];
assert.equal(samples.length, 38);
const quotes = (value: string | number) => '"' + String(value).replaceAll('"', '""') + '"';
const followUp: Record<string, string> = {
	'BAD 1993': 'two peg changes and an end-year lead; R-028 needs the primary orders',
	'BHD 1965': 'October issue parity implies 0.47619 BHD per USD from introduction',
	'DKK 1874':
		'legal gold coins documented before the accounting change; separate gold parity from paper FX',
	'SUR 1991': '12 Soviet auction/interbank readings; mean of published months is 59.0125',
	'ZWR 2008':
		'annual route missing; R-026 records monthly sources and the unresolved November–January join',
	'IRR 1992':
		'current alternative factor 600 versus audit official 65.567841; differing definitions'
};
console.log(
	'currency,year,usd,method,audit_result,audit_recalculation,current_amount,tier,current_reason,chain,source_ids,disposition,source_check'
);
for (const [, currency, date, oldText, oldVerification] of samples) {
	const pin = { year: Number(date) };
	const result = convert(
		{ amount: 1, from: { currency: 'USD', pin }, to: { currency: currency!, pin }, method: 'itc' },
		{ history, snapshot, lineage }
	);
	const lineageSteps = result.ok
		? result.steps.map((step) =>
				step.operation === 'identity'
					? step.currency
					: 'from' in step && 'to' in step
						? `${step.from} → ${step.to}`
						: step.operation
			)
		: [];
	const sources = result.ok
		? [
				...new Set(
					result.steps.flatMap((step) =>
						step.operation === 'fx' ? step.sources : 'source' in step ? [step.source] : []
					)
				)
			]
		: [];
	console.log(
		[
			currency!,
			date!,
			1,
			'itc',
			oldText!.trim(),
			oldVerification!.trim(),
			result.ok ? result.amount : '',
			result.ok ? result.tier : '',
			result.ok ? '' : result.reason,
			lineageSteps.join(' / '),
			sources.join(' / '),
			result.ok ? 'app route available; review comparability' : 'app route unavailable',
			followUp[`${currency} ${date}`] ?? ''
		]
			.map(quotes)
			.join(',')
	);
}
