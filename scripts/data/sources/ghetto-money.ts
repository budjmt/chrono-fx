/**
 * The receipts that people held in the Łódź ghetto were made to use as money, 1940–44 (R-191). German
 * money was forbidden to them, so from 1942 the rate is that of an illegal market. Dobroszycki's
 * Chronicle and Trunk's history were read by hand on 2027-01-01, in copies borrowed on archive.org, and
 * Rosenfeld's page on 2027-01-02, in the preview of its search. The
 * evidence is in docs/research/investigations/R-191-company-camp-money/REPORT.md.
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { read } from '../cite.js';
import { run, type CuratedRates } from './older-inflations.js';

export const LODZ_GHETTO = 'PL-LDG';

const CHRONICLE = (page: number, quote: string | string[]) =>
	read(
		`Dobroszycki, L., ed. (1984). The Chronicle of the Łódź Ghetto, 1941–1944. New Haven: Yale University Press, p. ${page}`,
		`https://archive.org/details/chronicleofdghet0000unse/page/${page}`,
		quote
	);
const TRUNK = (page: number, quote: string | string[]) =>
	read(
		`Trunk, I. (2006). Łódź Ghetto: A History. Bloomington: Indiana University Press, p. ${page}`,
		`https://archive.org/details/odzghettohistory00trun/page/${page}`,
		quote
	);
export const USHMM_RECEIPT = (quote: string | string[]) =>
	read(
		'United States Holocaust Memorial Museum, “Łódź (Litzmannstadt) ghetto scrip, 1 mark note”, 1999.296.11',
		'https://collections.ushmm.org/search/catalog/irn521407',
		quote
	);
export const USHMM_LODZ = (quote: string | string[]) =>
	read(
		'United States Holocaust Memorial Museum, Holocaust Encyclopedia, “Łódź”',
		'https://encyclopedia.ushmm.org/content/en/article/lodz',
		quote
	);
const GRACIA_ZHANG = read(
	'Gracia-Zhang, “Money in the Łódź Ghetto, 1940–1944”, Princeton Historical Review',
	'https://history.princeton.edu/undergraduate/princeton-historical-review/issue-22-23/money-%C5%82o%CC%81dz%CC%81-ghetto',
	'The exchange rate was likely close to 1:1 at the beginning'
);
const HANKE = read(
	'Hanke, S. H. (2025). “A Note on the Łódź Ghetto Hyperinflation”, citing Baranowski and others, Kronika Getta Łódzkiego (2009), p. 65',
	'https://www.independent.org/article/2025/03/01/lodz-ghetto-hyperinflation/',
	'increased to 3 [ghettomarks]'
);

const FIRST = CHRONICLE(
	140,
	'Initially, the exchange rate was 1.50 ghetto marks for 1 German mark'
);
const APRIL = CHRONICLE(140, 'has now reached 4 Rumkis for 1 German mark');
/** The treasury's own exchange, and its end. */
export const TREASURY = CHRONICLE(140, 'recently, it would not change any amount whatsoever');
const MAY_5 = CHRONICLE(161, 'figured at a rate of 1 RM [Reichsmark] to 8 [ghetto] marks');
const MAY_9 = TRUNK(143, 'Its exchange rate was set in the reported days at 10.');
const MAY_15 = CHRONICLE(173, 'fell to below 7 [ghetto marks]');
const MAY_15_ROSENFELD = read(
	'Rosenfeld, O. (2002). In the Beginning Was the Ghetto: Notebooks from Łódź. Evanston: Northwestern University Press, p. 56',
	'https://archive.org/details/inbeginningwasgh00rose/page/56',
	'Chaimki: 1 mark = 4:1.'
);
const ROSENFELD = read(
	'Kassow, S. (2021). “Tagebuch von Oskar Rosenfeld aus dem Ghetto Litzmannstadt”, Bundeszentrale für politische Bildung',
	'https://www.bpb.de/themen/zeit-kulturgeschichte/geteilte-geschichte/342864/tagebuch-von-oskar-rosenfeld-aus-dem-ghetto-litzmannstadt/',
	[
		'Der österreichisch-jüdische Schriftsteller Oskar Rosenfeld',
		'Obwohl alle drei im August 1944 in Auschwitz ermordet wurden'
	]
);
const MAY_END = TRUNK(123, 'settled at the end of May to three ghetto marks for 1 RM');
/** Bread in the ghetto, a kilogram, in the first half of May 1942. */
export const BREAD = TRUNK(123, 'The price of a kilogram of bread, for example, rose to 600 marks');
export const FOOD_MARKET = TRUNK(143, 'the price of bread reached 600 marks');

export const LODZ_MARK: Currency = {
	id: 'X-PLE',
	name: 'Łódź ghetto mark',
	aliases: [
		'ghetto mark',
		'Lodz',
		'Łódź',
		'Litzmannstadt',
		'rumki',
		'rumkies',
		'Quittung',
		'receipt',
		'Holocaust',
		'Poland'
	],
	minorUnits: 2,
	issuers: [],
	region: 'europe',
	validFrom: 1940,
	validTo: 1944,
	kind: 'camp',
	// No Wikipedia article: it says the receipts could never be exchanged, which the Chronicle contradicts.
	economy: LODZ_GHETTO
};

const ILLEGAL =
	'The German authorities forbade people in the ghetto to have German money, so this is the rate of a secret market. In these months they were deporting people from the ghetto to be murdered at Chełmno.';
/** What gave the receipts their use to the Germans. */
export const CONFISCATION = USHMM_RECEIPT(
	'facilitated the confiscation of money and goods from internees'
);
export const DEPORTATIONS = USHMM_LODZ(
	'By the end of September 1942, they had deported approximately 70,000 Jews and about 4,300 Roma to Chełmno.'
);
/** Ghetto marks to the Reichsmark. */
export const LODZ_RATES = [
	{
		years: [1940, 1940] as [number, number],
		value: 1,
		low: 1,
		high: 1.5,
		tier: 'D' as const,
		source: 'lodz-ghetto-books',
		how: 'The German authorities made people give up their German marks for ghetto marks. This was a way to take their money, not a free exchange. The rate was probably one for one: a student paper infers it from one man’s memory of a deposit of about May 1940. The ghetto’s own Chronicle has 1.50 as the first exchange rate, without a date.',
		cites: [CONFISCATION, GRACIA_ZHANG, FIRST]
	},
	{
		years: [1942, 1942] as [number, number],
		value: 4,
		low: 3,
		high: 10,
		tier: 'D' as const,
		source: 'lodz-ghetto-books',
		how: `The rate of 1 April 1942. It was 3 in March, rose to 10 in May, and was back at 3 by the end of that month. No rate was found for the rest of the year. ${ILLEGAL}`,
		cites: [APRIL, MAY_9, MAY_END, DEPORTATIONS]
	}
];

const MAY = [8, 10, 7, 4, 3];
const monthly = (m: number, value: number, note: string): CuratedRates => ({
	currency: 'X-PLE',
	source: 'lodz-ghetto-books',
	hub: 'X-DER',
	market: true,
	values: run(1942, m, [value]),
	tier: 'D',
	note: `${note} ${ILLEGAL} Taken to the dollar at the Reichsmark’s rate for the year.`
});
export const LODZ_MONTHLY: CuratedRates[] = [
	monthly(
		3,
		3,
		'Three ghetto marks to the Reichsmark in March 1942, from the Chronicle’s Polish edition as an article quotes it; the page was not read.'
	),
	monthly(4, 4, 'Four ghetto marks to the Reichsmark on 1 April 1942.'),
	monthly(
		5,
		MAY.reduce((a, b) => a + b, 0) / MAY.length,
		'About 6.4 ghetto marks to the Reichsmark: the mean of five rates in May 1942 (derived), which were 8 on the 5th, 10 about the 9th to 11th, just under 7 (taken as 7) about the 15th in the Chronicle, 4 on the 15th in the notebook of Oskar Rosenfeld, a writer held in the ghetto, who was murdered at Auschwitz in 1944, and 3 at the month’s end.'
	)
];

export const LODZ_CITES = [HANKE, MAY_5, MAY_9, MAY_15, MAY_15_ROSENFELD, ROSENFELD, MAY_END];
