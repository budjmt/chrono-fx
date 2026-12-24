/**
 * Notes on a currency's data that no single rate carries, such as why its first years have no
 * rate, shown in its details (Details.notes).
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';

const ia = (item: string, leaf?: string) =>
	`https://archive.org/details/${item}${leaf ? `/page/${leaf}` : ''}`;

interface Note {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

export const NOTES: Note[] = [
	{
		// R-039 (2026-12-13): the user chose to keep the tael's start in 1843, with this note.
		id: 'X-CNT',
		text: 'Shanghai’s foreign banks and merchants kept their accounts and quoted exchange in Carolus (Spanish) dollars until February 1857. In March 1857 the banks moved the accounts to Shanghai taels, unit for unit, so there is no rate for the tael before 1857: amounts of 1843–56 were Spanish dollars.',
		cites: [
			book(
				'morse-1910-1',
				471,
				'on a given day the banks transferred the accounts kept with them, unit for unit, from a currency of which the unit contained'
			)
		]
	},
	{
		id: 'X-HUT',
		text: 'The tax pengő began as a unit for taxes and the budget, and its notes became legal tender on 9 July 1946. It was set in ordinary pengő every day: at par on 1 January 1946, and at two sextillion (2 × 10²¹) by 31 July. No one rate holds for the year, so choose a month or a day of it. At its changeover on 1 August it was 200 million to the forint.',
		cites: [
			wiki('Hungarian pengő', [
				'by setting the value of the adópengő in terms of regular pengős every day',
				'on 9 July the same year, the tax bills became legal tender'
			])
		]
	},
	// What a commodity money was worth in the currency, in one named place or law: examples, not rates.
	{
		id: 'X-VAC',
		text: 'Debts in Virginia were often stated in tobacco. An act of 1758 let the payer settle them in money at 16s 8d a hundred pounds of net tobacco: 2d a pound, so £1 for 120 pounds (derived). It was to run for a year and left some debts out, and the king disallowed it in 1759. It is the law’s rate for a debt, not tobacco’s market price.',
		cites: [
			doc('va-act-1758', [
				'at the rate of sixteen shillings and eight pence for every hundred pounds of nett tobacco',
				'at the option of the payer'
			]),
			doc('ev-two-penny-acts', 'disallowed, void, and of none effect')
		]
	},
	{
		id: 'X-MDC',
		text: 'Tobacco was money in Maryland too. At the Rock Creek warehouse the unclaimed tobacco of 1761 sold for 13s 3d a hundredweight, 1.59d a pound. From 1764 to 1769 its inspectors reckoned 1½d a pound in their accounts, £1 to 160 pounds, a price the Assembly had set. These are one sale and one warehouse’s accounts, not a rate for tobacco notes.',
		cites: [
			book('willis-2007', 23, [
				'13 shillings 3 pence per hundredweight or 1.59 pence/lb. (Maryland currency)',
				'£1 currency equaling 160 pounds of tobacco'
			])
		]
	},
	{
		id: 'X-ATT',
		text: 'Bars of black salt (amoles) passed as money in Ethiopia. In 1841–42 merchants, whom Harris describes trading in enslaved people, bought them at twenty-five to a thaler on the Wollo and Argobba frontiers and sold them for more in Shoa. It is one reported purchase, with no weight for the bars, not a rate for the country. Gondar’s market has the most reports, in bars to the thaler: 22, often 15, in 1830; 28, then 22 when the salt road was cut, in 1833; 30 to 40 about 1840–43; 30 in 1861–62; 20 in 1881; and 5 to 6 in 1900, when raids had ruined its trade. The bars differed in weight, and the years between have no figure.',
		cites: [
			doc('harris-1844-1', [
				'they pass as a currency',
				'being bought on the frontier at the rate of twenty-five for a German crown'
			]),
			read(
				'Gobat, S. (1834). Journal of a Three Years’ Residence in Abyssinia. London: Hatchard, p. 76',
				ia('journalathreeye00leegoog'),
				'At Gondar it is worth twenty-two, but often not more than fifteen.'
			),
			read(
				'Rüppell, E. Reise in Abyssinien, vol. 2, p. 231',
				ia('reiseinabyssinie02rupp'),
				'das Verhältniss des Thalers zum Salz von acht und zwanzig auf zwei und zwanzig Stück'
			),
			read(
				'Ferret, P. V. A. and Galinier, J. G. (1847). Voyage en Abyssinie, vol. 1. Paris: Paulin, p. 453',
				ia('voyageenabyssin00galigoog'),
				'Quantité de sels pour un thalaris'
			),
			read(
				'Heuglin, T. von (1868). Reise nach Abessinien. Jena: Costenoble, p. 252',
				ia('reisenachabessin00heug'),
				'in Gondar 30 Stücke für einen Thaler'
			),
			read(
				'Rohlfs, G. (1883). Meine Mission nach Abessinien. Leipzig: Brockhaus, p. 267',
				ia('meinemissionnac00rohlgoog'),
				'Der Thaler hatte hier einen Werth von zwanzig Amolen.'
			),
			read(
				'Powell-Cotton, P. H. G. (1902). A Sporting Trip through Abyssinia. London: Rowland Ward, p. 301',
				ia('sportingtripthro00powe'),
				'so low has the state of trade fallen that only five to six salts go to a dollar'
			)
		]
	},
	{
		id: 'X-XWP',
		text: 'Manillas, rings of copper alloy, were money in south-eastern Nigeria until the government bought them in, from 1 October 1948 to 31 March 1949. It paid 3d for an Okpoho, 1d for an Okombo and a halfpenny for an Abi: 4, 12 and 24 to the shilling (derived). About 32½ million were withdrawn. These are the rates of the redemption. Before it a manilla’s worth moved with the season and the palm-oil trade.',
		cites: [
			read(
				'Bell, A. S., “The Manilla Token”, The Numismatist, August 1950, p. 521',
				ia('Numismatist1950August', 'n55'),
				[
					'The face values given were used in redeeming the manillas, pegged for the final period of six months.',
					'the rate of the manilla varied tremendously according to the season'
				]
			),
			read(
				'Colonial Office. Annual Report on Nigeria for the Year 1949, p. 37',
				'https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20Reports%20Nigeria/Nigeria%20colonial%20report%201949.pdf#page=40',
				'ended on 31st March, 1949'
			)
		]
	},
	{
		id: 'X-XBS',
		text: 'Two receipts from Girsu, of the fourth year of Šū-Suen of Ur, value barley at a shekel of silver a gur (300 litres): 134 gur at 134 shekels, and 60 gur at 60. These are values in an account, at the norm of the time, not market prices.',
		cites: [
			doc('cripps-2017', [
				'134 gur equivalent to silver of 134 shekels',
				'60 gur equivalent to 60 shekels of silver'
			])
		]
	}
];

export const NOTE_CITES = NOTES.map((n) =>
	n.cites.map((cite) => ({ label: `NOTES.${n.id}`, cite }))
).flat();

/** For the details file. */
export function notesByCurrency(): Record<CurrencyId, CurrencyNote[]> {
	const out: Record<CurrencyId, CurrencyNote[]> = {};
	for (const n of NOTES)
		(out[n.id] ??= []).push({
			text: n.text,
			sources: n.cites.map((c) => ({ citation: c.citation, url: c.url }))
		});
	return out;
}
