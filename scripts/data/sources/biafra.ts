/**
 * The Biafran pound, 1968–1970 (R-097). Issued from 29 January 1968 by the Bank of Biafra, whose decree
 * kept "the existing parity of the Nigerian pound"; no bank outside Biafra took it. The one price found
 * for it in other money is from just after the surrender of January 1970, when dealers gave a Nigerian
 * pound for fifty (Symes 1997). 1968 and 1969 are left without a rate: the par is nominal, and prices
 * inside the blockade measure scarcity as much as the money (400 per cent up in two years, New York
 * Times, 25 September 1969, as Omaka cites it).
 */
import { citeText, doc, read } from '../cite.js';
import type { AncientSeries } from './ancient.js';

export const SYMES_ISSUE = doc('symes-biafra', [
	'I have today signed a decree introducing Biafran currency notes which will be the legal tender throughout the Republic of Biafra.',
	'will be issued to the public on January 29, 1968.'
]);
export const SYMES_PAR = doc(
	'symes-biafra',
	'The Bank shall maintain existing parity of the Nigerian pound.'
);
const SYMES_FIFTY = doc('symes-biafra', [
	'At the end of the civil war there was a critical shortage of the new Nigerian currency',
	'many believing one rumour that twenty Biafran pounds would be given the value of one Nigerian pound',
	'speculators who were purchasing them at fifty Biafran pounds to one Nigerian pound'
]);
export const SYMES_END = doc(
	'symes-biafra',
	'there would be no exchange of Biafran currency for Nigerian currency, deciding instead to pay a flat rate of twenty Nigerian pounds to each depositor of Biafran or old Nigerian currency'
);
const OMAKA_PRICES = read(
	'Omaka, A. O. (2014). Mercy Angels: The Joint Church Aid and the Humanitarian Response in Biafra, 1967–1970. Ph.D. thesis, McMaster University, p. 146',
	'https://prod-ms-be.lib.mcmaster.ca/server/api/core/bitstreams/5fd20575-3e26-4920-af44-3126dc695382/content',
	'A cup of garri (cassava flour, a staple, which Biafrans could easily get pre-war) cost a pound compared to the prewar price of 10 cups a shilling.'
);

/** The Nigerian pound's official dollars in 1970. */
const NIGERIAN_POUND_USD = 2.8;

export const BIAFRA: AncientSeries = {
	id: 'X-NGB',
	hub: 'USD',
	reach: 0,
	anchors: [
		{
			year: 1970,
			span: 0,
			value: 50 / NIGERIAN_POUND_USD,
			low: 20 / NIGERIAN_POUND_USD,
			high: 50 / NIGERIAN_POUND_USD,
			tier: 'E',
			source: 'symes-biafra',
			note: `Fifty Biafran pounds to one Nigerian pound, what dealers paid just after the war ended in January 1970, taken to the dollar at the Nigerian pound’s official 2.80 (derived). The state that had issued it was gone, and the dealers were betting on an exchange that never came; a rumour had it at twenty. No price in other money was found for 1968 or 1969. The Bank of Biafra kept its pound equal to Nigeria’s by decree, but in 1969 a cup of garri, once ten to the shilling, cost a pound. ${[SYMES_FIFTY, SYMES_PAR, OMAKA_PRICES].map(citeText).join(' ')}`
		}
	]
};

export const BIAFRA_CITES = [SYMES_ISSUE, SYMES_PAR, SYMES_FIFTY, SYMES_END, OMAKA_PRICES].map(
	(cite, i) => ({ label: `Biafran pound ${i}`, cite })
);
