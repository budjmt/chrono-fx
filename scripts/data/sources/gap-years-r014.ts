/**
 * Serbia 1914–18, Romania 1915–17 and Morocco 1892–1917 and 1920, from doctoral theses and studies of the 1920s
 * (R-014, 2026-12-25; docs/research/m0-data-sources.md). Read on the page images.
 *
 * What kind of rate each is, as few were quoted on an exchange:
 * - Serbia: gold par (1914); the premium on coin at home (1915); the National Bank's rate in Greece (1916); what
 *   notes fetched in Corfu and Salonica (1917–18). In occupied Serbia the dinar was forced to half a krone or lev.
 * - Romania: the free market in Bucharest (1915–16), beside a lower official rate; notes in France (1917).
 * - Morocco: the Spanish peseta's rate (1892–1903), Tangier's for the franc (1904–16), the State Bank's (1917), the buy-back price (1920).
 */
import { book, citeText, read, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

interface CrossRate {
	id: CurrencyId;
	to: CurrencyId;
	year: number;
	/** Units of `id` per unit of `to`. */
	ratio: number;
	source: string;
	tier: Tier;
	note: string;
}

// ── Serbia ────────────────────────────────────────────────────────────────────
const NOTES_FOR_GOLD = read(
	'Krstić, S., Gligić Savić, A. & Gligić Dumonjić, J. (2017). Evakuacija Narodne banke i poslovanje za vreme Prvog svetskog rata. Vojno delo 7/2017, p. 377',
	'https://scindeks-clanci.ceon.rs/data/pdf/0042-8426/2017/0042-84261707376K.pdf',
	'početkom 1914. godine odobrila neograničenu zamenu novčanica za zlato'
);
const BANK_1916 = read(
	'Krstić, S., Gligić Savić, A. & Gligić Dumonjić, J. (2017). Evakuacija Narodne banke i poslovanje za vreme Prvog svetskog rata. Vojno delo 7/2017, p. 378, after the National Bank’s accounts for 1916',
	'https://scindeks-clanci.ceon.rs/data/pdf/0042-8426/2017/0042-84261707376K.pdf',
	'dinar je stabilizovan aprila 1916. godine na nivou od 100 dinara za 72 drahme'
);
const PREMIUM_1915 = book(
	'djoulizibaritch-1925',
	83,
	'billets : la prime de la monnaie avait atteint, au mois'
);
const FORCED = book('djoulizibaritch-1925', 85, [
	'un léva bulgare valait 2 dinars serbes',
	'd’ailleurs imposé par les autorités ennemies'
]);
const OFFICIAL_EXILE = book('djoulizibaritch-1925', 86, 'en France, 88 francs pour 100 dinars');
const CORFU = book('djoulizibaritch-1925', 87, [
	'atteint la valeur de 7,80 — 7,90 drachmes à Corfou',
	'tandis qu’à Salonique il se cotait à 8,20-8,70 drachmes'
]);
const FREE_NEAR_OFFICIAL = read(
	'Yovanovitch, D. (c. 1930). Les effets économiques et sociaux de la guerre en Serbie. Paris: Presses universitaires de France, p. 121',
	'https://archive.org/details/EconomicSocialHi0000Carn_o0v9',
	's’en rapprocha sensiblement au cours des années 1917 et 1918'
);
const BELGRADE_1920 = book(
	'djoulizibaritch-1925',
	159,
	'le cours du dollar à la Bourse de Belgrade'
);

/** Drachmas for a 10-dinar note: Corfu's middle and Salonica's. */
const DRACHMAS_FOR_10 = ((7.8 + 7.9) / 2 + (8.2 + 8.7) / 2) / 2;
const OCCUPIED_SERBIA =
	'In occupied Serbia the Austro-Hungarian and Bulgarian authorities forced it to half a krone or half a lev, which is not used here.';

const SERBIA: CrossRate[] = [
	{
		id: 'X-RSN',
		to: 'X-FRR',
		year: 1914,
		ratio: 1,
		source: 'krstic-2017',
		tier: 'D',
		note: `At par with the franc, for January to July only: from early 1914 the National Bank exchanged its notes for gold without limit. No quotation was found, and none for the months after the war began. ${citeText(NOTES_FOR_GOLD)}`
	},
	{
		id: 'X-RSN',
		to: 'USD',
		year: 1915,
		ratio: (31.1034768 / 20.67183 / 0.2903226) * 1.25,
		source: 'djoulizibaritch-1925',
		tier: 'D',
		note: `October only: coin cost 25% more than notes inside Serbia, and a gold dinar was 0.2903226 g (derived). It was the highest premium before the retreat, so notes were worth more for most of the year. After the retreat began the premium reached several hundred per cent. ${citeText(PREMIUM_1915)}`
	},
	{
		id: 'X-RSN',
		to: 'X-GRR',
		year: 1916,
		ratio: 100 / 72,
		source: 'krstic-2017',
		tier: 'D',
		note: `The National Bank’s own rate in exile from April, 72 drachmas for 100 dinars, taken to the dollar at the drachma’s rate (derived). It isn’t a market rate: early in the year refugees got only 2 to 3 drachmas for a 10-dinar note. ${OCCUPIED_SERBIA} ${citeText(BANK_1916)}`
	},
	...[1917, 1918].map((year): CrossRate => ({
		id: 'X-RSN',
		to: 'X-GRR',
		year,
		ratio: 10 / DRACHMAS_FOR_10,
		source: 'djoulizibaritch-1925',
		tier: 'C',
		note: `What notes fetched privately in Greece in 1917 and 1918: 7.80 to 7.90 drachmas for 10 dinars in Corfu and 8.20 to 8.70 in Salonica. The middle is taken to the dollar at the drachma’s rate (derived). The government in exile’s official rate for refugees was close: 79 drachmas, or 88 French francs, for 100 dinars. ${OCCUPIED_SERBIA} ${citeText(CORFU)}`
	}))
];

// ── Romania ───────────────────────────────────────────────────────────────────
const BUCHAREST = book(
	'balan-1925',
	51,
	'devises du change furent cotées au marché libre de la façon suivante'
);
const OFFICIAL_COTE = book('balan-1925', 50, 'pendant toute la durée de la neutralité');
const IN_FRANCE = book('balan-1925', 65, [
	'change en France, le leu ne valait, en 1916-17, que',
	'de 65 à 75 centimes'
]);
/** Lei to the pound on Bucharest's free market: June and December 1915, June 1916. */
const LEI_PER_POUND = { 1915: (29 + 30.6) / 2, 1916: 30.2 };

const ROMANIA: CrossRate[] = [
	{
		id: 'X-ROE',
		to: 'GBP',
		year: 1915,
		ratio: LEI_PER_POUND[1915],
		source: 'balan-1925',
		tier: 'C',
		note: `The free market in Bucharest: 29 lei to the pound in June and 30.60 in December; the mean is taken to the dollar at the pound’s rate (derived). The stock exchange committee’s official rate, for paying debts, was lower, about 25.25. ${citeText(BUCHAREST)}`
	},
	{
		id: 'X-ROE',
		to: 'GBP',
		year: 1916,
		ratio: LEI_PER_POUND[1916],
		source: 'balan-1925',
		tier: 'D',
		note: `June only, on the free market in Bucharest: 30.20 lei to the pound, taken to the dollar at the pound’s rate (derived). Romania entered the war in August, and the leu then fell: in France it was worth 65 to 75 centimes in 1916–17, or about 8.4 to the dollar. ${citeText(BUCHAREST)}`
	},
	{
		id: 'X-ROE',
		to: 'X-FRR',
		year: 1917,
		ratio: 1 / 0.7,
		source: 'balan-1925',
		tier: 'D',
		note: `What it fetched unofficially in France in 1916–17: 65 to 75 centimes a leu. The middle is taken to the dollar at the franc’s rate (derived). In occupied Bucharest the Germans forced 1.33 lei to the mark, about 8.75 to the dollar. ${citeText(IN_FRANCE)}`
	}
];

// ── Morocco: pesetas hassani for 100 francs; the rial was five pesetas ────────
const HASSANI = book('beyda-1921', 38, 'et va se maintenir à ce taux pendant longtemps');
const goulven = (page: number, quote: string | string[]) =>
	read(
		`Goulven, J. (1921). Traité d’économie et de législation marocaines, vol. 2, p. ${page}, after the Annuaire économique et financier`,
		'https://archive.org/details/traitdconomi02goul',
		quote
	);
const FROM_134 = goulven(238, [
	'passant de 134 pesetas hassani pour 100 francs à 124 environ au début de 1917',
	'Ce cours fut pratiqué jusqu’au 18 septembre 1917'
]);
const FROM_JUNE_1916 = read(
	'Nataf, F. (1929). Le crédit et la banque au Maroc. Paris (thesis), p. 17',
	'https://archive.org/details/IA41552225_0019',
	'de juin 1916 à septembre 1917, au cours de 124 %'
);
const TO_PARITY = book('beyda-1921', 58, [
	'il fait vendre son hassani à 110 P. H. pour 100 francs',
	'd’en venir à la parité (2) le 8 octobre 1917'
]);
const BUY_BACK = goulven(
	241,
	'un dahir du 19 mars 1920 a permis au Protectorat de racheter la peseta hassani au cours de 200'
);
const LOWEST_FRANC = book(
	'beyda-1921',
	79,
	'8 février 1920, 52 P. H. 50 ; c’est le cours le plus bas'
);
/** Rials to the franc. */
const rials = (pesetasFor100Francs: number) => pesetasFor100Francs / 5 / 100;
/** 1916: from 134 to 124 over January to May, then 124. */
const HASSANI_1916 = (5 * ((134 + 124) / 2) + 7 * 124) / 12;
/** 1917, by days: 124 to 18 September, 110 to 7 October, then 100. */
const HASSANI_1917 = (261 * 124 + 19 * 110 + 85 * 100) / 365;
const HASSANI_NOTE =
	'The rial was five pesetas hassani. Taken to the dollar at the franc’s rate (derived).';

const MOROCCO: CrossRate[] = (
	[
		[
			1914,
			rials((124 + 136) / 2),
			'C',
			'beyda-1921',
			`The market rate, 124 to 136 pesetas hassani for 100 French francs in the year; the middle is used.`,
			HASSANI
		],
		[
			1915,
			rials(134),
			'C',
			'goulven-1921',
			`The market rate late in the year, 134 pesetas hassani for 100 French francs. It was within 124 to 136 the year before.`,
			FROM_134
		],
		[
			1916,
			rials(HASSANI_1916),
			'C',
			'goulven-1921',
			`From 134 pesetas hassani for 100 French francs at the start to 124 from June, about ${HASSANI_1916.toFixed(0)} over the year.`,
			FROM_134
		],
		[
			1917,
			rials(HASSANI_1917),
			'C',
			'beyda-1921',
			`The State Bank’s rate: 124 pesetas hassani for 100 French francs to 18 September, then 110, and 100 from 8 October; about ${HASSANI_1917.toFixed(0)} over the year. A free market beside it gave 118 to 122 that summer.`,
			TO_PARITY
		],
		[
			1920,
			rials(50),
			'D',
			'goulven-1921',
			'Official: from 19 March the Protectorate bought the coins back at two French francs a peseta hassani. On the market the franc’s lowest point was 52.50 pesetas for 100, on 8 February.',
			BUY_BACK
		]
	] as const
).map(([year, ratio, tier, source, what, cite]) => ({
	id: 'X-MAR',
	to: 'X-FRR',
	year,
	ratio,
	source,
	tier,
	note: `${what} ${HASSANI_NOTE} ${citeText(cite)}`
}));

/**
 * Before 1914, in place of the nominal five francs (Wikipedia). Both monies were silver, and the rial passed for the
 * Spanish five-peseta piece until 1903, when it fell below it.
 */
const lombard = (page: string, quote: string | string[]) =>
	read(
		`Lombard, A. (1911). La Banque d’État du Maroc. Montpellier (thesis), ${page}`,
		'https://archive.org/details/IA41534915_0004',
		quote
	);
const AS_MADRID = lombard('p. 32', 'Ainsi le change marocain suit les cours de Madrid');
const FALLS_1903 = lombard('p. 33', [
	'De 1900 à 1903, les monnaies espagnoles et hassani ont un cours qui ne varie guère que d’un à trois points',
	'le hassani est monté à 158'
]);
const YEARS_1904_05 = lombard('p. 33', [
	'La monnaie hassani est à 175 au milieu de janvier, redescend à 148 au milieu de mars, puis, à partir d’octobre, remonte de 149 à 168',
	'monte jusqu’à 176 en juin, à 179 en août, à 185 en septembre'
]);
const YEAR_1906 = lombard('p. 119', 'il finit l’année à 157, avec moyenne de 160');
const YEARS_1907_09 = lombard('p. 120', [
	'n’oscille qu’entre 156 et 160',
	'En 1909, le cours moyen du change a été 150'
]);
/** 1904: 175 to mid-January, down to 148 in mid-March, 148.5 to October, then up from 149 to 168. */
const HASSANI_1904 = (0.5 * 175 + 2 * ((175 + 148) / 2) + 6.5 * 148.5 + 3 * ((149 + 168) / 2)) / 12;
/** 1905: February, June, August, September, October and December. */
const HASSANI_1905 = (156 + 176 + 179 + 185 + 165 + 167) / 6;
const MOROCCO_BEFORE_1914: CrossRate[] = [
	...Array.from({ length: 12 }, (_, i): CrossRate => {
		const year = 1892 + i;
		return {
			id: 'X-MAR',
			to: 'ESP',
			year,
			ratio: 1 / 5,
			source: 'lombard-1911',
			tier: year === 1903 ? 'D' : 'C',
			note: `As five Spanish pesetas, whose rate it followed. Both were silver coins that had lost value against gold, so the rial was no longer worth its nominal five French francs.${year === 1903 ? ' From June it fell below the peseta, and by December it was about 13% lower, so this is too strong for the year.' : ''} ${citeText(year === 1903 ? FALLS_1903 : AS_MADRID)}`
		};
	}),
	...(
		[
			[
				1904,
				HASSANI_1904,
				'D',
				'about 154 pesetas hassani for 100 French francs, joining the year’s few quotations, from 148 to 175',
				YEARS_1904_05
			],
			[
				1905,
				HASSANI_1905,
				'D',
				'about 171 pesetas hassani for 100 French francs, the mean of six quotations in the year, from 156 to 185',
				YEARS_1904_05
			],
			[1906, 160, 'C', '160 pesetas hassani for 100 French francs, the year’s average', YEAR_1906],
			[
				1907,
				158,
				'C',
				'156 to 160 pesetas hassani for 100 French francs; the middle is used',
				YEARS_1907_09
			],
			[
				1908,
				155,
				'C',
				'mostly 150 to 160 pesetas hassani for 100 French francs; the middle is used',
				YEARS_1907_09
			],
			[
				1909,
				150,
				'C',
				'150 pesetas hassani for 100 French francs, the year’s average',
				YEARS_1907_09
			],
			[
				1910,
				148.5,
				'C',
				'143 to 154 pesetas hassani for 100 French francs in 1909–10; the middle is used',
				HASSANI
			],
			[
				1911,
				132,
				'D',
				'111 to 153 pesetas hassani for 100 French francs in the year; the middle is used',
				HASSANI
			],
			[
				1912,
				122.5,
				'C',
				'120 to 125 pesetas hassani for 100 French francs in 1912–13; the middle is used',
				HASSANI
			],
			[
				1913,
				122.5,
				'C',
				'120 to 125 pesetas hassani for 100 French francs in 1912–13; the middle is used',
				HASSANI
			]
		] as const
	).map(([year, pesetas, tier, what, cite]): CrossRate => ({
		id: 'X-MAR',
		to: 'X-FRR',
		year,
		ratio: rials(pesetas),
		source: year < 1910 ? 'lombard-1911' : 'beyda-1921',
		tier,
		note: `The market rate: ${what}. ${HASSANI_NOTE} ${citeText(cite)}`
	}))
];

export const R014_CROSS: CrossRate[] = [...SERBIA, ...ROMANIA, ...MOROCCO_BEFORE_1914, ...MOROCCO];

export const R014_CITES: { label: string; cite: Citation }[] = [
	{ label: 'X-RSN 1914, notes for gold', cite: NOTES_FOR_GOLD },
	{ label: 'X-RSN 1915', cite: PREMIUM_1915 },
	{ label: 'X-RSN 1916', cite: BANK_1916 },
	{ label: 'X-RSN 1916–18, the occupiers’ forced rate', cite: FORCED },
	{ label: 'X-RSN 1917–18, the official rate', cite: OFFICIAL_EXILE },
	{ label: 'X-RSN 1916–18, notes in Greece', cite: CORFU },
	{ label: 'X-RSN 1917–18, a second source', cite: FREE_NEAR_OFFICIAL },
	{ label: 'X-RSN and X-YUA 1920, a check', cite: BELGRADE_1920 },
	{ label: 'X-ROE 1915–16', cite: BUCHAREST },
	{ label: 'X-ROE 1915–16, the official rate', cite: OFFICIAL_COTE },
	{ label: 'X-ROE 1916–17, in France', cite: IN_FRANCE },
	{ label: 'X-MAR 1892–1902', cite: AS_MADRID },
	{ label: 'X-MAR 1903', cite: FALLS_1903 },
	{ label: 'X-MAR 1904–05', cite: YEARS_1904_05 },
	{ label: 'X-MAR 1906', cite: YEAR_1906 },
	{ label: 'X-MAR 1907–09', cite: YEARS_1907_09 },
	{ label: 'X-MAR 1910–14', cite: HASSANI },
	{ label: 'X-MAR 1915–17', cite: FROM_134 },
	{ label: 'X-MAR 1916', cite: FROM_JUNE_1916 },
	{ label: 'X-MAR 1917', cite: TO_PARITY },
	{ label: 'X-MAR 1920', cite: BUY_BACK },
	{ label: 'X-MAR 1920, the market', cite: LOWEST_FRANC }
];
