/** A digital asset's prices in short, for its page only: apart from assets.ts, which the first page needs. */
import { mean, numberOf, type AssetSeries } from './assets.js';
import { dayNumber } from './period.js';

/** A close and its day. */
export interface DatedClose {
	date: string;
	usd: number;
}

export interface YearOfCloses {
	year: number;
	lowest: number;
	highest: number;
	/** The mean of every day's close; none for a year that lacks one of its days. */
	average?: number;
}

/** What an asset's page says of its price: the first, highest and last closes, and each year's. */
export interface PriceStory {
	first: DatedClose;
	/** The day of the highest close, the first of equals. */
	highest: DatedClose;
	/** The lowest close since `first`, the first of equals. */
	lowest: DatedClose;
	last: DatedClose;
	years: YearOfCloses[];
}

export function priceStory(s: AssetSeries): PriceStory | undefined {
	const first = numberOf(s.start);
	const closes = s.values.flatMap((usd, i): DatedClose[] =>
		usd == null
			? []
			: [{ date: new Date((first + i) * 86_400_000).toISOString().slice(0, 10), usd }]
	);
	if (!closes.length) return undefined;
	const years = [...Map.groupBy(closes, (c) => Number(c.date.slice(0, 4)))].map(
		([year, list]): YearOfCloses => {
			const average = mean(s, dayNumber(year, 1, 1), dayNumber(year, 12, 31));
			return {
				year,
				lowest: list.reduce((a, c) => Math.min(a, c.usd), Infinity),
				highest: list.reduce((a, c) => Math.max(a, c.usd), 0),
				...(average === undefined ? {} : { average })
			};
		}
	);
	return {
		first: closes[0]!,
		highest: closes.reduce((a, c) => (c.usd > a.usd ? c : a)),
		lowest: closes.reduce((a, c) => (c.usd < a.usd ? c : a)),
		last: closes.at(-1)!,
		years
	};
}
