/**
 * What British employers gave in place of wages, good at their own or an allied shop (R-191): the
 * counterpart of US coal scrip (coal-scrip.ts). The value is what a pound of tickets sold for in cash, not
 * its face. Each employer's tickets were its own, so every value is a typical one. The evidence is in
 * docs/research/investigations/R-191-company-camp-money/REPORT.md.
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { read } from '../cite.js';

/** In copyright: read in the previews of archive.org's own search (2027-01-02). */
export const HILTON_1960 = (page: number, quote: string | string[]) =>
	read(
		`Hilton, G. W. (1960). The Truck System, including a History of the British Truck Acts, 1465–1960. Cambridge: W. Heffer, p. ${page}`,
		`https://archive.org/details/trucksysteminclu0000geor/page/${page}`,
		quote
	);
export const TAN_2011 = (quote: string | string[]) =>
	read(
		'Tan, E. (2011). “Scrip as private money, monetary monopoly, and the rent-seeking state in Britain”, Economic History Review 64 (1), abstract',
		'https://doi.org/10.1111/j.1468-0289.2010.00549.x',
		quote
	);
export const SULLIVAN = (quote: string | string[]) =>
	read(
		'Sullivan, D. (1983). Navvyman, ch. 17; on the Victorian Web',
		'https://victorianweb.org/history/work/sullivan/17.html',
		quote
	);
export const COMMONS_1887 = (quote: string | string[]) =>
	read(
		'House of Commons, 28 April 1887, “Truck Bill—[Bill 109]”, Charles Bradlaugh, who brought in the Bill (Hansard)',
		'https://api.parliament.uk/historic-hansard/commons/1887/apr/28/truck-bill-bill-109',
		quote
	);
export const COMMONS_1869 = (quote: string | string[]) =>
	read(
		'House of Commons, 15 July 1869, “Scotland—Truck Act—Question” (Hansard, vol. 197, cols 1885–1886)',
		'https://api.parliament.uk/historic-hansard/commons/1869/jul/15/scotland-truck-act-question',
		quote
	);
/** A report of the Truck Commission's hearing, for the sign. */
export const PRESCOT_1871 = (quote: string | string[]) =>
	read(
		'Liverpool Mercury, 2 January 1871, “The Truck Commissioners at Prescot”; transcribed on Old Mersey Times',
		'https://www.old-merseytimes.co.uk/prescotwatchmakers.html',
		quote
	);

export const TRUCK_TICKETS: Currency = {
	id: 'X-GBT',
	name: 'Truck ticket (Britain)',
	aliases: [
		'truck system',
		'truck',
		'tommy ticket',
		'tommy shop',
		'tommy',
		'back line',
		'scrip',
		'company store',
		'miners',
		'navvies',
		'England',
		'Scotland',
		'Wales',
		'Staffordshire',
		'Lanarkshire'
	],
	minorUnits: 2,
	issuers: [],
	region: 'europe',
	// The first and last years with a price; tickets are older, and outlasted 1869.
	validFrom: 1829,
	validTo: 1869,
	kind: 'private',
	wiki: 'Truck wages'
};

const TYPICAL =
	'Each employer’s tickets were its own, so this is a typical price. It is a historian’s figure from newspapers of the year, which were not read.';
/** Pounds of tickets to a pound in cash. */
export const TICKET_PRICES = [
	{
		years: [1829, 1829] as [number, number],
		value: 1 / 0.825,
		low: 1 / 0.85,
		high: 1 / 0.8,
		tier: 'D' as const,
		source: 'hilton-truck',
		how: `In 1829 tickets were said to pass at 15 to 20 percent off, so a pound of them for 16 to 17 shillings in cash; the middle is used (derived). ${TYPICAL}`,
		cites: [
			HILTON_1960(26, [
				'the discount at which tickets for goods at truck shops were bought and sold',
				'In 1829 such tickets were said to circulate at discounts of 15 to 20 per cent.'
			])
		]
	},
	{
		years: [1869, 1869] as [number, number],
		value: 1 / 0.75,
		tier: 'D' as const,
		source: 'hilton-truck',
		how: `In Scotland in 1869 a journalist found “back lines” on the truck shops selling at about 25 percent off, so a pound of them for about 15 shillings in cash (derived). The Home Secretary would not vouch for each case his newspaper reported, but had very little doubt that the law was widely broken. ${TYPICAL}`,
		cites: [
			HILTON_1960(26, 'on the Scottish truck shops selling at discounts of about 25 per cent.'),
			COMMONS_1869([
				'He would not, however, vouch for the accuracy of those reports as they bore on each particular case.',
				'very little doubt that there was a very wide and systematic'
			])
		]
	}
];
