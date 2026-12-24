/**
 * Guadeloupe's franc, 1862–1882 (R-104): no quotation is known between the bank's premium of 1861
 * (under 1%, Denizet p. 170) and 1883's 1%, so 1% is carried between them. E, which only an anchored
 * series can carry; the quoted years are yearly points (curation.ts GUADELOUPE_PREMIUM).
 */
import { book, citeText } from '../cite.js';
import type { AncientSeries } from './ancient.js';

/** After the banks' treaties of 1860 with the Comptoir d'escompte. */
export const DENIZET_1861 = book('denizet-1899', 170, [
	'30 juin 1861, les Banques de la Martinique et la Guadeloupe ont déjà émis',
	'de mandats, avec moins de 1'
]);

export const GUADELOUPE_CARRIED: AncientSeries = {
	id: 'X-GPF',
	hub: 'X-FRR',
	reach: 0,
	anchors: [
		{
			year: 1872,
			span: 10,
			value: 1.01,
			tier: 'E',
			source: 'denizet-1899',
			note: `No quotation is known for 1862–1882: a premium of 1% on bills on Paris is carried between the 1% of 1861 and that of 1883. ${citeText(DENIZET_1861)}`
		}
	]
};
