/**
 * What US coal companies advanced to miners between paydays, good at the company's own store (R-191).
 * The value is what a dollar of it sold for in cash, not its face, which the store alone gave. Each
 * company's scrip was its own, so every value is a typical one. The evidence is in
 * docs/research/investigations/R-191-company-camp-money/REPORT.md.
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { doc, read } from '../cite.js';

export const IMMIGRATION_1911 = (quote: string | string[]) =>
	doc('immigrants-industries-1911', quote);
export const MLR_1935 = (quote: string | string[]) => doc('monthly-labor-review-1935-07', quote);
export const LETTER_1890 = (quote: string | string[]) =>
	read(
		'“Letter on Company Stores from M. F. Moran to Edward Robertson, Labor Commissioner”, Wheeling, West Virginia, 6 November 1890; Yale Energy History',
		'https://energyhistory.yale.edu/files/2023/06/Letter-on-Company-Stores-from-M.-F.-Moran-to-Edward-Robertson.pdf',
		quote
	);
export const FISHBACK_1986 = (quote: string | string[]) =>
	read(
		'Fishback, P. V. (1986). “Did Coal Miners ‘Owe Their Souls to the Company Store’? Theory and Evidence from the Early 1900s”, Journal of Economic History 46 (4), abstract and note 32',
		'https://www.cambridge.org/core/journals/journal-of-economic-history/article/abs/did-coal-miners-owe-their-souls-to-the-company-store-theory-and-evidence-from-the-early-1900s/F576B08F8DB66BDFBBA7D4E346B97873',
		quote
	);
/** Quotes the US Coal Commission's report of 1925, Part III, pp. 1319–1320, which was not found. */
export const NRA_1936 = (page: number, quote: string | string[]) =>
	read(
		`National Recovery Administration (1936). Report of the Committee on the Economic and Social Implications of the Company Store and Scrip System, Work Materials no. 4, p. ${page}`,
		'https://archive.org/details/workmaterials04unit',
		quote
	);
/** Lawson's testimony in the hearings on the Colorado strike of 1913–14. */
export const CIR_1916 = (quote: string | string[]) =>
	read(
		'Commission on Industrial Relations (1916). Final Report and Testimony, vol. 9, p. 8020 (64th Congress, 1st session, Senate Document no. 415)',
		'https://archive.org/details/industrialrelati09unitrich',
		quote
	);
/** Scrip before the first price and after the last. */
export const FRICK_1874 = read(
	'Frick & Co., bill for one dollar in goods at its store at Broadford, Pennsylvania, 1874 (Wikimedia Commons, public domain)',
	'https://commons.wikimedia.org/wiki/File:Frick_coal_company_scrip_1874.png',
	['ONE DOLLAR', 'IN MERCHANDISE', 'BROADFORD, PA. 1874.']
);
export const STEARNS_1964 = read(
	'National Park Service, Big South Fork, “Scrip: A Coal Miner’s Credit Card”',
	'https://www.nps.gov/biso/learn/historyculture/scrip.htm',
	'Stearns would continue to use the scrip system until 1964.'
);

export const COAL_SCRIP: Currency = {
	id: 'X-UST',
	name: 'Coal company scrip (United States)',
	aliases: [
		'scrip',
		'company scrip',
		'company store',
		'coal scrip',
		'truck system',
		'pluck-me',
		'miners',
		'Appalachia',
		'West Virginia',
		'Kentucky'
	],
	minorUnits: 2,
	issuers: [],
	region: 'americas',
	// The first and last years with a price; scrip itself is older, and outlasted 1934.
	validFrom: 1890,
	validTo: 1934,
	kind: 'private',
	wiki: 'Company scrip'
};

const TYPICAL = 'Each company’s scrip was its own, so this is a typical price.';
/** Dollars of scrip to a dollar in cash. */
export const SCRIP_PRICES = [
	{
		years: [1890, 1890] as [number, number],
		value: 1 / 0.75,
		tier: 'D' as const,
		source: 'us-coal-scrip',
		how: `In West Virginia in 1890 miners who needed cash for their union dues sold scrip at 25 cents off the dollar, so for 75 cents (derived), says a letter to the state’s Labor Commissioner. ${TYPICAL}`,
		cites: [
			LETTER_1890(
				'in order to get cash to pay their dues with in the union exchange the scrip for a discount of twenty-five cents on the dollar'
			)
		]
	},
	{
		years: [1908, 1908] as [number, number],
		value: 1 / 0.75,
		low: 1 / 0.85,
		high: 1 / 0.65,
		tier: 'D' as const,
		source: 'us-coal-scrip',
		how: `In West Virginia about 1908 saloons, storekeepers and others bought scrip at 65 to 85 percent of its face value; the middle is used (derived). The Immigration Commission’s report is of 1911, and the year is Fishback’s. ${TYPICAL}`,
		cites: [
			IMMIGRATION_1911(
				'In some cases individuals, saloons, and independent storekeepers buy the scrip at from 65 to 85 per cent of its face value'
			),
			FISHBACK_1986('In West Virginia in 1908 some')
		]
	},
	{
		years: [1912, 1912] as [number, number],
		value: 1 / 0.9,
		tier: 'D' as const,
		source: 'us-coal-scrip',
		how: `In Colorado, up to the end of 1912, a miner who left could not cash his scrip with the company. He sold it to a saloon-keeper or storekeeper at a 10 percent discount, so for 90 cents (derived), said John R. Lawson of the miners’ union to a federal commission. ${TYPICAL}`,
		cites: [
			CIR_1916([
				'January 1, 1913, the Colorado Fuel & Iron Co. posted notices that scrip should be abolished from among their camps.',
				'give it to them at a 10 per cent discount'
			])
		]
	},
	{
		years: [1922, 1922] as [number, number],
		value: 1 / 0.85,
		low: 1 / 0.9,
		high: 1 / 0.8,
		tier: 'D' as const,
		source: 'us-coal-scrip',
		how: `In Alabama in late 1922 the US Coal Commission found scrip cashed between paydays at 10 percent off at two mines, and at 20 percent off by one company’s storekeeper, so for 80 to 90 cents; the middle is used (derived). Its report is read as a federal report of 1936 quotes it. ${TYPICAL}`,
		cites: [
			NRA_1936(32, 'The discount rate between pay days was said to be 10 per cent.'),
			NRA_1936(33, 'practice of discounting at 20 per cent'),
			NRA_1936(
				31,
				'The field work for this part of the study was conducted in the latter part of 1922.'
			)
		]
	},
	{
		years: [1934, 1934] as [number, number],
		value: 1 / 0.8,
		low: 1 / 0.85,
		high: 1 / 0.75,
		tier: 'D' as const,
		source: 'us-coal-scrip',
		how: `A federal committee of 1934 found that workers usually lost 15 to 25 percent when they sold scrip for cash, so 75 to 85 cents; the middle is used (derived). In all, the discount ran from 10 to 30 percent. It looked at lumber, steel and textile companies as well as coal. ${TYPICAL}`,
		cites: [
			MLR_1935([
				'customarily discount scrip for cash at a loss of from 15 to 25 percent and sometimes more',
				'The rate of discount varies from 10 to 30 percent'
			])
		]
	}
];
