/**
 * The World Food Programme's monthly "exchange rate (unofficial)", from its food-price files on the
 * Humanitarian Data Exchange (CC BY-IGO). For the build script only: the files are 3 to 12 MB and
 * browsers may not read them.
 *
 * The World Bank's "real time" prices on the same site have a column `exchange_rate_unofficial`
 * that is the official rate for most countries. Don't use it.
 */
import type { CurrencyId, CurrentRate } from '#lib/domain/types.js';
import { latestMonthly, monthName, WFP } from './monthly-market.js';

interface Country {
	currency: CurrencyId;
	/** The dataset's name after "wfp-food-prices-for-". */
	slug: string;
	/** The one place read, where the country's markets differ or only one is surveyed. */
	only?: { column: 'admin1' | 'market'; value: string };
	/** Where the figure is from, for the note. */
	where: (markets: number) => string;
	more?: string;
}

export const WFP_COUNTRIES: Country[] = [
	{
		currency: 'MWK',
		slug: 'malawi',
		only: { column: 'market', value: 'Lilongwe' },
		where: () => 'in Lilongwe'
	},
	{
		currency: 'YER',
		slug: 'yemen',
		only: { column: 'admin1', value: 'Aden' },
		where: () => 'in Aden',
		more: 'In Sana’a, where older notes are used, it cost 530 when last recorded, in May 2024.'
	},
	{
		currency: 'SSP',
		slug: 'south-sudan',
		where: (n) => (n > 1 ? `in South Sudan (the median of ${n} markets)` : 'in South Sudan')
	},
	{
		currency: 'SDG',
		slug: 'sudan',
		only: { column: 'market', value: 'Khartoum' },
		where: () => 'in Khartoum'
	},
	{
		currency: 'LYD',
		slug: 'libya',
		where: () => 'in Tripoli'
	}
];

const HDX = 'https://data.humdata.org';
export const wfpLookupUrl = (slug: string) =>
	`${HDX}/api/3/action/package_show?id=wfp-food-prices-for-${slug}`;

/** One line of a CSV, with quoted fields. */
export function splitCsvLine(line: string): string[] {
	const out: string[] = [];
	let field = '';
	let quoted = false;
	for (let i = 0; i < line.length; i++) {
		const c = line[i]!;
		if (quoted) {
			if (c !== '"') field += c;
			else if (line[i + 1] === '"') field += line[++i];
			else quoted = false;
		} else if (c === '"') quoted = true;
		else if (c === ',') {
			out.push(field);
			field = '';
		} else field += c;
	}
	return [...out, field];
}

const COLUMNS = [
	'date',
	'admin1',
	'market',
	'commodity',
	'pricetype',
	'currency',
	'price'
] as const;

/** The market exchange rates in a food-price file. Throws if the file isn't one. */
export function wfpRows(csv: string, country: Country): { date: string; perUsd: number }[] {
	const lines = csv.split(/\r?\n/);
	const head = splitCsvLine((lines[0] ?? '').replace(/^\uFEFF/, ''));
	const at = Object.fromEntries(COLUMNS.map((c) => [c, head.indexOf(c)])) as Record<
		(typeof COLUMNS)[number],
		number
	>;
	const absent = COLUMNS.filter((c) => at[c] < 0);
	if (absent.length) throw new Error(`no column ${absent.join(', ')}`);
	const rows = [];
	for (const line of lines.slice(1)) {
		if (!line.includes('Exchange rate (unofficial)')) continue;
		const f = splitCsvLine(line);
		if (f.length !== head.length) throw new Error('a line is cut short');
		if (f[at.commodity] !== 'Exchange rate (unofficial)' || f[at.pricetype] !== 'Retail') continue;
		if (f[at.currency] !== country.currency) throw new Error(`figures in ${f[at.currency]}`);
		if (country.only && f[at[country.only.column]] !== country.only.value) continue;
		rows.push({ date: f[at.date]!, perUsd: Number(f[at.price] || NaN) });
	}
	return rows;
}

export function wfpRate(
	csv: string,
	country: Country,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	const o = latestMonthly(wfpRows(csv, country), today, official?.perUsd);
	const figure = (n: number) => n.toLocaleString('en', { maximumFractionDigits: n < 100 ? 2 : 0 });
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: WFP.id,
		tier: 'C',
		note: [
			`What a dollar cost on the market ${country.where(o.markets)} in ${monthName(o.date)}, from the World Food Programme’s monthly survey.`,
			country.more,
			official && `The official rate was ${figure(official.perUsd)} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export interface MonthlyResult {
	rates: Record<CurrencyId, CurrentRate>;
	/** What went wrong, by currency. The download's own address is signed, so it is left out. */
	problems: string[];
}

/** Every country's figure; one that fails is left out, and the caller falls back. */
export async function fromWfp(
	fetch: typeof globalThis.fetch,
	today: string,
	official: Record<CurrencyId, CurrentRate>,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<MonthlyResult> {
	const get = async (url: string, what: string) => {
		const res = await fetch(url, {
			headers: opts.headers,
			signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
		});
		if (!res.ok) throw new Error(`${what}: HTTP ${res.status}`);
		return res;
	};
	const out: MonthlyResult = { rates: {}, problems: [] };
	for (const country of WFP_COUNTRIES) {
		try {
			const body = (await (await get(wfpLookupUrl(country.slug), 'the listing')).json()) as {
				result?: { license_id?: string; resources?: { name?: string; url?: string }[] };
			};
			const { license_id, resources } = body.result ?? {};
			if (license_id !== 'cc-by-igo') throw new Error(`its licence is now ${license_id}`);
			const url = resources?.find((r) => r.name?.endsWith('- Food Prices'))?.url;
			if (!url?.startsWith(`${HDX}/`)) throw new Error('no food-price file listed');
			const csv = await (await get(url, 'the file')).text();
			out.rates[country.currency] = wfpRate(csv, country, today, official[country.currency]);
		} catch (e) {
			out.problems.push(`${country.currency}: ${(e as Error).message}`);
		}
	}
	return out;
}
