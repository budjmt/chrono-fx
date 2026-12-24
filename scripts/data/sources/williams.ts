/**
 * Argentina's paper peso while it floated: the yearly average premium on gold, in percent, from
 * J. H. Williams, "Argentine International Trade under Inconvertible Paper Money, 1880–1900"
 * (Harvard University Press, 1920), who averaged the statistical office's monthly figures. 1885–91 are
 * on p. 62 and 1890–95 on p. 139; 1894–98 are on p. 156. The years in two tables agree.
 */
const PREMIUM: Record<number, number> = {
	...{ 1885: 37, 1886: 39, 1887: 35, 1888: 48, 1889: 91, 1890: 151, 1891: 287 },
	...{ 1892: 232, 1893: 224, 1894: 257, 1895: 244, 1896: 196, 1897: 191, 1898: 158 }
};

/** Gold pesos (1.451613 g fine) per US dollar (1.504632 g). */
const GOLD_PESOS_PER_DOLLAR = 1.504632 / 1.451613;

/**
 * 1881–84, before the premium series (R-030, the user's choice, 2026-12-13): the gold peso's mint
 * parity. The paper was convertible into gold at par from mid-1883 to January 1885 (Williams
 * pp. 35 and 49), so B; in 1881–82 the old notes, 25 to a gold peso, were still in use, so C.
 */
const PARITY_YEARS = [
	{
		year: 1881,
		tier: 'C' as const,
		note: 'The peso was defined in gold in 1881, but the notes in use until mid-1883 were the old ones, 25 to a gold peso (Williams 1920, p. 34): the gold peso’s mint parity, 1.0365 to the dollar.'
	},
	{
		year: 1882,
		tier: 'C' as const,
		note: 'The notes in use until mid-1883 were the old ones, 25 to a gold peso (Williams 1920, p. 34): the gold peso’s mint parity, 1.0365 to the dollar.'
	},
	...[1883, 1884].map((year) => ({
		year,
		tier: 'B' as const,
		note: `The paper peso was convertible into gold at par from mid-1883 to January 1885 (Williams 1920, pp. 35 and 49): the gold peso’s mint parity, 1.0365 to the dollar.${year === 1883 ? ' London’s rate for 1883, about 49.46 pence (Agote 1887, p. 346), is 4% above that parity: it fits the older peso fuerte of Law 733 of 1875 (1.5 g of fine gold, 49.16 pence), not this peso (an inference).' : ''}`
	}))
].map((p) => ({
	id: 'ARM',
	to: 'USD',
	ratio: GOLD_PESOS_PER_DOLLAR,
	source: 'williams-1920' as const,
	...p
}));

export const ARGENTINA_FX = [
	...PARITY_YEARS,
	...Object.entries(PREMIUM).map(([year, premium]) => ({
		id: 'ARM',
		to: 'USD',
		year: Number(year),
		ratio: GOLD_PESOS_PER_DOLLAR * (1 + premium / 100),
		source: 'williams-1920' as const,
		tier: 'B' as const,
		note: `Worked out from the average premium on gold that year, ${premium}%: so many more paper pesos than gold ones, of which 1.0365 were a dollar (Williams 1920).`
	}))
];
