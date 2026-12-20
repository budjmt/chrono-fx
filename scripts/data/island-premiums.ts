/**
 * The premium on Paris (%) of the banks of Martinique, Guadeloupe and Réunion, 1883–1937, mostly from the
 * yearly reports of the Commission de surveillance des banques coloniales (R-104).
 *
 * Gallica refuses automated readers: the reports were read in the user's browser, in Gallica's own text of
 * the scans, on 2026-12-18. So their passages aren't checked again when the data is built (`read`), except
 * the two the user downloaded (1893–94 and 1904–05). The figures the text garbles were read on the page images
 * on 2026-12-19: Martinique's for 1890–93, 1901–02 and 1914–15, Réunion's for 1885–86 and 1892–93. "go" for 90 and broken spacing are put right in them.
 *
 * Rates are the bank's price for bills on Paris at 90 days, and from the years marked "at sight", at sight:
 * the later reports give no other. The two differ by about a point.
 */
import { book, read, type Citation } from './cite.js';
import type { Tier } from '../../src/lib/domain/types.js';

/** A rate from a day on. `rough`: the middle of several undated rates, or carried over a year with none (C). */
export interface Step {
	from: string;
	percent: number;
	tier?: Tier;
	cite?: Citation;
}

/** A year's average of dated steps, each weighted by the days it held. */
export function stepAverage(steps: [from: string, value: number][], year: number): number {
	const [start, end] = [Date.UTC(year, 0, 1), Date.UTC(year + 1, 0, 1)];
	let sum = 0;
	steps.forEach(([from, value], i) => {
		const a = Math.max(start, Date.parse(from));
		const next = steps[i + 1];
		const b = Math.min(end, next ? Date.parse(next[0]) : Infinity);
		if (b > a) sum += value * (b - a);
	});
	return sum / (end - start);
}

/** The volumes, by the year their exercise (July to June) begins. The last two hold several exercises. */
const ARK: Record<number, string> = {
	1883: 'bpt6k5835426x',
	1884: 'bpt6k5835427b',
	1885: 'bpt6k5835428r',
	1886: 'bpt6k58354295',
	1887: 'bpt6k5835430t',
	1888: 'bpt6k58354317',
	1889: 'bpt6k5835432n',
	1890: 'bpt6k58354332',
	1891: 'bpt6k5835434g',
	1892: 'bpt6k5835435w',
	1894: 'bpt6k5832979v',
	1895: 'bpt6k5832980h',
	1896: 'bpt6k5832981x',
	1898: 'bpt6k5832982b',
	1899: 'bpt6k5832983r',
	1900: 'bpt6k5832985k',
	1901: 'bpt6k58329860',
	1902: 'bpt6k5832988t',
	1903: 'bpt6k5832990w',
	1905: 'bpt6k5832995z',
	1908: 'bpt6k1424695g',
	1921: 'bpt6k1424696w'
};
const report = (year: number, page: number | undefined, quote: string): Citation =>
	read(
		`Commission de surveillance des banques coloniales. Rapport au Président de la République sur les opérations des banques coloniales, exercice ${year}–${year + 1}${page ? `, p. ${page}` : ''}`,
		`https://gallica.bnf.fr/ark:/12148/${ARK[year] ?? (year > 1920 ? ARK[1921] : ARK[1908])}`,
		quote
	);
const at90 = (rate: string) =>
	`Le taux des mandats à 90 jours de vue sur le Comptoir d'escompte a été de ${rate}`;
/** Ceccaldi's table of 1911, by bank years, for the years whose report wasn't read. */
const CECCALDI = book('mingot-1912', 171, [
	'Nous reproduisons ici le tableau des taux du change',
	'EXERCICES MARTINIQUE GUADELOUPE'
]);
/** One sentence gives all the islands' rates from 1929–30. */
const ALL: Record<number, Citation> = {
	1929: report(
		1929,
		19,
		'fixé à 0,50 p. 100 le taux du change de la monnaie martiniquaise contre 1,50 p. 100 précédemment. A la Guadeloupe également, le taux du crédit de place a pu être ramené au niveau d’avant-guerre et le taux du change sur France abaissé à 0,75 p. 100.'
	),
	1931: report(1931, 21, '0,50 p. 100 à la vente (achat au pair) pour la Banque de la Martinique'),
	1932: report(1932, 19, '1 p. 100 à la vente (achat au pair), pour la Banque de la'),
	1933: report(1933, 23, '0,75 p. 100 à la vente pour la Banque de la Guadeloupe'),
	1934: report(
		1934,
		26,
		'Ce relèvement de taux est dû au fait que la Banque a éprouvé quelques difficultés pour ses transferts'
	),
	1935: report(
		1935,
		34,
		'0,75 p. 100 à la vente pour la Banque de la Guadeloupe; 1 p. 100 à la vente (achat au pair), pour la Banque de la Réunion.'
	),
	1936: report(
		1936,
		33,
		'La légère tension du change signalée dans notre dernier rapport s’est donc maintenue pendant les premiers mois de l’exercice.'
	)
};
const PAR_OR_LESS =
	'0,25 p. 0/0 pour les traites à 90 jours de vue et de 1 p. 0/0 pour les valeurs à vue';

export const MARTINIQUE: Step[] = [
	{ from: '1883-01-01', percent: 1, cite: report(1883, 6, at90('1 p. 100.')) },
	{ from: '1884-07-01', percent: 3, cite: report(1884, undefined, at90('3 p. 100.')) },
	{
		from: '1885-07-01',
		percent: 2.5,
		tier: 'C',
		cite: report(
			1885,
			undefined,
			'le taux du change sur France a été maintenu à 3 p. 0/0 et à 2 p. 0/0.'
		)
	},
	{ from: '1886-07-01', percent: 3, cite: report(1886, undefined, at90('3 p. 100.')) },
	{ from: '1887-07-01', percent: 2, cite: report(1887, 6, at90('2 p. 100.')) },
	{ from: '1888-07-01', percent: 2, cite: report(1888, undefined, at90('2 p. 100.')) },
	{ from: '1889-07-01', percent: 1, cite: report(1889, 6, at90('1 p. 0/0.')) },
	{
		from: '1890-07-01',
		percent: (1 + 1.25 + 1.5 + 2.5) / 4,
		tier: 'C',
		cite: report(
			1890,
			6,
			"Le taux des mandats à 90 jours de vue sur le Comptoir d'escompte a été élevé successivement de 1 p. 0/0 à 1 1/4, 1 1/2 et enfin 2 1/2."
		)
	},
	// The next two reports repeat that sentence: taken at the last rate it gives.
	{
		from: '1891-07-01',
		percent: 2.5,
		tier: 'C',
		cite: report(1891, 6, 'élevé successivement de 1 p. 0/0 à 1 1/4, 1 1/2 et enfin 2 1/2')
	},
	{
		from: '1893-07-01',
		percent: 3,
		cite: book('banques-coloniales-1893', 6, "3 p. 0/0 pendant l'année.")
	},
	{
		from: '1894-07-01',
		percent: 9,
		cite: report(1894, undefined, at90("9 p. % pendant l'année."))
	},
	{
		from: '1895-07-01',
		percent: 9,
		cite: report(1895, undefined, at90("9 p. 0/0 pendant l'année."))
	},
	{
		from: '1896-07-01',
		percent: 11.5,
		tier: 'C',
		cite: report(1896, 6, at90("8 à 15 p. 0/0 pendant l'année."))
	},
	{ from: '1897-07-01', percent: 11.5, tier: 'C', cite: CECCALDI },
	// 15.6% to 1%: the dates between aren't given.
	{
		from: '1898-07-01',
		percent: 8.3,
		tier: 'D',
		cite: report(
			1898,
			undefined,
			at90(
				"15.60 p. 0/0 à 1 p. 0/0 pendant l'année et s'est maintenu à ce dernier taux depuis le 4 avril 1899."
			)
		)
	},
	{
		from: '1899-04-04',
		percent: 1,
		cite: report(1899, 6, at90('1 p. 0/0 pendant tout l’exercice'))
	},
	{
		from: '1900-07-01',
		percent: 1,
		cite: report(1900, undefined, 'a été maintenu à 1 p. 0/0 pendant tout l’exercice')
	},
	// Saint-Pierre and the bank's accounts were destroyed in May 1902: the summary table alone gives a rate.
	// Ceccaldi's table has 2 and 1½.
	{
		from: '1901-07-01',
		percent: 2,
		tier: 'C',
		cite: report(1901, 46, '2 1/2 puis 1 1/2 p. 0/0.')
	},
	{
		from: '1902-07-01',
		percent: 1.5,
		cite: report(
			1902,
			undefined,
			"Le taux des mandats à 90 jours de vue sur le comptoir d'escompte a été de 1,50 p. 0/0 et celui des chèques de 2,50 p. 0/0."
		)
	},
	{
		from: '1903-07-01',
		percent: 1.5,
		cite: report(
			1903,
			8,
			"Le taux des mandats à 90 jours de vue sur le comptoir d'escompte a été de 1,50 p. 0/0"
		)
	},
	{
		from: '1904-07-01',
		percent: 1.5,
		cite: book('banques-coloniales-1904', 8, [
			'Du 1er juillet 1904 au 22 mars 1905, le taux du change a été de 1,50 p. %',
			'de 0,25 p. % pour les traites à 90 jours de vue'
		])
	},
	{ from: '1905-03-22', percent: 0.25 },
	{ from: '1905-07-01', percent: 0.25, cite: report(1905, 8, PAR_OR_LESS) },
	{ from: '1906-07-01', percent: 0.25, cite: CECCALDI },
	{ from: '1908-07-01', percent: 0.25, cite: report(1908, 9, PAR_OR_LESS) },
	{ from: '1909-07-01', percent: 0.25, cite: report(1909, 9, PAR_OR_LESS) },
	// 1911–12 and 1913–14 have no report in the volume; the years on both sides are the same.
	{ from: '1910-07-01', percent: 0.25, cite: report(1910, undefined, PAR_OR_LESS) },
	{ from: '1912-07-01', percent: 0.25, cite: report(1912, undefined, PAR_OR_LESS) },
	{
		from: '1914-07-01',
		percent: 0.25,
		cite: report(
			1914,
			9,
			"Au cours de l'exercice, le taux du change a subi les modifications suivantes"
		)
	},
	{ from: '1914-09-18', percent: 0.5 },
	{
		from: '1915-04-09',
		percent: 0,
		cite: report(1915, 9, 'le taux du change a été au pair pour les traites à 90 jours de vue')
	},
	{
		from: '1916-07-01',
		percent: 0,
		cite: report(1916, 9, 'le taux du change a été au pair pour les traites à 90 jours de vue')
	},
	{
		from: '1918-07-01',
		percent: 0,
		cite: report(
			1918,
			11,
			'le taux du change sur France a été au pair pour les traites à 90 jours de vue'
		)
	},
	{
		from: '1919-07-01',
		percent: 0,
		cite: report(1919, 11, '50 p. 0/0 à vue; au pair à 90 jours de vue.')
	},
	{
		from: '1920-07-01',
		percent: 0,
		cite: report(1920, 11, 'à 1 1/2 p. 0/0 à vue; au pair à 90 jours de vue.')
	},
	{
		from: '1921-07-01',
		percent: 0.125,
		cite: report(1921, 13, "Au cours de l'exercice, le taux moyen du change a été le suivant")
	},
	{
		from: '1922-07-01',
		percent: 0.5,
		cite: report(1922, 13, 'le taux moyen du change a été le suivant')
	},
	{ from: '1923-07-01', percent: 0.5, cite: report(1923, 13, 'A 90 jours de vue sur Paris') },
	// No rate in the reports for 1924–25 and 1925–26; the same before and after.
	{ from: '1924-07-01', percent: 0.5, tier: 'C' },
	{
		from: '1926-07-01',
		percent: 0.5,
		cite: report(
			1927,
			29,
			"le taux du change sur France au taux en vigueur au cours de l'année précédente : traites à 90 jours de vue 0,50 p. 100"
		)
	},
	{
		from: '1928-07-01',
		percent: 0.5,
		cite: report(
			1928,
			undefined,
			'Le change sur France a été maintenu à des taux modestes (0,50 p. 100 pour les traites à quatre-vingt-dix jours de vue, 1,50 p. 100 pour les tirages à vue sur Paris'
		)
	},
	// At sight.
	{ from: '1929-07-01', percent: 0.5, cite: ALL[1929] },
	{ from: '1930-07-01', percent: 0.5, tier: 'C' },
	{ from: '1931-07-01', percent: 0.5, cite: ALL[1931] },
	{ from: '1932-07-01', percent: 0.5, cite: ALL[1932] },
	{ from: '1933-07-01', percent: 0.5, cite: ALL[1933] },
	{ from: '1934-07-01', percent: 0.5, cite: ALL[1934] },
	{ from: '1934-08-22', percent: 1 },
	{ from: '1935-07-01', percent: 1, cite: ALL[1935] },
	{ from: '1936-02-28', percent: 2 },
	{ from: '1936-07-01', percent: 2, cite: ALL[1936] },
	{ from: '1937-05-11', percent: 1 },
	{ from: '1937-07-01', percent: 1, tier: 'C' }
];

/**
 * Martinique from 1938: not the bank's rate, which no source read gives, but the "taux du change" the governor
 * set on money orders to France, on the paymaster's proposal. Its changes fell with the bank's: 2% from 28 February
 * 1936 and 1% from 12 May 1937 (the bank's 1% from 11 May). The order of 1945 that ended it names that of 1941 as
 * the last.
 */
const order = (citation: string, url: string, quote: string) =>
	read(`Journal officiel de la Martinique, ${citation}`, url, quote);
export const MARTINIQUE_ORDERS: Step[] = [
	{
		from: '1937-05-12',
		percent: 1,
		tier: 'C',
		cite: order(
			'15 May 1937, p. 336, arrêté no. 615 of 12 May 1937',
			'https://gallica.bnf.fr/ark:/12148/bpt6k6047140b/f18',
			'La taxe additionnelle de change fixée par l’arrêté du 28 février 1936 est ramenée de deux francs à un franc pour cent'
		)
	},
	{
		from: '1938-06-30',
		percent: 0.75,
		tier: 'C',
		cite: order(
			'29 March 1941, p. 372, arrêté no. 675 of 28 March 1941',
			'https://gallica.bnf.fr/ark:/12148/bpt6k8352582x/f30',
			'La taxe additionnelle de change fixée par l’arrêté du 30 juin 1938 est ramenée de soixante-quinze centimes à cinq décimes pour cent'
		)
	},
	{ from: '1941-04-01', percent: 0.5, tier: 'C' },
	{
		from: '1942-01-01',
		percent: 0.5,
		tier: 'C',
		cite: order(
			'8 November 1945, p. 885, arrêté of 6 November 1945',
			'https://gallica.bnf.fr/ark:/12148/bpt6k83258340/f11',
			'du 28 mars 1941 fixant à cinq décimes pour cent'
		)
	}
];

/** From 1905: the years before are in curation.ts, from the bank's own minutes. */
export const GUADELOUPE: Step[] = [
	{
		from: '1904-11-23',
		percent: 3,
		cite: report(1905, 17, "s'est maintenu à 3 p. 0/0 à 90 jours et 4 p. 0/0 à vue")
	},
	{ from: '1906-07-01', percent: 3, cite: CECCALDI },
	{
		from: '1908-07-01',
		percent: 3,
		cite: report(
			1908,
			18,
			'a été réduit à 2 p. 0/0 à 90 jours et à 3 p. 0/0 à vue à partir du 1er février 1909.'
		)
	},
	{ from: '1909-02-01', percent: 2 },
	{
		from: '1909-07-01',
		percent: 2,
		cite: book('mingot-1912', 113, [
			'a été supprimé à partir du 20 janvier 1910.',
			'de ramener le change au pair.'
		])
	},
	{ from: '1910-01-20', percent: 0.25 },
	{
		from: '1910-07-01',
		percent: 0.25,
		cite: report(1910, 17, "Ces conditions n'ont pas changé depuis janvier 1910.")
	},
	{
		from: '1912-07-01',
		percent: 0.25,
		cite: report(1912, 16, "Le change a été pendant tout le cours de l'exercice de 1 p. 0/0 à vue")
	},
	{
		from: '1914-07-01',
		percent: 0.25,
		cite: report(
			1914,
			16,
			'à 90 jours jusqu’en septembre, de 2 p. 0/0 à vue et de 1 p. 0/0 à 90 jours à partir de cette époque.'
		)
	},
	// "From September": the middle of the month.
	{ from: '1914-09-15', percent: 1, tier: 'C' },
	{
		from: '1915-07-01',
		percent: 1,
		cite: report(
			1915,
			undefined,
			'Le taux du change a été de 1 p. 0/0 pour les mandats à 90 jours et de 2 p. 0/0 pour les chèques.'
		)
	},
	{
		from: '1916-07-01',
		percent: 1,
		cite: report(1916, 16, 'Le taux du change a été de 1 p. 0/0 pour les mandats à 90 jours')
	},
	{
		from: '1917-07-01',
		percent: 0.5,
		cite: report(1917, 19, 'Le taux du change a été de 1/2 p. 0/0 pour les mandats à 90 jours')
	},
	{
		from: '1918-07-01',
		percent: 0.25,
		tier: 'C',
		cite: report(1918, 19, 'de 1/2 à 1/4 p. 0/0 pour les émissions à 90 jours.')
	},
	{
		from: '1919-07-01',
		percent: 0.25,
		cite: report(
			1919,
			19,
			'La commission de virement a été de 1 p. 0/0 pour les émissions à vue sur France et de 1/4 p. 0/0 pour les émissions à 90 jours.'
		)
	},
	{
		from: '1920-07-01',
		percent: 0.25,
		cite: report(1920, undefined, 'et de 1/4 p. 0/0 pour les émissions à 90 jours.')
	},
	{
		from: '1921-07-01',
		percent: 1,
		cite: report(1921, 21, 'et de 1 p. 0/0 pour les émissions à 90 jours.')
	},
	{
		from: '1922-07-01',
		percent: 1.25,
		cite: report(1922, 21, 'et de 1,25 p. 0/0 pour les émissions à 90 jours.')
	},
	{
		from: '1923-07-01',
		percent: 0.28,
		cite: report(1923, 21, 'et de 0,28 p. 0/0 pour les émissions à 90 jours.')
	},
	// No rate in the report for 1924–25.
	{ from: '1924-07-01', percent: 0.28, tier: 'C' },
	{
		from: '1925-07-01',
		percent: 0.5,
		cite: report(
			1926,
			13,
			'Les primes de change n’ont subi aucune modification sur celles de l’année précédente'
		)
	},
	// Only a transfer rate of 2% in 1927–28 (2.25% before), and none in 1928–29.
	{ from: '1927-07-01', percent: 0.5, tier: 'C' },
	// At sight.
	{ from: '1929-07-01', percent: 0.75, cite: ALL[1929] },
	{ from: '1930-07-01', percent: 0.75, tier: 'C' },
	{ from: '1931-07-01', percent: 0.75, cite: ALL[1931] },
	{ from: '1932-07-01', percent: 0.75, cite: ALL[1932] },
	{ from: '1933-07-01', percent: 0.75, cite: ALL[1933] },
	{ from: '1934-07-01', percent: 0.75, cite: ALL[1934] },
	{ from: '1935-07-01', percent: 0.75, cite: ALL[1935] },
	{ from: '1936-07-01', percent: 0.75, cite: ALL[1936] },
	{ from: '1937-07-01', percent: 0.75, tier: 'C' }
];

const mean = (...x: number[]) => x.reduce((a, b) => a + b, 0) / x.length;
export const REUNION: Step[] = [
	{
		from: '1880-01-01',
		percent: 2.5,
		tier: 'C',
		cite: book('denizet-1899', 176, 'A partir de 1879 le change avait baissé à 2 ou 3 %,')
	},
	{
		from: '1883-07-01',
		percent: 2,
		cite: report(1883, undefined, at90("2 p. 100 pendant l'exercice."))
	},
	{
		from: '1884-07-01',
		percent: 15.5,
		cite: report(1884, 21, at90("15 1/2 p. 100 pendant l'exercice."))
	},
	{
		from: '1885-07-01',
		percent: mean(15.5, 14.5, 13.5, 12.5, 11, 3, 2, 5),
		tier: 'D',
		cite: report(
			1885,
			21,
			at90("15 1/2, 14 1/2, 13 1/2, 12 1/2, 11, 3, 2 et 5 p. 100 pendant l'exercice.")
		)
	},
	{
		from: '1886-07-01',
		percent: 4.5,
		tier: 'C',
		cite: report(1886, 21, at90("5 et 4 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1887-07-01',
		percent: mean(4, 3, 2, 1.5),
		tier: 'C',
		cite: report(1887, 20, at90("4, 3, 2 et 1 1/2 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1888-07-01',
		percent: 1.5,
		cite: report(1888, undefined, at90("1 1/2 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1889-07-01',
		percent: 1.5,
		cite: report(1889, 21, at90("1 1/2 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1890-07-01',
		percent: 1.5,
		cite: report(1890, 21, at90("1 1/2 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1891-07-01',
		percent: 1.5,
		cite: report(1891, 20, at90("1 1/2 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1892-07-01',
		percent: mean(1.5, 12, 15, 20, 25),
		tier: 'D',
		cite: report(1892, 20, at90("1 1/2-12-15-20-25 pendant l'exercice."))
	},
	{
		from: '1893-07-01',
		percent: mean(10, 12, 13, 14, 15),
		tier: 'C',
		cite: book('banques-coloniales-1893', 19, 'de 10, 12, 13, 14, 15 p. 0/0')
	},
	{
		from: '1894-07-01',
		percent: mean(15, 16, 17, 15, 12, 11),
		tier: 'C',
		cite: report(1894, 19, "successivement de 15, 16, 17, 15, 12 et 11 p. % pendant l'exercice.")
	},
	{
		from: '1895-07-01',
		percent: mean(11, 10, 9, 8, 7, 6, 5, 4, 2),
		tier: 'C',
		cite: report(
			1895,
			19,
			"successivement de 11, 10, 9, 8, 7, 6, 5, 4 et 2 p. 0/0 pendant l'exercice"
		)
	},
	{ from: '1896-07-01', percent: 1.75, tier: 'C', cite: CECCALDI },
	{ from: '1897-07-01', percent: 2.125, tier: 'C', cite: CECCALDI },
	{
		from: '1898-07-01',
		percent: mean(2.5, 1, 1.75),
		tier: 'C',
		cite: report(1898, 21, at90("2 1/2, 1 et 1.75 p. 0/0 pendant l'exercice."))
	},
	{
		from: '1899-07-01',
		percent: 1.75,
		cite: report(
			1899,
			22,
			at90(
				'1 3/4 p. 0/0 du 1er juillet 1899 au 12 mars 1900 et de 5 3/4 p. 0/0 du 13 mars 1900 au 30 juin 1900.'
			)
		)
	},
	{
		from: '1900-03-13',
		percent: 5.75,
		cite: report(
			1900,
			22,
			at90(
				'5 3/4 p. % pour le mois de juillet 1900; de 4 p. % du 1er au 29 août 1900; de 2 1/2 p. % du 30 août 1900 au 27 février 1901 et de 5 3/4 p. 0/0 du 28 février au 30 juin 1901.'
			)
		)
	},
	{ from: '1900-08-01', percent: 4 },
	{ from: '1900-08-30', percent: 2.5 },
	{ from: '1901-02-28', percent: 5.75 },
	{
		from: '1901-07-01',
		percent: 5.25,
		cite: report(
			1901,
			15,
			at90(
				'5 1/4 p. 0/0 du 1er au 28 juillet 1901; de 5 3/4 p. 0/0 du 29 juillet au 31 décembre 1901 et de 9 0/0 du 1er janvier au 30 juin 1902.'
			)
		)
	},
	{ from: '1901-07-29', percent: 5.75 },
	{ from: '1902-01-01', percent: 9 },
	{
		from: '1902-07-01',
		percent: 6.5,
		cite: report(1902, 22, at90('6 1/2 p. 0/0 pour tout l’exercice.'))
	},
	{
		from: '1903-07-01',
		percent: mean(7.25, 9.25),
		tier: 'C',
		cite: report(1903, 24, '10 1/4 p. 0/0 de novembre 1903 à février 1904, puis de 9 1/4 p. 0/0.')
	},
	{ from: '1903-11-01', percent: 10.25 },
	{ from: '1904-03-01', percent: 9.25 },
	{
		from: '1904-07-01',
		percent: mean(9.75, 16.75),
		tier: 'C',
		cite: book('banques-coloniales-1904', 26, '9 3/4 p. % à 16 3/4 p. %.')
	},
	{
		from: '1905-07-01',
		percent: mean(13, 17.75),
		tier: 'C',
		cite: report(1905, 26, at90('13 à 17 3/4 p. 0/0.'))
	},
	{ from: '1906-07-01', percent: mean(4.25, 17.75), tier: 'D', cite: CECCALDI },
	{ from: '1907-07-01', percent: 5.5, tier: 'C', cite: CECCALDI },
	{ from: '1908-07-01', percent: 2.5, cite: report(1908, 29, at90('2 1/2 p. 0/0')) },
	{
		from: '1909-07-01',
		percent: mean(2.5, 0.5),
		tier: 'C',
		cite: report(1909, 28, at90('2 1/2 p. 0/0 à 0,50 p. 0/0'))
	},
	{
		from: '1910-07-01',
		percent: 0,
		cite: report(1910, 27, 'a été au pair et 1 p. 0/0 en plus pour les mandats à vue.')
	},
	{
		from: '1912-07-01',
		percent: 0,
		cite: report(1912, 26, 'a été au pair et 1 p. 0/0 en plus pour les mandats à vue.')
	},
	// 3½ to 1½% at sight, 1 less at 90 days; then 1½ to 1% at sight.
	{
		from: '1914-07-01',
		percent: mean(2.5, 0.5),
		tier: 'C',
		cite: report(
			1914,
			25,
			'Le taux des mandats à vue sur Paris a varié de 3 1/2 à 1 1/2 p. 0/0 et il a été de 1 p. 0/0 en moins pour les mandats à 90 jours.'
		)
	},
	{
		from: '1915-07-01',
		percent: mean(0.5, 0),
		tier: 'C',
		cite: report(
			1915,
			25,
			'a varié de 1 1/2 à 1 p. 0/0 et il a été de 1 p. 0/0 en moins pour les mandats à 90 jours.'
		)
	},
	{
		from: '1916-07-01',
		percent: 0,
		cite: report(1916, 24, 'il a été au pair pour les mandats à 90 jours.')
	},
	{
		from: '1917-07-01',
		percent: 0,
		cite: report(1917, 28, 'il a été au pair pour les mandats à 90 jours.')
	},
	{
		from: '1918-07-01',
		percent: 0,
		cite: report(1918, 28, 'il a été au pair pour les mandats à 90 jours.')
	},
	// At sight from here.
	{
		from: '1919-07-01',
		percent: mean(0.75, 0.5, 0.25),
		tier: 'C',
		cite: report(
			1919,
			28,
			'Le taux des mandats à vue sur Paris a été de 0,75, 0,50 et 0,25 p. 0/0.'
		)
	},
	{
		from: '1920-07-01',
		percent: mean(0.25, 2.5),
		tier: 'C',
		cite: report(1920, 28, 'Le taux des mandats à vue sur Paris a été de 1/4 et 2 1/2 p. 0/0.')
	},
	{
		from: '1921-07-01',
		percent: mean(2.5, 1.5),
		tier: 'C',
		cite: report(
			1921,
			31,
			'Le taux des mandats à vue sur Paris a été de 2 1/2 p. 0/0 et 1 1/2 p. 0/0.'
		)
	},
	{
		from: '1922-07-01',
		percent: mean(2.5, 1.5),
		tier: 'C',
		cite: report(
			1922,
			31,
			'Le taux des mandats à vue sur Paris a été de 2 1/2 p. 0/0 à 1 1/2 p. 0/0.'
		)
	},
	{
		from: '1923-07-01',
		percent: mean(1.5, 0.5),
		tier: 'C',
		cite: report(
			1923,
			31,
			'Le taux des mandats à vue sur Paris a été de 1 1/2 p. 0/0 à 1/2 p. 0/0.'
		)
	},
	// No rate in the four reports from 1924–25 to 1927–28; about the same before and after.
	{ from: '1924-07-01', percent: 1, tier: 'C' },
	{
		from: '1928-07-01',
		percent: 1,
		cite: report(
			1928,
			32,
			"Le taux du change de la Banque pour ses mandats à vue sur Paris a été de 1 p. 100 pendant l'exercice"
		)
	},
	{
		from: '1929-07-01',
		percent: 1,
		cite: report(
			1929,
			19,
			'A la Réunion, le change de la Banque pour ses mandats à vue sur Paris a été de 1 p. 100.'
		)
	},
	{ from: '1930-07-01', percent: 1, tier: 'C' },
	{ from: '1931-07-01', percent: 1, cite: ALL[1931] },
	{ from: '1932-07-01', percent: 1, cite: ALL[1932] },
	{ from: '1933-07-01', percent: 1, cite: ALL[1933] },
	{ from: '1934-07-01', percent: 1, cite: ALL[1934] },
	{ from: '1935-07-01', percent: 1, cite: ALL[1935] },
	{ from: '1936-07-01', percent: 1, cite: ALL[1936] },
	{ from: '1937-07-01', percent: 1, tier: 'C' }
];

/**
 * Each year's average of a bank's steps, weighted by days. Its tier is the weakest step's in it (B unless
 * marked), its citation that of the report in force on 1 July, or the last one before it.
 */
export function yearlyPremiums(
	steps: Step[],
	from: number,
	to: number
): { year: number; percent: number; tier: Tier; cite: Citation }[] {
	return Array.from({ length: to - from + 1 }, (_, i) => {
		const year = from + i;
		const inYear = steps.filter(
			(s, k) => s.from < `${year + 1}` && (steps[k + 1]?.from ?? '9999') > `${year}-01-01`
		);
		const tier = inYear
			.map((s) => s.tier ?? ('B' as Tier))
			.sort()
			.at(-1)!;
		const cite = steps.filter((s) => s.cite && s.from <= `${year}-07-01`).at(-1)!.cite!;
		const pairs = steps.map((s): [string, number] => [s.from, s.percent]);
		return { year, percent: stepAverage(pairs, year), tier, cite };
	});
}
