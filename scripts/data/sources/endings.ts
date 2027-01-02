/**
 * Why a currency that ended has no successor: it was not exchanged for, or turned into, any other
 * money. Cited, and shown in its details where a successor would be (Details.endings). The doc
 * grade counts one as "what it became" (scripts/data/doc-score.ts).
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
import { SYMES_END } from './biafra.js';
import { CHITA_BARRED, FER_END } from './far-east-roubles.js';
import { USHMM_LODZ } from './ghetto-money.js';
import { held } from './held.js';
import { MOURA_COINS, NO_LONGER_CURRENT } from './khmer-coins.js';

interface Ending {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

export const ENDINGS: Ending[] = [
	{
		// R-175.
		id: 'X-XAS',
		text: 'Nothing was exchanged for it: silver by weight took its place from the reign of Sargon II (722–705 BCE) on, and copper was paid now and then until the empire fell.',
		cites: [
			held('X-XAS', 'silver replaces copper as the most frequently used metal.'),
			held('X-XAS', 'still attested occasionally until the end of the Assyrian empire.')
		]
	},
	{
		// R-079 (2026-12-17).
		id: 'X-HKJ',
		text: 'Nothing was exchanged for it: Japan’s Ministry of Finance declared all military yen void on 6 September 1945.',
		cites: [
			wiki(
				'Japanese military currency (1937–1945)',
				'On 6 September 1945, the Japanese Ministry of Finance announced that all military yen became void, reducing the military yen to useless pieces of paper.'
			)
		]
	},
	{
		id: 'X-UAO',
		text: 'Nothing was exchanged for it: after the Soviet return in 1944 the notes were declared invalid and destroyed, and people who held them were prosecuted as collaborators. The Soviet rouble came back into use.',
		cites: [
			doc(
				'dewiki-karbowanez',
				'Nach der sowjetischen Machtübernahme der Ukraine wurden die Karbowanez- und Reichsmarkscheine außer Kurs gesetzt und vernichtet.'
			)
		]
	},
	{
		// R-095.
		id: 'X-MMJ',
		text: 'Nothing was exchanged for it: in 1945 the occupation currency was declared worthless, and Burma went back to its own rupee at its pre-war value.',
		cites: [
			wiki(
				'Burmese rupee',
				'In 1945, the Japanese occupation currency was declared worthless and Burma reverted to using Indian coinage and its own rupee paper money'
			)
		]
	},
	{
		id: 'X-PHJ',
		text: 'Nothing replaced it at a rate: by the end of 1944 the notes were practically worthless, and the scale that Philippine courts recognised for valuing them gives them no value after January 1945.',
		cites: [
			book('gibbs-1949', 431, [
				'toward the end of the year, this money was practically worthless.',
				'a scale was prepared which is now generally re',
				'120 .-00 None'
			])
		]
	},
	{
		id: 'X-USN',
		text: 'No currency replaced it. The bills went on passing until after 1790, when they were taken in subscriptions to the stock that funded the national debt; Massachusetts settled for them at four for one of specie.',
		cites: [
			doc(
				'bullock-1895',
				'they continued to circulate until after 1790, when they were received in subscription to the stocks created in order to fund the national debt.'
			),
			doc('felt-1839', 'The last paper is to be settled for at the rate of four for one of specie.')
		]
	},
	{
		// R-079 (2026-12-16): the user asked for a cited reason where a currency has no successor.
		id: 'X-XCD',
		text: 'Nothing replaced it. Its notes became worthless when the Confederate armies surrendered in April 1865, and the Fourteenth Amendment (1868) made the Confederacy’s debts, its notes among them, void: neither the United States nor any state would pay them.',
		cites: [
			book(
				'burdekin-weidenmier-2002',
				10,
				'continued until Confederate currency was rendered essentially worthless with the surrenders of General Lee and General Johnston in April 1865'
			),
			doc('nara-amendments-11-27', [
				'Ratified July 9, 1868.',
				'But neither the United States nor any State shall assume or pay any debt or obligation incurred in aid of insurrection or rebellion against the United States'
			])
		]
	},
	{
		// R-096.
		id: 'X-UAN',
		text: 'Nothing was exchanged for it: the Soviet government decreed that Ukrainian money was no longer lawful. In the west of the country the notes passed until 1921.',
		cites: [
			read(
				'Дмитрієнко М. Ф., Лисенко О. Є. Національна валюта України (1918–1919 рр.). Український історичний журнал, 1994, № 6, p. 40',
				'https://nasu-periodicals.org.ua/index.php/uhj/article/download/21419/20317/39766',
				'Радянський уряд спеціальним декретом оголосив українські гроші незаконним засобом платежів'
			)
		]
	},
	{
		id: 'X-RUV',
		text: 'The government that issued it ended with the evacuation of Crimea in November 1920. No exchange of its notes for other money was found.',
		cites: [
			wiki(
				'South Russia (1919–1920)',
				'The Whites were defeated at the Siege of Perekop in November 1920'
			)
		]
	},
	{
		id: 'X-PLE',
		text: 'In the summer of 1944 the German authorities destroyed the ghetto. They deported almost everyone still there to the German killing centres at Chełmno and Auschwitz-Birkenau, and murdered most of them. The receipts had been good only inside the ghetto.',
		cites: [
			USHMM_LODZ([
				'In June and July 1944 the Germans resumed deportations from Łódź, and about 7,000 Jews were sent to Chełmno.',
				'The Germans deported almost all of the surviving ghetto residents to the Auschwitz-Birkenau killing center in August 1944.',
				'murdering most of its remaining inhabitants at killing centers'
			])
		]
	},
	{
		id: 'X-RUP',
		text: 'The Primorye government lived on these notes from 5 June to 19 October 1920, then paid in small silver coin. No exchange for other money was found.',
		cites: [
			doc('pogrebetsky-1924', [
				'в течение периода с 5-го июня по 19 октября 1920 года',
				'ствовало на кредитные билеты своего выпуска'
			])
		]
	},
	{
		id: 'X-NGB',
		text: 'Nigeria did not exchange it. After the war ended in January 1970 the Central Bank of Nigeria paid each depositor of Biafran or old Nigerian money a flat £20, whatever the sum.',
		cites: [SYMES_END]
	},
	{
		id: 'X-RUC',
		text: 'Nothing was exchanged for it. The last notes were put out on 17 August 1920, and the Far Eastern Republic barred Semenov’s notes by its law of 15 November 1920.',
		cites: [CHITA_BARRED]
	},
	{
		id: 'X-RUF',
		text: 'Nothing was exchanged for it, and no law ended it. Coin was made lawful again on 16 May 1921, people stopped taking the paper, and by the start of 1922 it was worth nothing. Prices were then in gold roubles and silver coin.',
		cites: [FER_END]
	},
	// R-199 (2027-01-02): measures of value that were never exchanged for other money, and moneys whose
	// last year here is that of the last account found.
	{
		id: 'X-CNS',
		text: 'Nothing was exchanged for it. It was a measure of value in bronze inscriptions, and the app’s last ones are of about 900 BCE.',
		cites: [
			held(
				'X-CNS',
				'cowries began to assume the role of a standard of value only during the Middle Western Zhou period'
			)
		]
	},
	{
		id: 'X-INX',
		text: 'Nothing was exchanged for it. It was a measure for gifts, penances and barter, and no rate between it and a later coin is known.',
		cites: [held('X-INX', 'the unit was probably the cow')]
	},
	{
		id: 'X-IRO',
		text: 'Nothing was exchanged for it. It was a measure in religious law for contracts and fees, beside silver coins, and the app follows it to the end of Sasanian rule.',
		cites: [held('X-IRO', 'the fourth is the contract to the amount of an ox')]
	},
	{
		id: 'X-ITE',
		text: 'Nothing was exchanged for it: after the rebellion of 1848–1849 its coins “were demonetized without compensation”.',
		cites: [
			held(
				'X-ITE',
				'The coins were demonetized without compensation after the end of the rebellion'
			)
		]
	},
	{
		id: 'X-XOP',
		text: 'No exchange for other money was found. When the Japanese left, villagers still had many notes and gave them to American soldiers for cigarettes.',
		cites: [held('X-XOP', 'so villagers readily exchanged their notes for cigarettes')]
	},
	{
		id: 'X-TRR',
		text: 'No currency replaced it. It was a unit for trade between the Comecon countries, and could not be exchanged for their national money.',
		cites: [
			held(
				'X-TRR',
				'There was no possibility of exchanging defined amount of national currency for international currency.'
			)
		]
	},
	{
		id: 'ECV',
		text: 'It was a unit of account beside the sucre, and was “abolished with dollarization” in January 2000. The sucre, not this unit, became the US dollar.',
		cites: [wiki('Unidad de Valor Constante', 'and abolished with dollarization')]
	},
	{
		id: 'X-BRC',
		text: 'The app’s last year for it is that of the book its value comes from. The prison closed in 2002.',
		cites: [wiki('Carandiru Penitentiary', 'It was deactivated and partially demolished in 2002')]
	},
	{
		id: 'X-PTT',
		text: 'It may still be in use. The app’s only year for it is that of the study its value comes from.',
		cites: [held('X-PTT', 'the tobacco used in prison is divisible')]
	},
	{
		id: 'X-GBT',
		text: 'Tickets were used after 1869, the app’s last year with a value: a commission of 1871 still found them at a colliery in South Wales.',
		cites: [held('X-GBT', 'Instead you were given tommy tickets')]
	},
	{
		id: 'X-USG',
		text: 'It went on after 1977, the app’s last year with a value. Federal prisons banned smoking in about 2004, and mackerel took its place there.',
		cites: [held('X-USR', 'the cigarette pack, which was the earlier gold standard')]
	},
	{
		id: 'X-USP',
		text: 'It may still be in use. The app’s last year for it is that of the last account found.',
		cites: [held('X-USP', 'they are all prison currency that is the most commonly used')]
	},
	{
		id: 'X-USR',
		text: 'It may still be in use. The app’s last year for it is that of the last account found.',
		cites: [held('X-USR', 'pouches of Mackerel, and they are worth roughly $1.00')]
	},
	{
		id: 'X-GBV',
		text: 'It may still be in use. The app’s last year for it is that of the last account found.',
		cites: [
			held(
				'X-GBV',
				'They serve as the basic unit of currency for almost all transactions in a jail.'
			)
		]
	},
	{
		// R-175.
		id: 'X-KHT',
		text: 'No exchange for other money was found. Groslier, writing in 1921, says it had not been current since King Norodom’s reign. Moura still gave its value in 1883.',
		cites: [NO_LONGER_CURRENT, MOURA_COINS]
	}
];

export const ENDING_CITES = ENDINGS.map((e) =>
	e.cites.map((cite) => ({ label: `ENDINGS.${e.id}`, cite }))
).flat();

/** For the details file. */
export function endingsByCurrency(): Record<CurrencyId, CurrencyNote> {
	return Object.fromEntries(
		ENDINGS.map((e) => [
			e.id,
			{ text: e.text, sources: e.cites.map((c) => ({ citation: c.citation, url: c.url })) }
		])
	);
}
