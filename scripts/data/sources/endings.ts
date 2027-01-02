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
		// R-175, these seven and X-MYT.
		id: 'X-CNV',
		text: 'Qin conquered these states one by one between 256 and 225 BCE. Its own round coin became the standard of the empire. No rate at which spades were exchanged for it is known.',
		cites: [
			book(
				'von-glahn-1996',
				25,
				'eventually became the standard form of currency when Qin vanquished all of its rivals'
			)
		]
	},
	{
		id: 'X-CND',
		text: 'Qin conquered Yan in 222 BCE and Qi in 221. Its own round coin became the standard of the empire. No rate at which knives were exchanged for it is known.',
		cites: [
			book(
				'von-glahn-1996',
				25,
				'eventually became the standard form of currency when Qin vanquished all of its rivals'
			)
		]
	},
	{
		id: 'X-CNI',
		text: 'No end is recorded. The years here are those about the one description, of the 1070s.',
		cites: [held('X-CNI', 'used in commercial transactions')]
	},
	{
		id: 'X-XAN',
		text: 'No end is recorded: the period of the texts that show it closes in the 11th century BCE. When contracts are found again, from 835 BCE, they are paid in bronze.',
		cites: [held('X-XAB', 'Bronze is attested as currency over a period of 48 years (835-788 BC)')]
	},
	{
		id: 'X-XAB',
		text: 'Nothing was exchanged for it. Copper by weight was paid beside it from 803 BCE, and bronze isn’t found in contracts after 788 BCE.',
		cites: [held('X-XAB', 'Bronze is attested as currency over a period of 48 years (835-788 BC)')]
	},
	{
		id: 'X-GBY',
		text: 'Nothing is known to have been exchanged for them. Viking attacks and civil war were long thought to have stopped them about 867, but finds show that they were made and used into the late 870s.',
		cites: [
			held(
				'X-GBY',
				'production and circulation of Northumbrian pennies continued into the late 870s, a decade at least after it was assumed to have ceased.'
			)
		]
	},
	{
		id: 'X-YED',
		text: 'Its neighbour Himyar, which struck silver, conquered the kingdom about 300 CE. No exchange of the coins is recorded.',
		cites: [
			read(
				'CoinWeek, Ancient Coinage of Yemen',
				'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
				'until it was eventually absorbed by Himyar'
			)
		]
	},
	{
		id: 'X-MYT',
		text: 'The sultans’ own tin coins took their place, from about 1456 on the evidence of a dated one. No rate between block and coin is recorded.',
		cites: [held('X-MYC', 'A hundred were worth eleven reis and four ceitis')]
	},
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
		text: 'Cowries gave way slowly to bronze. Under the Western Zhou, raw copper passed by weight beside them. Bronze coins shaped like spades and knives followed from about the 5th century BCE.',
		cites: [
			book(
				'peng-1994-early',
				20,
				'the early years of Western Zhou, raw copper had become an important instrument'
			),
			book(
				'von-glahn-1996',
				25,
				'The earliest currencies issued by a ruling authority were made of bronze and cast in the shapes of spades and knives.'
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
		text: 'It was a measure, not a coin, so nothing replaced it. Religious law valued contracts and fees by the ox, and silver money did the paying. Silver drachms were still struck after the Arab conquest.',
		cites: [
			read(
				'The Zend-Avesta, part I: The Vendîdâd (J. Darmesteter, Trans., 1880). Sacred Books of the East IV. Oxford, p. 35',
				'https://archive.org/details/MullerSacredBooksOfTheEastVolIV1880TheZendAvesta',
				'the fourth is the contract to the amount of an ox'
			),
			read(
				'Bates, M. L. (1995). Dirham ii. In the Islamic period. Encyclopædia Iranica, p. 1 of the online text',
				'https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/',
				'it was natural that they allowed minting of silver coins like those of the Sasanians to continue when they conquered Persia in the mid-7th century'
			)
		]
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
		text: 'It was the money of one prison, Carandiru in São Paulo, which closed in 2002.',
		cites: [wiki('Carandiru Penitentiary', 'It was deactivated and partially demolished in 2002')]
	},
	{
		id: 'X-PTT',
		text: 'It may still be in use. Prisoners were paying each other in it in 2023, when it was studied, and nothing is known to have replaced it since.',
		cites: [held('X-PTT', 'the tobacco used in prison is divisible')]
	},
	{
		id: 'X-GBT',
		text: 'Paying wages in tickets was illegal in many trades from 1831, yet a commission of 1871 still found them at a colliery in South Wales. In 1887 the law was widened to nearly all manual workers, who had to be paid in coin.',
		cites: [
			wiki(
				'Truck Acts',
				'made this practice illegal in many trades, and the law was extended to cover nearly all manual workers in 1887'
			),
			held('X-GBT', 'Instead you were given tommy tickets')
		]
	},
	{
		id: 'X-USP',
		text: 'Stamps were still money when federal prisoners last described them, in 2022 and December 2024. Neither account says that anything had replaced them. New supply was falling, as stamps were taken off incoming mail.',
		cites: [
			read(
				'Prison Journalism Project, “Prison Currency”, 21 January 2022',
				'https://prisonjournalismproject.org/2022/01/21/prison-currency/',
				'Incoming mail in the BOP has the stamps removed, pretty much eliminating any “new” used stamps.'
			),
			read(
				'More Than Our Crimes, “Prisonomics: the Economy of Necessity”, a federal prisoner’s account, 9 December 2024',
				'https://morethanourcrimes.org/?p=2328',
				'We can’t get dollars easily here, so we use stamps.'
			)
		]
	},
	{
		id: 'X-USR',
		text: 'Mackerel pouches were still money when last described: a prisoner at Morgantown wrote in December 2025 that trade there “runs on pouches of mackerel”. The account names nothing that had replaced them. Some other prisons used stamps.',
		cites: [
			read(
				'Bitcoin Magazine, “Samourai Letter #2: Notes From The Inside”, from Morgantown, written 26 December 2025',
				'https://bitcoinmagazine.com/culture/samourai-letter-2-notes-from-the-inside',
				[
					'The shadow economy of FPC Morgantown runs on pouches of mackerel.',
					'like other prisons, stamps'
				]
			)
		]
	},
	{
		id: 'X-GBV',
		text: 'Capsules were still money when last described. A prisoner wrote in September 2024 that they were “the basic unit of currency for almost all transactions in a jail”, and named nothing that had replaced them.',
		cites: [
			read(
				'“Diary of a Secret Prisoner: Falling in debt inside can be fatal”, The Telegraph, 23 September 2024, as carried by Yahoo News',
				'https://www.yahoo.com/news/diary-secret-prisoner-falling-debt-091500503.html',
				'They serve as the basic unit of currency for almost all transactions in a jail.'
			)
		]
	},
	{
		// R-175.
		id: 'X-KHT',
		text: 'No exchange for other money was found. Groslier, writing in 1921, says it had not been current since King Norodom’s reign. Moura still gave its value in 1883.',
		cites: [NO_LONGER_CURRENT, MOURA_COINS]
	},
	{
		id: 'X-XBD',
		text: 'The bodo never gave way to another money. Herders went on counting livestock in it beside money, and still do in Mongolia and Tuva. In Tuva a tax before 1925 took two lan of silver a bodo.',
		cites: [
			read(
				'Tyukhteneva, S. P. (2017). One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples (in Russian). Bulletin of the Kalmyk Institute for Humanities of the RAS, 33(5), p. 136',
				'https://kigiran.elpub.ru/jour/article/download/533/1748',
				'2 лана с одного бодо скота'
			),
			read(
				'Tyukhteneva, S. P. (2017). One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples (in Russian). Bulletin of the Kalmyk Institute for Humanities of the RAS, 33(5), p. 130',
				'https://kigiran.elpub.ru/jour/article/download/533/1748',
				'Since earliest times to the present days Central Asian livestock breeders have been using the term bodo'
			)
		]
	},
	{
		id: 'X-DOR',
		text: 'It ended under Spanish rule (1861–1865). A witness told the American commission of 1871 that Spain guaranteed the old paper, and that it was redeemed at 250. The paper decreed on 23 October 1865 was a new issue.',
		cites: [
			read(
				'Report of the Commission of Inquiry to Santo Domingo (1871). Washington: Government Printing Office, p. 274',
				'https://archive.org/details/cu31924021083344',
				'the Spaniards guaranteed the Dominican currency, which was afterward redeemed at 250.'
			),
			read(
				'García, J. G. Compendio de la historia de Santo Domingo, vol. 4, p. 190',
				'https://archive.org/details/compendiodelahis04garc',
				'de las emisiones correspondientes á las decretadas el 23: de octubre de 1865'
			)
		]
	},
	{
		id: 'X-MXQ',
		text: 'Cloaks didn’t give way to the dollar directly. They were valued in cacao beans, which went on as small money beside Spanish silver until the end of colonial rule. When cloaks stopped serving as money isn’t settled.',
		cites: [
			book('seeger-1978', 172, [
				'Cacao continued to use as money to the end of the colonial period',
				'Markets throughout the colonial period dealt in simple barter, cacao, and metallic coins simultaneously'
			]),
			book(
				'seeger-1978',
				168,
				'lists gold as third most important medium of exchange after cacao and cotton cloth'
			)
		]
	},
	{
		id: 'X-BOC',
		text: 'Coca did not turn into silver money. At Potosí, a silver town, it was money beside silver and was itself priced in Spanish pesos. Silver was there before 1587 and went on.',
		cites: [
			read(
				'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, p. 14',
				'https://archive.org/details/monedasusadaspor00medi',
				'á los principios no había moneda sino la plata por peso era el'
			),
			read(
				'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, p. 11',
				'https://archive.org/details/monedasusadaspor00medi',
				'En el Perú sirve de lo mismo la coca'
			)
		]
	},
	{
		id: 'X-XGK',
		text: 'Corinth struck its own staters until it joined the Achaean League in 243 BCE. It then struck the League’s coins, which became the chief money of the Peloponnese. Rome destroyed the city in 146 BCE and its coinage ceased.',
		cites: [
			doc('head-1911-corinth', 'until it became a member of the Achaean League'),
			read(
				'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 408',
				'https://snible.org/coins/hn/peloponnesus.html',
				'the Federal coinage of the Achaean League became little by little the chief currency in Peloponnesus'
			),
			read(
				'Coupar, S.-A. (2000). The chronology and development of the coinage of Corinth to the Peloponnesian War (PhD thesis, University of Glasgow), pp. 40–41',
				'https://theses.gla.ac.uk/2557/1/2000couper1phd.pdf',
				'The coinage ceased altogether in 146BC when the Romans destroyed the city of Corinth'
			)
		]
	},
	{
		id: 'X-YEH',
		text: 'South Arabian coins “had already gone out of use” when Aksum first took part in the region’s affairs, about 200. Aksum’s gold, struck from about 270, later circulated there, with late Roman gold: most of it has been found in South Arabia.',
		cites: [
			wiki(
				'Kingdom of Aksum',
				'Gedara (c. 200–230), who was the first king to be involved in South Arabian affairs'
			),
			wiki('Aksumite currency', [
				'they had already gone out of use by the time of certain Aksumite involvement in South Arabia under GDRT',
				'A majority of these coins were found in South Arabia and not Aksum.'
			]),
			read(
				'CoinWeek, “The Coinage of Aksum”',
				'https://coinweek.com/ancient-coins/the-coinage-of-aksum/',
				'The al-Madhariba hoard of 868 Aksumite and 326 late Roman coins–discovered in Yemen in the 1980s–was buried sometime after the year 550.'
			)
		]
	},
	{
		id: 'X-INZ',
		text: 'Krishnaraja’s coins were still used in 711. What replaced them there is not settled. In Gujarat and Rajasthan, base silver coins of Sasanian type were the main currency by then.',
		cites: [
			wiki(
				'Kalachuris of Mahishmati',
				'These coins seem to have remained in circulation for nearly 150 years after his death, as evident from the 710-711 CE'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 52',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'must have served as currency for the early Rajput states there for centuries'
			),
			read(
				'Rapson, E. J. (1898). Indian Coins. Trübner, p. 29',
				'https://archive.org/details/indiancoins00raps',
				'became predominant in the coinages of Gujarat, Rajputana'
			)
		]
	},
	{
		id: 'X-XKH',
		text: 'Under Chola rule the island’s own coinage probably stopped. Vijaya Bahu then struck very debased gold, and his successors copper. Larins, fanams and Portuguese and Dutch coins followed, long before the rix-dollar.',
		cites: [
			book(
				'codrington-1924',
				63,
				'It is likely that no coins were struck by the Sinhalese during the Tamil occupation of the capital'
			),
			book(
				'codrington-1924',
				73,
				'By the fourteenth century the word masuran was applied to copper.'
			),
			book(
				'codrington-1924',
				95,
				'was the current coin of the interior when Sebald de Wirt visited Ceylon in 1602'
			),
			book(
				'codrington-1924',
				174,
				'these coins remained in circulation in the Kandyan kingdom for very many years after the Dutch occupation of the coast side by side with Portuguese money'
			)
		]
	},
	{
		id: 'X-MMP',
		text: 'Burma stopped using coins under the Pagan kings. People paid in lumps of silver, gold or copper by weight, and with cowries and barter. Pegu’s ganza, lumps of base metal, came centuries later.',
		cites: [
			wiki('Pagan Kingdom', [
				'The Pyu practice of issuing gold and silver coinage was not retained.',
				'The common medium of exchange was lump silver "coinage", followed by gold and copper lump coinage.'
			]),
			read(
				'Gutman, P. (1978). The ancient coinage of Southeast Asia. Journal of the Siam Society, 66(1), 8–21, p. 9',
				'https://thesiamsociety.org/wp-content/uploads/1978/03/JSS_066_1c_Gutman_AncientCoinageOfSoutheastAsia.pdf',
				'use of a coin currency apparently dwindled to nothing during the Pagan period'
			)
		]
	},
	{
		id: 'X-EGG',
		text: 'The separate gold deben gave way to one deben for every metal: “From the New Kingdom one deben was equal to about 90 g”. Goods were then valued by that weight of silver or copper.',
		cites: [
			wiki('Deben (unit)', [
				'From the New Kingdom one deben was equal to about 90 g',
				'by comparing their worth to a weight of metal, generally silver or copper'
			])
		]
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
