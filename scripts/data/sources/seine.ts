/**
 * The assignat and the mandat territorial, France's paper money of 1790–1797 (R-094), valued in
 * coin by the Seine's table of depreciation: _Tableau de dépréciation du papier-monnaie dans le
 * département de la Seine_ (an V–VI, 1797), drawn up under the law of 5 messidor an V for settling
 * private debts. It gives the value in coin of 100 livres in assignats by ten days from January
 * 1791, by five days from September 1795 to 8 June 1796, and of 100 livres in mandats by five days
 * from 21 March to 18 July 1796. Read from the page images of both printings (archive.org
 * `tableaudedprciat00sein_0` and `tableaudedprciat00sein`); the 248 rows and the arithmetic are in
 * docs/research/investigations/R-094-assignats/.
 *
 * Each year's point is the mean over its days of 100 / value (derived): paper livres for one livre
 * of coin, times the coin livre's livres to the ounce of silver (wailly.ts), so the paper converts
 * through the livre tournois in its own year and on with French prices. 1790 at par, D (the
 * user's choice, 2026-12-16): the table starts on 1 January 1791, at 91 l 10 s.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, wiki } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { LAST, livreAnchors } from './wailly.js';

/** Paper livres for one livre of coin, the mean over each year's days (derived). */
const ASSIGNAT: Record<number, { days: number; perCoin: number }> = {
	1791: { days: 365, perCoin: 1.1939 },
	1792: { days: 366, perCoin: 1.6512 },
	1793: { days: 365, perCoin: 2.4709 },
	1794: { days: 365, perCoin: 3.0206 },
	1795: { days: 365, perCoin: 46.0916 },
	// 1 January to 8 June, the table's last assignat figure.
	1796: { days: 160, perCoin: 290.1651 }
};
/** 21 March to 18 July 1796. */
const MANDAT = { year: 1796, days: 120, perCoin: 10.0182 };

const TABLE = book('seine-1797', 6, [
	'Arrête le Tableau de dépréciation du papier-monnaie dans le Département de la Seine',
	'depuis le premier Janvier 1791'
]);
const SLUGGISH = doc('harris-1930', 'moved more sluggishly');
const LEGAL_TENDER = wiki('Assignat', 'On 17 April 1790, the notes were declared legal tender');

/** Livres of coin to the ounce of silver in each year; the last standard after 1795. */
const coin = new Map(livreAnchors().map((a) => [a.year, a.value]));
const livresPerOunce = (year: number) => coin.get(Math.min(year, LAST))!;

const TIERS: Record<number, { tier: Tier; note: string }> = {
	1791: { tier: 'C', note: '' },
	1792: { tier: 'C', note: '' },
	1793: { tier: 'C', note: '' },
	1794: { tier: 'C', note: '' },
	1795: {
		tier: 'C',
		note: 'The year’s mean hides most of its fall: 100 livres in assignats were worth 21 livres in coin early in January and under 1 livre by December.'
	},
	1796: {
		tier: 'D',
		note: 'To 8 June only; the assignats were then being exchanged for mandats, and the table stops.'
	}
};

const yearly: AncientAnchor[] = Object.entries(ASSIGNAT).map(([y, { days, perCoin }]) => {
	const year = Number(y);
	const { tier, note } = TIERS[year]!;
	return {
		year,
		span: 0,
		value: perCoin * livresPerOunce(year),
		tier,
		source: 'seine-1797',
		note: `Assignats, ${year}: ${perCoin.toFixed(3)} livres for one livre in coin, the mean of ${days} days of the Seine’s table of depreciation (1797), valued at the coin livre’s silver. ${note ? `${note} ` : ''}The departments’ tables followed coin and partly goods, and so moved “${SLUGGISH.quote as string}” than the Treasury’s (Harris 1930). ${citeText(TABLE)} ${citeText(SLUGGISH)}`
	};
});

const PAR: AncientAnchor = {
	year: 1790,
	span: 0,
	value: livresPerOunce(1790),
	tier: 'D',
	source: 'seine-1797',
	note: `Assignats, 1790: at par with the coin livre. They became legal tender on 17 April 1790; no table covers that year, and by 1 January 1791 100 livres in assignats were worth 91 l 10 s in coin (the Seine’s table). ${citeText(LEGAL_TENDER)} ${citeText(TABLE)}`
};

export const ASSIGNAT_SERIES: AncientSeries = {
	id: 'X-FRA',
	hub: 'XAG',
	reach: 0,
	anchors: [PAR, ...yearly]
};

export const MANDAT_SERIES: AncientSeries = {
	id: 'X-FRM',
	hub: 'XAG',
	reach: 0,
	anchors: [
		{
			year: MANDAT.year,
			span: 0,
			value: MANDAT.perCoin * livresPerOunce(MANDAT.year),
			tier: 'D',
			source: 'seine-1797',
			note: `Mandats territoriaux, 1796: ${MANDAT.perCoin.toFixed(3)} livres for one livre in coin, the mean of ${MANDAT.days} days of the Seine’s table (21 March – 18 July), valued at the coin livre’s silver. 100 livres in mandats were worth 34 l 9 s in coin in the first days of Germinal and 5 l 10 s 10 d by mid-July; their forced circulation ended that month. ${citeText(TABLE)}`
		}
	]
};

export const SEINE_CITES = [TABLE, SLUGGISH, LEGAL_TENDER];

export const PAPER_LIVRES: Currency[] = [
	{
		id: 'X-FRA',
		name: 'French assignat',
		aliases: [
			'assignat',
			'assignats',
			'livre assignat',
			'paper livre',
			'papier-monnaie',
			'French Revolution',
			'France'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Legal tender from April 1790; the table's last figure is 8 June 1796, when they were being
		// exchanged for mandats.
		validFrom: 1790,
		validTo: 1796,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Assignat'
	},
	{
		id: 'X-FRM',
		name: 'French mandat territorial',
		aliases: ['mandat', 'mandats', 'mandats territoriaux', 'Directory', 'France'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Issued from March 1796; forced circulation ended in July 1796, withdrawn in February 1797.
		validFrom: 1796,
		validTo: 1797,
		kind: 'national',
		metal: 'XAG'
	}
];
