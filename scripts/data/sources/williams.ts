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

export const ARGENTINA_FX = Object.entries(PREMIUM).map(([year, premium]) => ({
	id: 'ARM',
	to: 'USD',
	year: Number(year),
	ratio: GOLD_PESOS_PER_DOLLAR * (1 + premium / 100),
	source: 'williams-1920' as const,
	tier: 'B' as const,
	note: `Worked out from the average premium on gold that year, ${premium}%: so many more paper pesos than gold ones, of which 1.0365 were a dollar (Williams 1920).`
}));
