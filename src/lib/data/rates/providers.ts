/**
 * Current-rate providers (docs/spec.md §6.5). All send `access-control-allow-origin: *`, so the
 * browser calls them directly. No proxy, key or scheduled job is involved.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { Source } from '#lib/domain/types.js';
import type { ProviderRates } from './merge.js';

type Fetch = typeof fetch;

export interface ProviderOptions {
	/** Extra request headers (the build script sends a user agent; browsers can't). */
	headers?: Record<string, string>;
	timeoutMs?: number;
}

export const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates?base=USD';

/** Primary first, then the mirror the author asks clients to fall back to. */
export const FAWAZAHMED0_URLS = [
	'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
	'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json'
] as const;

export const FRANKFURTER: Source = {
	id: 'frankfurter',
	name: 'Frankfurter (central bank blend)',
	url: 'https://frankfurter.dev/',
	license: 'Free incl. commercial use; per-provider terms',
	ref: {
		type: 'software',
		author: 'Frankfurter',
		title: 'Frankfurter: Exchange rates API',
		detail: 'v2',
		url: 'https://frankfurter.dev/'
	}
};

export const FAWAZAHMED0: Source = {
	id: 'fawazahmed0',
	name: 'fawazahmed0/exchange-api',
	url: 'https://github.com/fawazahmed0/exchange-api',
	license: 'CC0-1.0',
	ref: {
		type: 'software',
		author: 'Ahmed, F.',
		title: 'exchange-api',
		container: 'GitHub',
		url: 'https://github.com/fawazahmed0/exchange-api'
	}
};

async function getJson<T>(fetch: Fetch, url: string, opts: ProviderOptions): Promise<T> {
	const res = await fetch(url, {
		headers: { accept: 'application/json', ...opts.headers },
		signal: AbortSignal.timeout(opts.timeoutMs ?? 10_000)
	});
	if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
	return (await res.json()) as T;
}

export async function fromFrankfurter(
	fetch: Fetch,
	opts: ProviderOptions = {}
): Promise<ProviderRates> {
	const rows = await getJson<{ date: string; base: string; quote: string; rate: number }[]>(
		fetch,
		FRANKFURTER_URL,
		opts
	);
	return {
		source: FRANKFURTER,
		tier: 'A',
		rates: new Map(rows.map((r) => [r.quote.toUpperCase(), { perUsd: r.rate, date: r.date }]))
	};
}

/** This source still quoted the Syrian pound of before 2026, 100 to the new one, in December 2026. */
const newSyrianPounds = (perUsd: number) => (perUsd > 2000 ? perUsd / 100 : perUsd);

export async function fromFawazahmed0(
	fetch: Fetch,
	opts: ProviderOptions = {}
): Promise<ProviderRates> {
	let lastError: unknown;
	for (const url of FAWAZAHMED0_URLS) {
		try {
			const data = await getJson<{ date: string; usd: Record<string, number> }>(fetch, url, opts);
			return {
				source: FAWAZAHMED0,
				tier: 'B',
				rates: new Map(
					Object.entries(data.usd).map(([k, v]) => [
						k.toUpperCase(),
						{ perUsd: k === 'syp' ? newSyrianPounds(v) : v, date: data.date }
					])
				)
			};
		} catch (e) {
			lastError = e;
		}
	}
	throw lastError;
}

/**
 * Sudan's parallel market (R-008): the providers above quote only the official rate, which in
 * December 2026 was a twentieth of what a dollar cost. Only SDG is taken.
 */
export const RATE_SUDAN_URL = 'https://www.ratesudan.com/api/v1/rates';

export const RATE_SUDAN: Source = {
	id: 'rate-sudan-parallel-usd',
	name: 'Rate Sudan (indicative parallel USD)',
	url: 'https://www.ratesudan.com/en/data',
	license: 'CC BY 4.0',
	ref: {
		type: 'dataset',
		author: 'Rate Sudan',
		title: 'Sudanese pound exchange rates: parallel market',
		url: 'https://www.ratesudan.com/en/data'
	}
};

export const RATE_SUDAN_NOTE =
	'Indicative parallel-market midpoint, derived from the published buy and sell quotes.';

/** A quote older than this many days, or dated after today, isn't used. */
export const RATE_SUDAN_MAX_AGE_DAYS = 3;

export async function fromRateSudan(
	fetch: Fetch,
	today: string,
	opts: ProviderOptions = {}
): Promise<ProviderRates> {
	const data = await getJson<{
		rates?: { parallel?: { USD?: { date?: unknown; buy?: unknown; sell?: unknown } } };
	}>(fetch, RATE_SUDAN_URL, opts);
	const q = data.rates?.parallel?.USD;
	const { date, buy, sell } = q ?? {};
	if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date))
		throw new Error('Rate Sudan: no valid date');
	if (typeof buy !== 'number' || typeof sell !== 'number' || !(buy > 0) || !(sell >= buy))
		throw new Error('Rate Sudan: missing or crossed quotes');
	let age: number;
	try {
		age = daysBetween(date, today);
	} catch {
		throw new Error('Rate Sudan: no valid date');
	}
	if (age < 0 || age > RATE_SUDAN_MAX_AGE_DAYS) throw new Error(`Rate Sudan: quote of ${date}`);
	return {
		source: RATE_SUDAN,
		tier: 'C',
		market: true,
		note: RATE_SUDAN_NOTE,
		rates: new Map([['SDG', { perUsd: (buy + sell) / 2, date }]])
	};
}
