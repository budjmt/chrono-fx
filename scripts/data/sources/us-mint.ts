/**
 * Currencies that were silver coins, from what silver was worth: the US Mint's yearly value of the
 * silver dollar's 371¼ grains (24.0566 g) at the average price of silver, in gold dollars (Annual
 * Report of the Director of the Mint for 1912, table 17, p. 102; read from the page image). It is applied
 * through the pound, which was gold throughout, because US dollars were paper from 1862 to 1878.
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { book, citeText, dargent2021, wiki, type Citation } from '../cite.js';

/** The first year of `DOLLAR`. */
export const FROM = 1837;
/** The silver dollar's silver, in gold dollars, each year from `FROM`. */
export const DOLLAR = [
	...[1.009, 1.008, 1.023, 1.023, 1.018, 1.007, 1.003, 1.008, 1.004, 1.005, 1.011, 1.008, 1.013],
	...[1.018, 1.034, 1.025, 1.042, 1.042, 1.039, 1.039, 1.046, 1.039, 1.052, 1.045, 1.031, 1.041],
	...[1.04, 1.04, 1.035, 1.036, 1.027, 1.025, 1.024, 1.027, 1.025, 1.022, 1.00368, 0.98909],
	...[0.96086, 0.90039, 0.92958, 0.89222, 0.86928, 0.88564, 0.87575, 0.87833, 0.85754, 0.85904],
	...[0.82379, 0.76931, 0.75755, 0.72683, 0.72325, 0.80927, 0.76416, 0.67401, 0.60351, 0.49097],
	...[0.50587, 0.52257, 0.46745, 0.4564, 0.46525, 0.47958, 0.46093, 0.40835, 0.4196, 0.44763],
	...[0.472, 0.52353, 0.51164, 0.41371, 0.40234, 0.41825, 0.41709]
];
/**
 * The same, 1912–1920, from the report for 1921 (p. 138, read from the page image). Used only for the
 * currency below: `DOLLAR` also prices silver elsewhere, which has its own prices for these years.
 */
const LATER: Record<number, number> = {
	1912: 0.47543,
	1913: 0.4676,
	1914: 0.4278,
	1915: 0.40135,
	1919: 0.86692,
	1920: 0.78844
};
export const DOLLAR_GRAMS = 24.0566;
export const GOLD_DOLLARS_PER_POUND = 4.8665;

const COINS: {
	id: CurrencyId;
	years: [number, number][];
	/** Pure silver in one unit. */
	grams: number;
	/** C unless given. */
	tier?: Tier;
	/** Added to the note. */
	more?: string;
	cite: Citation;
}[] = [
	{
		id: 'MXP',
		years: [
			[1858, 1885],
			[1888, 1898]
		],
		grams: 24.44,
		cite: wiki(
			'Mexican peso',
			'The post-independence silver peso contained 27.07 grams of 90.3% fine silver (24.44 g fine)'
		)
	},
	{
		// Clio Infra's yen, to the pound, is 2–6% stronger than this silver parity in 1871–1896; it has
		// no 1872, which this fills (R-030).
		id: 'JPY',
		years: [[1872, 1872]],
		grams: 24.26,
		cite: wiki(
			'Japanese yen',
			'with the yen defined as 1.5 g (0.048 troy ounces) of gold, or 24.26 g (0.780 troy ounces) of silver'
		)
	},
	{
		// Peru's silver sol, in 1881 only: no market rate was found between March 1880 and 1882 (R-136).
		id: 'PES',
		years: [[1881, 1881]],
		grams: 22.5,
		cite: dargent2021(110, 'Su peso será de 25 gramos')
	},
	{
		id: 'ECS',
		years: [[1884, 1898]],
		grams: 22.5,
		cite: wiki('Ecuadorian sucre', 'The sucre was tied to 22.5 g of fine silver')
	},
	{
		// Colombia's silver peso of 0.900, where Mejía and Parra-Montoya's yearly rates stop (R-014). Against theirs for
		// 1893–99 this method is at most 9% out, and level on average.
		id: 'COP',
		years: [[1900, 1904]],
		grams: 22.5,
		tier: 'D',
		more: 'Inland, everyday money was paper, listed separately. The same method is within 9% of the published rates for 1893–99.',
		cite: book('sanchez-1994', 3, [
			'El sistema establecía una pureza de 0,900 y equivalencias métricas',
			'que el peso fuera igual a 5 francos'
		])
	},
	{
		id: 'HKD',
		years: [[1895, 1911]],
		grams: 24.44,
		cite: wiki(
			'Hong Kong dollar',
			'of the same value and similar likeness to their Spanish/Mexican counterparts'
		)
	}
];

export const SILVER_FX = COINS.flatMap(({ id, years, grams, tier = 'C', more = '', cite }) =>
	years.flatMap(([from, to]) =>
		Array.from({ length: to - from + 1 }, (_, i) => {
			const year = from + i;
			const dollar = DOLLAR[year - FROM];
			if (!dollar) throw new Error(`US Mint: no silver value for ${year}`);
			return {
				id,
				to: 'GBP',
				year,
				ratio: GOLD_DOLLARS_PER_POUND / ((dollar * grams) / DOLLAR_GRAMS),
				source: 'us-mint-1912' as const,
				tier: tier as Tier,
				note: `Worked out from the silver in it, ${grams} g, at the year’s average price of silver (US Mint), and the pound’s rate to the dollar.${year >= 1862 && year <= 1878 ? ' These are paper dollars, which weren’t exchanged for gold from 1862 to 1878.' : ''}${more && ` ${more}`} ${citeText(cite)}`
			};
		})
	)
);

/**
 * Hong Kong's dollar in the years between the table of 1912 and the Federal Reserve's rates (1916–18
 * and from June 1921). Straight to the US dollar, as the pound left gold in the war. In 1916–18 the
 * same sum is 5% and 10% above the market's rate and 2% below it, so the two later years are D.
 */
export const HONG_KONG_FX = Object.entries(LATER).map(([y, dollar]) => {
	const year = Number(y);
	const late = year > 1915;
	return {
		id: 'HKD',
		to: 'USD',
		year,
		ratio: 1 / ((dollar * 24.44) / DOLLAR_GRAMS),
		source: 'us-mint-1921' as const,
		tier: (late ? 'D' : 'C') as Tier,
		note: `Worked out from the silver in it, 24.44 g, at the year’s average price of silver (US Mint).${late ? ' No market rate was found. In 1916–18 the same sum was up to 10% from the market’s rate.' : ''} ${citeText(COINS.find((c) => c.id === 'HKD')!.cite)}`
	};
});
/** For `pnpm data:citations`. */
export const SILVER_CITES = COINS.map(({ id, cite }) => ({ label: `us-mint ${id}`, cite }));
