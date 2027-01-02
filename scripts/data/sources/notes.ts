/**
 * Notes on a currency's data that no single rate carries, such as why its first years have no
 * rate, shown in its details (Details.notes).
 */
import {
	BREAD,
	DEPORTATIONS,
	FOOD_MARKET,
	TREASURY,
	USHMM_LODZ,
	USHMM_RECEIPT
} from './ghetto-money.js';
import {
	FISHBACK_1986,
	FRICK_1874,
	IMMIGRATION_1911,
	MLR_1935,
	STEARNS_1964
} from './coal-scrip.js';
import { COMMONS_1887, HILTON_1960, SULLIVAN, TAN_2011 } from './truck-tickets.js';
import {
	CARANDIRU,
	LOPES_2025,
	SAN_QUENTIN,
	CAPSULE_DEBT,
	CAPSULE_DIARY,
	CAPSULE_MONEY,
	DULUTH,
	MORGANTOWN,
	PJP_2022,
	TRADE_FORBIDDEN,
	WSJ_2008
} from './prison-money.js';
import { GORDUS } from './ancient.js';
import { CATTLE_MONEY_QUOTES, RIGVEDA_DATE, SAXON_WARS } from './cattle-money.js';
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
import {
	AFRICAN_COMPANY,
	AXES,
	AXES_IXTLILXOCHITL,
	AXES_TETIQUIPA,
	CARATO_1604,
	CARATO_END,
	CARATO_MARKET,
	CARATO_CARRIERS,
	CARATO_MITAYOS,
	CARATO_TAX,
	CARATO_TRIBUTE,
	CARATO_WEEK,
	CHAQUIRA_1558,
	CHAQUIRA_BONE,
	CHAQUIRA_BONE_TOWNS,
	CHAQUIRA_CALI,
	CHAQUIRA_CIEZA,
	CHAQUIRA_DOUBT,
	CHAQUIRA_ENDED,
	CHAQUIRA_MARKET,
	CHAQUIRA_MONEY,
	CHAQUIRA_PRICE,
	CHAQUIRA_GRAVES,
	CHAQUIRA_NOT_SHELL,
	CHAQUIRA_QUASI,
	CHAQUIRA_SEEDS,
	CHAQUIRA_TRIBUTE,
	MONTOYA,
	PASTO_LAND,
	QUIJOS_LAND
} from './american-goods.js';
import {
	CHALK_SKINS,
	CHALK_TROUBLE,
	CHUMASH_AGE,
	FAUVELLE_PONCO,
	SKIN_SLAVES,
	SKIN_TABLE,
	SKINS_DRESSED,
	DENTALIUM_MONEY,
	FRANKLIN_MONEY,
	PARA_COIN_ARRIVES,
	PARA_LABOUR,
	PEARL_FISHERY,
	SUGAR_SLAVERY,
	VIEIRA
} from './american-goods-more.js';
import { CHITA_HALF, CHITA_LAW } from './far-east-roubles.js';

const ia = (item: string, leaf?: string) =>
	`https://archive.org/details/${item}${leaf ? `/page/${leaf}` : ''}`;

/** A daily paper's price on its front page, in the University of Szeged's scans (R-141). */
const SZEGED_PAPER = (issue: string, item: number, file: number, price: string) =>
	read(
		`Délmagyarország (Szeged), ${issue}, front page, read on the page image`,
		`https://dmarchiv.bibl.u-szeged.hu/${item}/1/dm_1946_${file}.pdf#page=1`,
		`Ára: ${price}`
	);

interface Note {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

const TORKILDSEN =
	'https://www.icty.org/x/cases/slobodan_milosevic/prosexp/bcs/mil-rep-tor2-02111b.htm';
const DAYTON = read(
	'General Framework Agreement for Peace in Bosnia and Herzegovina (Dayton Agreement, 1995), annex 4, art. I.3',
	'https://avalon.law.yale.edu/20th_century/day14.asp',
	'Bosnia and Herzegovina shall consist of the two Entities, the Federation of Bosnia and Herzegovina and the Republika Srpska'
);
const PRLIC = (volume: number, page: number, para: number, quote: string) =>
	read(
		`International Criminal Tribunal for the former Yugoslavia, Prosecutor v. Prlić et al. (IT-04-74-T), trial judgement, 29 May 2013, vol. ${volume}, para. ${para}`,
		`https://www.icty.org/x/cases/prlic/tjug/en/130529-${volume}.pdf#page=${page}`,
		quote
	);
/** Croatia's money in the parts of Bosnia that Herzeg-Bosnia held, and the bridge its army destroyed. */
const CROAT_NOTES: Note[] = [
	{
		id: 'HRD',
		text: 'Croat-held areas of Bosnia and Herzegovina also used this dinar during the war that began there in 1992. Herzeg-Bosnia, which held these areas, used it as its official currency. It was a self-proclaimed Croat entity within Bosnia and Herzegovina, which called itself a republic from August 1993. It was not internationally recognised. The country’s recognised government had a dinar of its own.',
		cites: [
			doc('cia-factbook-1995', 'Croatian dinar used in Croat-held area'),
			PRLIC(4, 65, 158, 'the use of the Croatian dinar as the official currency of the HZ H-B'),
			PRLIC(1, 205, 483, 'adopted the decision creating the HR H-B'),
			wiki(
				'Croatian Republic of Herzeg-Bosnia',
				'was an unrecognised geopolitical entity and quasi-state in Bosnia and Herzegovina'
			),
			doc('liganda-ba', '(officially recognized) used the Bosnian-Herzegovinian Dinar (1992)')
		]
	},
	{
		id: 'HRK',
		text: 'Croat-held areas of Bosnia and Herzegovina used the kuna after the Croatian dinar. They were held by Herzeg-Bosnia, a self-proclaimed Croat entity that was not internationally recognised and was formally abolished in 1996. The kuna stayed in use in Croat-majority areas after the war. The convertible mark, the money of the whole country, came in June 1998, but the kuna still circulated widely in those areas at the end of that year.',
		cites: [
			book(
				'imf-areaer-1996',
				63,
				'these two areas use the Croatian kuna and the Yugoslav dinar, respectively'
			),
			wiki('Croatian Republic of Herzeg-Bosnia', [
				'was an unrecognised geopolitical entity and quasi-state in Bosnia and Herzegovina',
				'formally abolished in 1996'
			]),
			doc('liganda-ba', '22.06.1998: Start of issuance of the new banknotes'),
			book(
				'imf-areaer-1999',
				115,
				'the Croatian kuna circulates widely in the Croat majority area of Bosnia and Herzegovina'
			)
		]
	},
	{
		id: 'BAN',
		text: 'Mostar’s old bridge, shown on the notes of 1994, collapsed on 9 November 1993. A tank of the HVO (Croatian Defence Council), the armed forces of Herzeg-Bosnia, had fired at it throughout the day before.',
		cites: [
			read(
				'International Criminal Tribunal for the former Yugoslavia, summary of the trial judgement in Prosecutor v. Prlić et al., 29 May 2013, p. 3',
				'https://www.icty.org/x/cases/prlic/tjug/en/130529_summary_en.pdf',
				[
					'On 8 November 1993, as part of the offensive, an HVO tank fired throughout the day at the Old Bridge until it was unusable and on the verge of collapse.',
					'The Bridge then collapsed on the morning of 9 November 1993.'
				]
			),
			wiki(
				'Croatian Republic of Herzeg-Bosnia',
				'The armed forces of Herzeg-Bosnia, the Croatian Defence Council (HVO)'
			)
		]
	},
	{
		id: 'X-XNB',
		text: 'The “sela‘s Ḥarethite” of the tomb inscription are silver coins of King Ḥarethath, called Aretas IV in Greek. Hill identified them with the drachms of his reign.',
		cites: [
			read(
				'Hill, G. F. (1922). Catalogue of the Greek Coins of Arabia, Mesopotamia and Persia. London: British Museum, p. xxi (read on the page image)',
				'https://archive.org/details/cataloguegreekco00brit',
				'These ‘drachms’ are the סלעין of Aretas mentioned above.'
			),
			read(
				'Cooke, G. A. (1903). A Text-Book of North-Semitic Inscriptions. Oxford: Clarendon Press, p. 221 (read on the page image)',
				'https://archive.org/details/textbookofnorths00cookuoft',
				'in the 9th year of Aretas iv the first half of Ṭebeth fell in B.C. 1, the second in A.D. 1.'
			)
		]
	},
	{
		id: 'X-KER',
		text: 'The one-rupee notes cancelled in February 1921 were Indian notes. At the end of the First World War the British authorities had paid African carriers with them, because silver rupees were scarce.',
		cites: [
			read(
				'Ross, W. McGregor (1927). Kenya from Within. London: Allen & Unwin, p. 212, quoting a public meeting at Kampala in October 1921',
				'https://archive.org/details/in.ernet.dli.2015.64571',
				'following as it does upon the repudiation of the Indian 1-rupee note'
			),
			read(
				'Pallaver, K. (2019). “Pockets Full of Rupees, but Bodies Very Weak: the Carrier Corps and their Demobilization at the end of WWI in East Africa”. Afriche e Orienti 21(3), p. 92, quoting the East African Chronicle of 1921',
				'https://cris.unibo.it/handle/11585/774482',
				'the native soldiers and porters, when being demobilised on the termination of hostilities, were paid out in Indian One Rupee Notes owing to the shortage of silver.'
			)
		]
	}
];
/** Notes printed in the Serb-held parts of Bosnia and Croatia, at par with Yugoslavia's dinar. */
const SERB_NOTES: Note[] = [
	{
		id: 'YUR',
		text: 'In Bosnia and Herzegovina, this was the money of the Serb-held areas during the war of 1992–95. The internationally recognised government had a dinar of its own from July 1992, and Croat-held areas used Croatia’s money. Two self-proclaimed Serb states had notes of their own: Republika Srpska in Bosnia and Herzegovina, and the Republic of Serbian Krajina in Croatia. Neither was internationally recognised. Their dinars were equal to Yugoslavia’s, so they have no separate entry here. Since the Dayton Agreement of 1995, Republika Srpska has been one of the two entities that make up Bosnia and Herzegovina.',
		cites: [
			doc('liganda-ba', [
				'introduced the Yugoslav Dinar (1992) in July 1992',
				'(officially recognized) used the Bosnian-Herzegovinian Dinar (1992)'
			]),
			wiki('Bosnia and Herzegovina dinar', 'The Croat areas used the Croatian dinar and kuna'),
			wiki('Republika Srpska dinar', 'to which it was equal'),
			read(
				'Torkildsen, M. Second expert report, Prosecutor v. Slobodan Milošević (IT-02-54), International Criminal Tribunal for the former Yugoslavia, quoting the National Bank of Republika Srpska’s annual report for 1992 (Serbian version)',
				TORKILDSEN,
				'bio vezan za dinar SRJ, pošto je odnos bio 1:1'
			),
			wiki('Krajina dinar', 'to which it was equal'),
			wiki('Republika Srpska (1992–1995)', 'an unrecognized geopolitical entity'),
			wiki('Republic of Serbian Krajina', 'It was not recognized internationally.'),
			DAYTON
		]
	},
	{
		id: 'X-YUO',
		text: 'In Bosnia and Herzegovina, this was the money of the Serb-held areas. Two self-proclaimed Serb states followed Yugoslavia’s reform of 1 October 1993: wartime Republika Srpska in Bosnia and Herzegovina, and the Republic of Serbian Krajina in Croatia. Neither was internationally recognised. Each replaced its dinar with a new one, at a million to one. The new dinars were still equal to Yugoslavia’s (derived), so they have no separate entry here. Today’s Republika Srpska is one of the two entities of Bosnia and Herzegovina, under the Dayton Agreement of 1995.',
		cites: [
			doc('liganda-ba', 'The Yugoslav currency reform of October 1993 was implemented'),
			wiki(
				'Republika Srpska dinar',
				'replacing the first at a rate of one million to one and matching the revaluation of the Yugoslav currency'
			),
			wiki(
				'Krajina dinar',
				'The second dinar replaced the first at a rate of 1 million to one on 1 October 1993'
			),
			wiki('Republika Srpska (1992–1995)', 'an unrecognized geopolitical entity'),
			wiki('Republic of Serbian Krajina', 'It was not recognized internationally.'),
			DAYTON
		]
	},
	{
		id: 'YUM',
		text: 'In Bosnia and Herzegovina, this was the money of the Serb-held areas from late January 1994. Republika Srpska, which held them, was then a self-proclaimed state, not internationally recognised. Since the Dayton Agreement of 1995, Republika Srpska has been one of the two entities that make up the country. This dinar stayed in use there after the war. The convertible mark, the money of the whole country, came in June 1998, but some dinars were still used in 1999. The self-proclaimed Republic of Serbian Krajina, in Croatia, also took this dinar as its money in February 1994. It was not internationally recognised either.',
		cites: [
			doc('liganda-ba', [
				'the Yugoslav Dinar (1994-2) got introduced end January 1994',
				'22.06.1998: Start of issuance of the new banknotes'
			]),
			wiki('Republika Srpska (1992–1995)', 'an unrecognized geopolitical entity'),
			DAYTON,
			wiki(
				'Republika Srpska dinar',
				'until 1998, when the Bosnia and Herzegovina convertible mark was introduced'
			),
			read(
				'Central Bank of Bosnia and Herzegovina, “KM Gross Sales in RS Increases”, 30 April 1999',
				'https://www.cbbh.ba/press/ShowNews/449',
				'the use of the KM in the Republika Srpska in relation to the German Mark, (DEM) and the Yugoslav dinar now amounts to more than 50% of transactions'
			),
			read(
				'Kunalipa, “Krajinski dinar – kraj” (in Croatian)',
				'https://www.kunalipa.com/katalog/rsk-dinar/kraj.php',
				'dinar Savezne republike Jugoslavije je uveden kao jedino službeno sredstvo plaćanja'
			),
			wiki('Republic of Serbian Krajina', 'It was not recognized internationally.')
		]
	}
];
/** Twelve years before Mexico's independence. */
/** Read on the page image, 2027-01-01. Kelly (1997), p. 598, shortens it to a cow "worth a shilling" (R-187). */
const IRISH_FAMINE = read(
	'Annals of Ulster, vol. III (1379–1541), edited and translated by B. Mac Carthy (Dublin: H.M. Stationery Office, 1895), p. 423, under 1497',
	'https://archive.org/details/annalauladhannal03magu',
	[
		'Very great, grievous famine throughout all Ireland this year',
		'the milch-cow, for two in-calf cows and for a shilling or more'
	]
);
const MEXICO_DOLLAR_1809 = read(
	'Jackson, J. G. (1809). An Account of the Empire of Marocco. London, p. 247',
	'https://archive.org/details/accountofempireo00jack',
	'The mitkal, called by Europeans ducat, is worth eighth-tenths of a Mexico dollar'
);

export const NOTES: Note[] = [
	// R-191
	{
		id: 'X-USG',
		text: 'One pack, a tenth of a carton. The value is what it passed for in cash among prisoners in two state prisons, and no value was found for the years between. At San Quentin in the late 1960s packs served as coins and cartons as banknotes. One pack bought a shirt or a pair of trousers, and five a one-day shoe repair. Above about $100, cash was usual. The prison treated more than a few packs in hand as contraband. Cash was forbidden, but it passed from hand to hand. In federal prisons too cigarettes were money, until smoking was banned there in about 2004.',
		cites: [
			SAN_QUENTIN(114, [
				'Packs of cigarettes are used by prisoners as coins',
				'Possession of cash (legal tender) is illegal inside.',
				'Normally, as the size of the transaction reaches about $100 or so, cigarettes are less likely to be used.'
			]),
			SAN_QUENTIN(140, [
				'he buys shirts and pants for one package of cigarettes each',
				'One-day service is available for 5 packs of cigarettes'
			]),
			SAN_QUENTIN(
				113,
				'any cigarettes in excess of the limit are considered contraband and are subject to confiscation by staff'
			),
			WSJ_2008(
				"That's when federal prisons prohibited smoking and, by default, the cigarette pack, which was the earlier gold standard."
			)
		]
	},
	{
		id: 'X-USR',
		text: 'Mackerel took over from cigarettes when federal prisons banned smoking, about 2004. The value here is what a pouch passed for between prisoners, by their own accounts, not the shop’s price, which ran from about $1.00 to $1.40. A haircut was two in 2008, and washing a garment one in 2025. The prison service forbids such trade. Pouches are still in use, and 2025 is the last year with a value here.',
		cites: [
			WSJ_2008([
				"That's when federal prisons prohibited smoking and, by default, the cigarette pack, which was the earlier gold standard.",
				'"A haircut is two macks,"',
				'Those who are caught bartering can end up in the "Special Housing Unit"'
			]),
			MORGANTOWN(['One pouch goes for $1.40', 'This usually runs for 1 mack per garment'])
		]
	},
	{
		id: 'X-PLE',
		text: 'The German authorities forced about 210,000 people to live in the Łódź ghetto. Nearly all were Jews, and about 5,000 were Roma, who were kept apart. Most people had to work in German factories for very little food, and more than a fifth of the ghetto’s people died of the conditions. Between January and September 1942 the German authorities deported about 70,000 Jews and 4,300 Roma to Chełmno, where they were murdered. The German authorities forbade people in the ghetto to have German money. They ordered the Jewish Council to issue these receipts instead, and this helped them to take people’s money and belongings. The receipts were good only inside the ghetto. Its treasury at first changed them back into German marks, but by April 1942 it had stopped. The value shown is what German marks cost on a secret market, not what the receipts could buy. In May 1942 a kilogram of bread cost 600 ghetto marks on the ghetto’s food market.',
		cites: [
			USHMM_LODZ([
				'approximately 210,000 people were forced to live in the Łódź ghetto',
				'They were confined in a segregated block of buildings.',
				'The overwhelming majority of ghetto residents worked in German factories and received only meager food rations.',
				'More than 20 percent of the ghetto’s population died as a direct result of the harsh living conditions.'
			]),
			DEPORTATIONS,
			USHMM_RECEIPT([
				'Residents were forbidden to have German currency, and the Jewish Council was ordered to create a system of Quittungen [receipts] for use only in the ghetto.',
				'facilitated the confiscation of money and goods from internees'
			]),
			TREASURY,
			BREAD,
			FOOD_MARKET
		]
	},
	{
		id: 'X-BRC',
		text: 'One pack of the cheapest brand. The value is what it was worth inside Carandiru, São Paulo’s House of Detention, as a doctor who saw patients there wrote. It rose when visitors brought fewer cigarettes and fell when they brought more. Prisoners bought from each other and settled debts with packs or, discreetly, with cash. One prisoner charged others two packs each to get them seen by the doctor. On 2 October 1992, before the years shown here, military police stormed the prison after a riot and killed 111 prisoners, by the official count. Prisoners said that more than 250 died, counting the wounded who were taken away and never came back.',
		cites: [
			CARANDIRU(53, [
				'maços de cigarro, a moeda oficial atrás das grades',
				'entrou muito cigarro, o preço cai; faltou, sobe'
			]),
			CARANDIRU(
				143,
				'As compras são à base de troca, pagas com maços de cigarro ou, disfarçadamente, com dinheiro mesmo.'
			),
			CARANDIRU(141, 'ele cobrava dois maços de cigarro para conseguir a consulta'),
			read(
				'Human Rights Watch (1998). Behind Bars in Brazil',
				'https://www.hrw.org/reports98/brazil/Brazil-09.htm',
				'military police stormed the facility and killed 111 prisoners'
			),
			CARANDIRU(
				295,
				'Os presos afirmam que foram mais de duzentos e cinqüenta, contados os que saíram feridos e nunca retornaram.'
			)
		]
	},
	{
		id: 'X-PTT',
		text: 'One ounce of tobacco, as prisoners count it. The value is what it counted for in exchange, which was its price at the prison shop. A month’s laundry for one person was an ounce. Lent tobacco was paid back double within a week or two, and such debts fell mostly on poor and addicted prisoners. Cash has been forbidden in Portuguese prisons since 2011, and prisoners pay at the shop from an account. Tobacco did not buy everything: the dearest goods, which were forbidden, were sold for euros only. For that reason, and because prices in it weren’t steady, the study stops short of calling tobacco the prisons’ own money.',
		cites: [
			LOPES_2025(8, [
				'I provide a washing service every month – I have no problems with that – and I receive an ounce.'
			]),
			LOPES_2025(9, [
				'with the loan to be repaid in double after a week or two',
				'Debt networks are indeed a part of prison life, mostly affecting poor and addicted inmates',
				'its conversion capacity is limited, excluding those most highly valued and illegal goods which can be purchased only with official currency',
				'my data do not allow me to attribute the status of ‘de facto informal prison money’'
			]),
			LOPES_2025(4, 'physical money has been strictly forbidden in prisons since 2011')
		]
	},
	{
		id: 'X-GBT',
		text: 'A pound of tickets bought a pound’s worth of goods, at the shop’s own prices, at the employer’s shop or one that paid the employer a commission. Some employers paid wages in them. Others gave nothing else to workers who needed pay they had already earned before a payday that could be weeks away. The value here is what others gave for them in cash, so whoever sold them lost the difference. Goods at such shops were often dearer than elsewhere. Truck’s defenders said that the higher prices paid for what was in effect a loan, and for the clerks’ extra work. Older Acts had banned truck in some trades. An Act of 1831 replaced them and made it illegal in many trades in Great Britain, but not in Ireland, and tickets went on: in the third quarter of the 19th century the scrip of coal firms came to at least 9 to 24 percent of the value of the notes that England’s country banks, or Scotland’s, had issued.',
		cites: [
			HILTON_1960(
				1,
				'the employee was paid in tickets redeemable in goods at a store owned by his employer, or by a private shopkeeper who granted the employer a rebate on the employee’s purchases'
			),
			SULLIVAN([
				'only men drawing subs in the long pay gaps were forced to accept it',
				"Instead you were given tommy tickets, usable only in the company's overpriced store.",
				"Overpriced, apologists claimed, to finance what amounted to a loan to the miner and to pay for the clerks' extra work."
			]),
			wiki('Truck Acts', [
				'These tokens were exchangeable for goods at the company store, often at highly inflated prices.',
				'made this practice illegal in many trades, and the law was extended to cover nearly all manual workers in 1887',
				'The statutes were applied first to one branch of manufacture, and then in succession to others'
			]),
			COMMONS_1887(
				'In the original Act there are words which declare that the Act shall only apply to Great Britain.'
			),
			TAN_2011(
				'scrip issued by coal firms, which represented the foregone demand for official currency, was at least 9 to 24 per cent of the value of English country or Scottish banknote issues'
			)
		]
	},
	{
		id: 'X-UST',
		text: 'A dollar of scrip bought a dollar’s worth of goods at the store of the company that issued it. Miners drew it between paydays against pay they had already earned, and in 1934 just over half of the company stores asked said it was given out on payday too. The value here is what others gave for it in cash. Miners took that loss to pay for what the store didn’t offer, such as doctors, insurance and union dues, though many companies forbade it. How far scrip bound miners is disputed: the survey of 1934 found some workers always in debt to the store, and a study of the early 1900s that miners generally weren’t. Scrip is older than 1890 and was used after 1934, the first and last years with a price.',
		cites: [
			IMMIGRATION_1911([
				"the pay-roll clerk charges the amount against the employee's time",
				'This scrip is always worth its face value in trade at the company store',
				'many companies have ruled that the scrip shall not be transferable'
			]),
			MLR_1935([
				'Over one-half (52 percent) of the company stores reporting on the point stated that the operating company made a practice of issuing scrip on pay day.',
				'Some of the employees are in perpetual debt to the commissary.',
				'such as medical services, insurance, premiums, union dues, etc.'
			]),
			FISHBACK_1986('Miners were generally not in debt to the store, nor paid entirely in scrip.'),
			FRICK_1874,
			STEARNS_1964
		]
	},
	{
		id: 'X-USP',
		text: 'One loose stamp, new or used, as prisoners count it, not one in an unbroken book. From 2012 to 2022 it passed for 30 to 35 cents, when the prison shop charged 45 to 55 for a new one. Many pass around for years, and some are no longer good for post. They go up when gamblers hold them, as in the football season. Prison rules forbid paying another prisoner without permission. They are still in use, and 2024 is the last year with a value here.',
		cites: [
			PJP_2022(
				'Older stamps — singles and new — even cancelled stamps are considered “compound stamps,” which are currently valued at 35 cents each.'
			),
			DULUTH(
				'During football season, stamps become scarce on the weekends as bookies and pool organizers hold onto bets and take the "stickers" out of circulation.'
			),
			DULUTH(
				'the stamps in circulation were so old that they actually weren\'t "forever" stamps, and therefore valueless'
			),
			TRADE_FORBIDDEN
		]
	},
	{
		id: 'X-GBV',
		text: 'Capsules took tobacco’s place as money when smoking was banned in closed prisons. Staff and officials told researchers in 2019 that debt and bullying, known before with tobacco, came with capsules too; no prisoners were interviewed. The value here is the prison shop’s price. Between prisoners, in 2024, one capsule bought a week’s milk ration, one or two bought a kilo of sugar, and three a haircut: goods worth about 68p to £2.08 a capsule at the shop. Borrowed capsules are often paid back double. No cash price was found. They are still in use, and 2026 is the last year with a price here.',
		cites: [
			CAPSULE_MONEY,
			CAPSULE_DEBT,
			CAPSULE_DIARY([
				"(a week's milk ration – seven-quarter-litre UHT cartons – seems a bargain for the going price of just one cap)",
				'someone has agreed to give them a vape or two for a kilo of sugar',
				'If you do owe a box this week, the price next week is two boxes.'
			])
		]
	},
	// Cattle as money: why each is a currency of its own, and how they are tied together (R-181).
	{
		id: 'X-XOX',
		text: 'Only 594 BCE has a value in metal. It is carried back 50 years, rated E; before that there is none. Homer and Draco count worth in oxen but give no price for one. The years begin about 750 BCE, a usual date for Homer; the custom may be older. “In cattle” works in every year, with one ox as one head, but that counts animals, not worth. For what an ox cost later, when Athens used coins, see Cattle (a head).',
		cites: [
			doc('ridgeway-1892', 'in Homer, all values are expressed in so many oxen'),
			doc(
				'ridgeway-1892',
				'in the laws of Draco there is the expression, to pay back the price of twenty kine'
			)
		]
	},
	{
		id: 'X-XPA',
		text: 'The book quoted here is of 1911. Later work derives the Parthian standard from the Attic, and has the drachm growing lighter little by little, from about 4.1 g to 3.5 g. Its silver fell as well: the coins measured are about 92% silver under Mithridates I and 62% under the last kings (medians, derived).',
		cites: [
			read(
				'Sellwood, D. (1983). Parthian coins. In E. Yarshater (Ed.), The Cambridge History of Iran, pp. 277–298, summary',
				'https://www.cambridge.org/core/books/abs/cambridge-history-of-iran/parthian-coins/8983096E4998F18E4F7824939FE82340',
				'The weight standard employed derived from the Attic system so that in the 3rd century B.C. the drachm weighed about 4 grammes.'
			),
			read(
				'Tandon, P., New Light on the Pāratarājas, p. 32',
				'https://people.bu.edu/ptandon/Paratarajas.pdf',
				'The chart shows clearly the decline in the average weight of the Parthian drachm, from a high of around 4.1g at the time of Arsakes I'
			),
			GORDUS(
				'In general, there is a gradual decrease in the average silver content throughout the Parthian period.'
			)
		]
	},
	{
		id: 'X-XTP',
		text: 'This isn’t the Tyrian shekel of 126 BCE and after. Two centuries lie between them, in which Tyre struck the coins of Alexander and of later kings. The early shekel lost a third of its weight about 357 BCE; the later one is heavier, on a weight that came from the Ptolemies.',
		cites: [
			doc('rogers-1927', [
				'The remarkable feature of the second coinage of Tyre is the weight. It is no longer Attic, but approximates to the Ptolemaic.',
				'At all events the same standard was continued',
				'even after Tyre regained its freedom, upon autonomous issues'
			])
		]
	},
	{
		id: 'X-XAW',
		text: 'Arwad went its own way. The other Phoenician cities struck heavy shekels of 13–14 g, while Arwad took the Persian weight that Cyprus and Cilicia used, about three-quarters of theirs.',
		cites: [
			doc(
				'head-1911-phoenicia',
				'Aradus, on the other hand, the most northern town on the Phoenician coast, accommodated her money to the standard which prevailed in Cyprus and Cilicia, striking shekels of about 168 grs. equivalent to three-quarters of the Tyrian and Sidonian shekel.'
			)
		]
	},
	{
		id: 'X-XRB',
		text: 'Fines at Rome were set in oxen and sheep. The Aternian law of 454 BCE gave each a value in bronze, and by 430 BCE fines were paid in bronze itself. The years here are those between the two laws; the custom is older.',
		cites: CATTLE_MONEY_QUOTES['X-XRB']!
	},
	{
		id: 'X-IEB',
		text: 'Its value comes from the law texts and annals up to 1161, and from the king’s accounts, courts, leases and wills from 1210. A cow was worth about three times as much silver around 1300 as in the law texts. Between two known values, the years are filled in and rated E. In the famine of 1497 a milch cow went for two cows in calf and a shilling or more, which is not a usual price.',
		cites: [IRISH_FAMINE]
	},
	{
		id: 'X-GBB',
		text: 'Welsh law counted the price of a life in cows. Its cow was worth three ounces of silver, three times the Irish milch cow, so the two are separate here.',
		cites: CATTLE_MONEY_QUOTES['X-GBB']!
	},
	{
		id: 'X-GBK',
		text: 'The laws of the Brets and Scots give the price of each rank’s life in cows, and in silver at three ores a cow. The words for it are partly Irish and partly Welsh, but the value is its own.',
		cites: CATTLE_MONEY_QUOTES['X-GBK']!
	},
	{
		id: 'X-ISG',
		text: 'Icelanders counted in cow-values beside cloth. The cow-value was fixed at 120 ells of cloth in the first half of the 14th century. Before that, the districts’ spring assemblies are thought to have set it, and the sources run from 72 to 198 ells. So it has its own entry, not one as a multiple of the ell.',
		cites: CATTLE_MONEY_QUOTES['X-ISG']!
	},
	{
		id: 'X-INX',
		text: 'The Vedas give few prices, and where no unit is named it was probably the cow. Later Vedic texts also name a weight of gold. Later law books still counted some gifts and penances in cows. Two prices are known, both in teaching stories. Two oxen cost 24 kahāpaṇas in a Buddhist one, dated between 300 BCE and 400 CE. A cow cost fifty coins, which aren’t named, in a Jain one of the later 7th century. Each is carried up to 50 years further, so 350 BCE – 450 CE and 601–700 have a value in silver. The years begin about 1000 BCE, by when most scholars think that the Rigveda was complete. Other estimates are earlier, and the custom may be older.',
		cites: [...CATTLE_MONEY_QUOTES['X-INX']!, RIGVEDA_DATE]
	},
	{
		id: 'X-IRO',
		text: 'The Vendidad, the Avesta’s book of law, sets some pledges by the worth of a sheep or an ox, and the fees of healers and of priests who cleansed people in livestock, or another reward if that couldn’t be paid. The text is older than the Sasanian empire, and how much older is disputed. The years here are the empire’s. Its value comes from a commentary that counts in drachms and may be later than the empire. It is used for the empire’s last 150 years, and carried back to 451.',
		cites: CATTLE_MONEY_QUOTES['X-IRO']!
	},
	{
		id: 'X-DEY',
		text: 'In 797, as Charlemagne was conquering the Saxons, his law said what their solidus was: a year-old ox, so much grain or honey, or 12 pence of silver. So a sum in solidi could be paid in cattle. The Saxons’ own law knew two solidi, a year-old ox and one of 16 months. The years are those of the two laws. Their land was in the north-west of today’s Germany, not in the state of Saxony.',
		cites: [...CATTLE_MONEY_QUOTES['X-DEY']!, SAXON_WARS]
	},
	{
		id: 'MXP',
		text: '“Mexican dollar” is an English name for this peso, not for a separate currency before it. Until independence in 1821, the dollars struck at Mexico City were Spanish dollars, though English books sometimes called them Mexico dollars: one of 1809 does. Independent Mexico went on striking the same coin of eight reales, at practically the same weight and fineness. It divided the peso into 100 centavos from 1863.',
		cites: [
			book('kemmerer-1916-text', 467, 'its successor, under Mexican independence, the Mexican'),
			book('kemmerer-1916-text', 468, 'still retains practically the legal weight and fineness'),
			MEXICO_DOLLAR_1809,
			wiki('Mexican peso', 'post-independence Mexico retained the peso of eight reales until 1863')
		]
	},
	{
		id: 'RWF',
		text: 'The government that fled in July 1994 took the central bank’s notes with it. The genocide against the Tutsi had been carried out under that government. Its prime minister, Jean Kambanda, was later sentenced to life in prison by the United Nations’ tribunal for Rwanda. In January 1995 the new authorities replaced most of the old notes.',
		cites: [
			read(
				'United Nations, Outreach Programme on the 1994 Genocide against the Tutsi in Rwanda, “Historical background”',
				'https://www.un.org/en/preventgenocide/rwanda/historical-background.shtml',
				'The court convicted the Prime Minister during the genocide Jean Kambanda, to life in prison.'
			),
			read(
				'KT Press (Kigali), “Why Rwanda’s Central Bank Will Never be Looted Empty Like Habyarimana and Cronies Did” (October 2026)',
				'https://www.ktpress.rw/2026/10/why-rwandas-central-bank-will-never-be-looted-empty-like-habyarimana-and-cronies-did/',
				[
					'In July 1994, as the Rwandan Patriotic Front (RPF) took control of Kigali and the government forces and interim authorities retreated toward the country’s borders',
					'When the previous government fled, it did not leave the National Bank of Rwanda with the resources normally expected of a central bank. It took the cash.',
					'In January 1995, the authorities issued a large quantity of new banknotes to replace most of the old notes.'
				]
			)
		]
	},
	{
		id: 'X-VNL',
		text: 'On 22 September 1975 each family could exchange up to 100,000 old đồng, at 500 to 1. Another 100,000 could be paid into a blocked account. Anything above that became worthless.',
		cites: [
			doc(
				'liganda-south-vietnam',
				"Per family a maximum of 100'000 Dong (1955) were exchanged, another 100'000 Dong (1955) could be deposited on a blocked account, excess cash was invalidated"
			)
		]
	},
	{
		id: 'X-PAP',
		text: 'In Hebrew, official documents added the initials א״י, for Eretz Israel (Land of Israel), to the name “Palestine”. In 1926 the British administration told the League of Nations that it did so to meet Jewish wishes. Arab representatives had complained that this was against the Mandate, while the Arabic name they asked for, “Southern Syria”, was refused. The initials were later on money too: the Anglo-Palestine Bank’s notes in this pound called it לירה א״י in Hebrew.',
		cites: [
			read(
				'League of Nations, Permanent Mandates Commission, Minutes of the Ninth Session, twenty-third meeting, 22 June 1926',
				'https://www.un.org/unispal/document/auto-insert-203687',
				[
					'the Arabs claimed that it was not in conformity with Article 22 of the Mandate to print the initials and even the words "Eretz Israel" after the name "Palestine" while refusing the Arabs the title "Surial Janonbiah" ("Southern Syria").',
					'The Hebrew name for the country was the designation "Land of Israel", and the Government, to meet Jewish wishes, had agreed that the word "Palestine" in Hebrew characters should be followed in all official documents by the initials which stood for that designation.'
				]
			),
			wiki(
				'Israeli pound',
				'the Anglo-Palestine Bank issued banknotes denominated in Palestine pounds. They were in Hebrew לירה א״י (lira E.Y. i.e. lira Eretz-Yisraelit)'
			)
		]
	},
	{
		id: 'X-ESR',
		text: 'The real de vellón was reformed several times while people went on counting in it, so it is one currency here. In 1809 Joseph Bonaparte’s government made it the unit of account for gold and silver alike. The decree of 15 April 1848 made it a decimal unit of 10 décimas. In 1854 silver coins were made lighter, and copper coins of 5, 10 and 25 céntimos (hundredths of a real) were first struck. The maravedí was still struck in copper until 1855, when it ended as a unit of account. In 1864 the escudo of 10 reales took the real’s place.',
		cites: [
			read(
				'Santiago Fernández, J. de. “Antecedentes del sistema monetario de la peseta”. Universidad Complutense de Madrid, pp. 371 and 385–386',
				'https://www.ucm.es/data/cont/docs/446-2013-08-22-13%20antecede.pdf',
				[
					'La unidad de cuenta escogida en España fue el real de vellón',
					'Esto se introdujo merced a la real orden de 18 de abril de 1809',
					'un reajuste en 1854, con la disminución del peso de la moneda de plata'
				]
			),
			read(
				'Royal decree of 15 April 1848, Gaceta de Madrid no. 4963, 16 April 1848, p. 2, arts. 9 and 12 (read on the page image)',
				'https://www.boe.es/datos/pdfs/BOE//1848/4963/A00002-00002.pdf',
				[
					'El órden de contabilidad para las oficinas del Estado y documentos públicos será el siguiente',
					'Un real por 8½ cuartos ó 34 maravedís.'
				]
			),
			read(
				'Santacreu Soler, J. M. (1994). “La revolución monetaria española de 1868”. Anales de Historia Contemporánea, 10, pp. 512–513',
				'https://revistas.um.es/analeshc/article/view/89911',
				[
					'continuó la acuñación de monedas de cobre de 1, 2, 4 y 8 maravedís hasta 1855',
					'Entre 1854 y 1864 se acuñaron monedas de cobre de 5, 10 y 25 céntimos de real',
					'Juan Bruil suprimió definitivamente por decreto el maravedí como unidad de cuenta'
				]
			)
		]
	},
	{
		id: 'X-XSD',
		text: 'Many of these dollars were struck at Mexico City, so English books from before 1821 sometimes call them Mexico or Mexican dollars. From independence on, “Mexican dollar” means Mexico’s own coin of the same size and silver, the peso.',
		cites: [
			MEXICO_DOLLAR_1809,
			book(
				'kelly-cambist-1821',
				102,
				'All the Mexican and Pillar Dollars imported are run into bar silver'
			),
			book('kemmerer-1916-text', 467, 'its successor, under Mexican independence, the Mexican')
		]
	},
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
		text: 'The tax pengő began as a unit for taxes and the budget, and its notes became legal tender on 9 July 1946. It was set in ordinary pengő every day: at par on 1 January 1946, and at two sextillion (2 × 10²¹) by 31 July. No one rate holds for the year, so choose a month or a day of it. At its changeover on 1 August it was 200 million to the forint. Prices were quoted in it before the notes were legal tender: a Szeged newspaper cost 20,000 tax pengő on 5 July and 20 million on 31 July. It could be used until 30 September.',
		cites: [
			SZEGED_PAPER('5 July 1946, no. 148', 10768, 148, '20.000 adópengő'),
			SZEGED_PAPER('31 July 1946, no. 170', 10790, 170, '20 millió adópengő'),
			read(
				'Pénzmúzeum (Budapest), “Egymillió adópengő, 1946”',
				'https://www.penzmuzeum.hu/fedezd-fel/gyujtemeny/bankjegy-es-ermegyujtemeny/egymillio-adopengo-1946/',
				'Az adópengőt 1946. szeptember 30-ig használhatták'
			),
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
		text: 'Bars of black salt (amoles) passed as money in Ethiopia. In 1841–42 merchants, whom Harris describes trading in enslaved people, bought them at twenty-five to a thaler on the Wollo and Argobba frontiers and sold them for more in Shoa. It is one reported purchase, with no weight for the bars, not a rate for the country. Gondar’s market has the most reports, and its bars have an entry of their own, the Ethiopian salt bar.',
		cites: [
			doc('harris-1844-1', [
				'they pass as a currency',
				'being bought on the frontier at the rate of twenty-five for a German crown'
			])
		]
	},
	{
		id: 'X-XWP',
		text: 'Manillas, rings of copper alloy, were money in south-eastern Nigeria until the government bought them in, from 1 October 1948 to 31 March 1949. It paid 3d for an Okpoho, 1d for an Okombo and a halfpenny for an Abi: 4, 12 and 24 to the shilling (derived). About 32½ million were withdrawn. Before that a manilla’s worth moved with the season and the palm-oil trade. It has an entry of its own, the Manilla, with rates for 1900–49.',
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
	},
	// R-163 (the user, 2026-12-25): context for money of wartime regimes, slavery and disputed places.
	{
		id: 'X-HRN',
		text: 'The Independent State of Croatia was set up in April 1941, after the Axis invasion of Yugoslavia, and ruled by the fascist Ustaše. It was a puppet state of Nazi Germany and, until 1943, a protectorate of Fascist Italy. Its regime persecuted and murdered Serbs, Jews and Roma: between 77,000 and 99,000 people were killed in the Jasenovac camps. The letter “U” on its notes was the Ustaše’s sign.',
		cites: [
			wiki('Independent State of Croatia', [
				'It was a protectorate of Fascist Italy from 1941 to 1943, and a puppet state of Nazi Germany from 1941 to 1945.',
				'governed as a one-party state by the fascist Ustaše organization',
				'The regime targeted Serbs, Jews and Roma as part of a large-scale campaign of genocide'
			]),
			read(
				'United States Holocaust Memorial Museum, Holocaust Encyclopedia, “Jasenovac”',
				'https://encyclopedia.ushmm.org/content/en/article/jasenovac',
				'the Ustaša regime murdered between 77,000 and 99,000 people in Jasenovac between 1941 and 1945'
			),
			read(
				'“Legitimizing Ustasha Through Law”, Verfassungsblog',
				'https://verfassungsblog.de/legitimizing-ustasha-through-law/',
				'Ustasha symbols, including the letter “U”'
			)
		]
	},
	{
		id: 'X-MNZ',
		text: 'The colourful “Danzan dollars” pictured here were ordered from Soviet Russia in 1921 but never issued. The sign at the centre of the backs of the 1, 5, 10 and 25 dollars is the khas, the Mongolian swastika. It is a sign of good luck, considered a symbol of the state, and some Mongol nobles wore it on their ceremonial gowns. The swastika is also sacred to Buddhists, Hindus and Jains. Here it is not the emblem of the Nazi Party.',
		cites: [
			read(
				'Bank of Mongolia, “History of Modern Mongolian currency”',
				'https://www.mongolbank.mn/en/p/1392',
				'these banknotes weren’t put into the circulation'
			),
			read(
				'Rodica Pop, “The ‘five eyes pattern’”, in Ideas behind Symbols – Languages behind Scripts (Studia uralo-altaica 52, Szeged), pp. 92, 97 and 102',
				'https://ebook.ek.szte.hu/index.php/btk-magyarnyelviirodalmi-intezet/catalog/download/143/445/1146?inline=1',
				'drawn in combination with the swastika, a double meaning sign considered to be a state symbol'
			),
			read(
				'United States Holocaust Memorial Museum, Holocaust Encyclopedia, “The History of the Swastika”',
				'https://encyclopedia.ushmm.org/content/en/article/history-of-the-swastika',
				'it is a sacred symbol in Hinduism, Buddhism, Jainism, and Odinism'
			)
		]
	},
	{
		id: 'X-DER',
		text: 'From 1933 to 1945 the Reichsmark was the money of Nazi Germany. The swastika, which the Nazi Party had taken as its symbol in 1920, is on coins of those years, such as the one of 1938 pictured here. Coins struck after the war left it off.',
		cites: [
			wiki('Reichsmark', 'as well as with coins (without swastikas)'),
			read(
				'United States Holocaust Memorial Museum, Holocaust Encyclopedia, “The History of the Swastika”',
				'https://encyclopedia.ushmm.org/content/en/article/history-of-the-swastika',
				'the Nazi Party formally adopted the swastika'
			)
		]
	},
	{
		id: 'X-SKS',
		text: 'The Slovak Republic of 1939–1945 was a client state of Nazi Germany. Jozef Tiso, on the 50-koruna coin, was its president. More than 57,000 Slovak Jews were deported to killing centres in occupied Poland. After the war Tiso was tried, sentenced to death and executed.',
		cites: [
			wiki(
				'Slovak Republic (1939–1945)',
				'was a partially recognized client state of Nazi Germany which existed between 14 March 1939 and 4 April 1945'
			),
			read(
				'United States Holocaust Memorial Museum, Holocaust Encyclopedia, “Jozef Tiso”',
				'https://encyclopedia.ushmm.org/content/en/article/jozef-tiso-1',
				'deportation of more than 57,000 Slovak Jews to killing centers in Nazi-occupied Poland'
			)
		]
	},
	{
		id: 'X-NGC',
		text: 'European traders shipped cowries to West Africa to buy cloth, food, wax, hides and other goods, and enslaved people.',
		cites: [
			doc(
				'enwiki-shell-money',
				'European traders were importing thousands of kilograms of cowries to trade for cloth, food, wax, hides, and other goods as well as slaves'
			)
		]
	},
	// The user, 2026-12-26
	{
		id: 'X-SNG',
		text: 'Guinée cloth bought enslaved people on the Senegal as well as gum. In 1785 four pieces were part of the price of one captive at Galam.',
		cites: [
			read(
				'Sene, C. (2026). Organizing and Regulating the Captive and Gum Arabic Markets in Senegambia. African Economic History Network, 7 December 2026; the price from Saugnier (1792), pp. 218–219',
				'https://aehnetwork.substack.com/p/organizing-and-regulating-the-captive',
				['were used for trade and as a medium of exchange', '4 pièces de guinée (32)']
			)
		]
	},
	{
		id: 'X-UGC',
		text: 'The rates end in 1905, but not the use of the shells. In July 1910 the district commissioner of Bunyoro wrote that traders were refusing them, and they still passed well into the 1910s.',
		cites: [
			read(
				'Pallaver, K. (2015). “The African Native Has No Pocket”: Monetary Practices and Currency Transitions in Early Colonial Uganda. International Journal of African Historical Studies 48 (3), p. 498',
				'https://www.academia.edu/30747439/_The_African_Native_Has_No_Pocket_Monetary_Practices_and_Currency_Transitions_in_Early_Colonial_Uganda',
				[
					'traders in town and in the market were refusing to accept cowries',
					'Shells were still circulating well into the 1910s'
				]
			)
		]
	},
	{
		id: 'X-BBS',
		text: 'Much of the sugar was grown and made by enslaved Africans. By 1673 they outnumbered the white settlers of Barbados, 33,184 to 21,309.',
		cites: [
			wiki(
				'History of Barbados',
				'By 1673, black slaves (33,184) outnumbered white settlers (21,309).'
			)
		]
	},
	{
		id: 'X-AGS',
		text: 'Much of the sugar was grown and made by enslaved Africans. They were also bought with it: the Royal African Company wrote in 1687 that it had always sold them in these islands for sugar.',
		cites: [
			wiki(
				'Sugar plantations in the Caribbean',
				'The main source of labor, until the abolition of chattel slavery, was enslaved Africans.'
			),
			AFRICAN_COMPANY
		]
	},
	{
		id: 'X-USB',
		text: 'The dates are those of the dollar values, not of the beads. They were money long before: Stephen Powers wrote in 1877 that immense quantities had formerly been in circulation.',
		cites: [
			read(
				'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 335',
				'https://archive.org/details/tribescaliforni00powegoog',
				'Immense quantities of it were formerly in circulation among the California Indians'
			)
		]
	},
	{
		id: 'X-MXH',
		text: 'The dates begin when the axes were first made in the region, and end with the one value found. When their use as money began is not known. A report of about 1580 on Tetiquipa, in Oaxaca, speaks of it as past, and in the early seventeenth century the historian Fernando de Alva Ixtlilxochitl wrote that a town by the Pacific had given it up not long before. Most finds whose place is known come from Oaxaca, and few from Guerrero.',
		cites: [
			AXES[0]!.cites[0]!,
			AXES_TETIQUIPA,
			AXES_IXTLILXOCHITL,
			read(
				'Cobb, K. C. and others (2022). The Craft, Use, and Distribution of Axe-Monies in Mesoamerica. In Waves of Influence. Washington: Dumbarton Oaks, p. 371',
				'https://www.researchgate.net/publication/360932120_Cobb_et_al_2020_The_Craft_Use_and_Distribution_of_Axe-Monies_in_Mesoamerica',
				'Most specific provenience information for axe-monies comes from Oaxaca, and while distinctive forms are attributed to Guerrero and Michoacán, very few possess additional context.'
			)
		]
	},
	{
		id: 'X-CNS',
		text: 'Nothing converts to or from this money. One historian makes a string (peng) of cowries worth a lüe of bronze, a unit of weight, but his sum rests on the price of enslaved people and joins inscriptions from two reigns, so it is not used here. Two bronze vessels give prices in strings. On the Kang ding a jade is bought for 50 strings and the shells are handed over. On the Qiu Wei he goods are valued at 80 and 20 strings, and land is given for them. Historians disagree on whether this makes cowries money or only a measure of value. A string is mostly thought to have been ten shells, but one historian finds no fixed number. The dates are the earliest the first vessel can have and the end of the reign of King Gong, to which the second is dated. Under the Shang, before, cowries were given as gifts and buried with the dead, but no price in them is known.',
		cites: [
			read(
				'陈剑 (Chen Jian), on the bronze character for a jade, Fudan University Center for Excavated Documents',
				'https://fdgwz.org.cn/Web/Show/271',
				'五十朋'
			),
			read(
				'寧鎮疆 (Ning Zhenjiang), 西周金文中的“出入事人”研究, part 1 (copy on Sohu)',
				'https://m.sohu.com/a/816905714_121124388/',
				'亞貝五十朋'
			),
			read(
				'National Museum of China, report of a conference with 朱凤瀚 (Zhu Fenghan) on the Kang ding and the Ren ding (2021)',
				'https://www.chnmuseum.cn/yj/kydt/202110/t20211021_251801.shtml',
				'证实了“貝”在当时已具有货币功能'
			),
			read(
				'大西克也 (Ōnishi Katsuya), 去声构词在上古汉语语法体系中的地位, 语言学论丛 2025/1, p. 9, on 柿沼阳平 (Kakinuma Yōhei), 中国古代货币经济史研究 (2011)',
				'https://ccj.pku.edu.cn/Article/DownLoad?id=670640169799749&type=ArticleFile',
				'编成一朋的宝贝种类、数量都很不规则'
			),
			read(
				'蔡运章 (Cai Yunzhang), 西周货币购买力浅论, in 甲骨金文与古史新探, enlarged edition (Beijing: 科学出版社, 2012), p. 288',
				'https://catalog.princeton.edu/catalog/SCSB-8139757',
				'一个奴隶的价格是20朋贝或20寽铜，可见当时一朋贝和一寽铜块的购买力是相同的'
			),
			wiki('King Cheng of Zhou', ['the second king of the Zhou dynasty of China from 1042 BCE']),
			wiki('King Gong of Zhou', ['until his death in 900 BC'])
		]
	},
	{
		id: 'X-ECQ',
		text: 'The Quijos, between the rivers Coca and Napo, held weekly markets. By about 1595 the strings also paid mitayos, Indigenous people forced to work for Spaniards. One string was then a week’s pay, very low in one historian’s view, for an Indigenous worker who had to carry firewood and fodder for horses. By the same report, carriers were badly paid or not paid at all. The Quijos rose against Spanish rule in 1578, between the two reports that value the strings. In 1604 Indigenous people at Baeza gave strings, “money of the land” in the record’s words, towards what officials called a loan to the king. Historians call it tribute or a special tax, and one is sure that it was given under pressure. The dates here are those of the records, not of the beads. The old forms of trade there are not found after the seventeenth century. The Quijos are one of the Indigenous nationalities of Ecuador’s Amazon today.',
		cites: [
			QUIJOS_LAND,
			CARATO_MARKET,
			CARATO_MITAYOS,
			CARATO_WEEK,
			CARATO_CARRIERS,
			CARATO_1604,
			CARATO_TRIBUTE,
			CARATO_TAX,
			CARATO_END,
			read(
				'En la Amazonía ecuatoriana habitan 11 nacionalidades indígenas. El Oriente, 7 August 2023',
				'https://www.eloriente.com/articulo/en-la-amazonia-ecuatoriana-habitan-11-nacionalidades-indigenas/41062',
				'Los Quijos son un pueblo ancestral que se encuentra en Napo.'
			)
		]
	},
	{
		id: 'X-COQ',
		text: 'A Spanish official’s report of 1582 says that Indigenous traders once paid their lords tribute in gold, cloth and beads of white or red bone. It speaks of all the towns in a district that took in the Pasto towns of today’s Carchi, Ecuador, but doesn’t name the Pastos there. One historian says that the records all call the beads bone, and doubts that witnesses took shell for bone. But the words quoted for the Pastos’ own beads were written of a people near Cali, farther north. Another historian says that they were seeds and seashells, and links them with the beads often found in Pasto graves. Both call them almost money: like gold, they could be exchanged for goods of all kinds. A third historian finds this unproven, and thinks it likely that their use as money was imposed by the Spaniards. The Pasto towns had to give them as tribute, both to their own lords and, from the 1550s, to Spaniards who held colonial grants of their tribute. An inspector ended payment in beads in 1616. The price comes from a Spanish assessment of the tribute due from Indigenous towns around San Juan de Pasto, so the map shows today’s Nariño. The dates here run from the first tribute list found, of 1558, to that inspection. The beads may be much older. The Pastos lived on both sides of today’s border, in Nariño and in Carchi. They are an Indigenous people of both countries today.',
		cites: [
			CHAQUIRA_BONE,
			CHAQUIRA_BONE_TOWNS,
			CHAQUIRA_MONEY,
			CHAQUIRA_NOT_SHELL,
			CHAQUIRA_CIEZA,
			CHAQUIRA_CALI,
			CHAQUIRA_SEEDS,
			CHAQUIRA_GRAVES,
			CHAQUIRA_MARKET,
			CHAQUIRA_QUASI,
			CHAQUIRA_DOUBT,
			CHAQUIRA_TRIBUTE,
			CHAQUIRA_1558,
			CHAQUIRA_ENDED,
			CHAQUIRA_PRICE,
			PASTO_LAND,
			read(
				'Carrión Sánchez, C. P. (2015). Desafiando al Estado-nación: Reclamos de autonomía del pueblo pasto. Universitas Humanística 80, p. 135',
				'https://www.redalyc.org/pdf/791/79135351006.pdf',
				'ubicados en zona fronteriza al norte de Ecuador y al sur de Colombia en la parte central del Departamento de Nariño y en el norte de la Provincia del Carchi'
			)
		]
	},
	{
		id: 'X-USK',
		text: 'Its dates start with an early price in bucks: in 1748 Conrad Weiser, Pennsylvania’s envoy, told the people of Logstown on the Ohio that a cask of whiskey would cost them five. No value in money was found before 1759.',
		cites: [
			read(
				'Weiser, C. (1748). Journal of a Tour to the Ohio, in Thwaites, R. G., ed. (1904), Early Western Travels, vol. 1',
				'https://www.gutenberg.org/ebooks/73714',
				'every cask of Whiskey shall be sold to You for 5 Bucks in your Town'
			)
		]
	},
	{
		id: 'X-USS',
		text: 'South Carolina ran the trade with its Indigenous neighbours itself in 1716–18, and with the Cherokee in 1762–65. In 1718 its price list for trade within the settlements put a gun at 16 pounds of heavy dressed deerskin. The colony’s commissioners also had enslaved Indigenous people bought, and sold them at auction in Charleston. From 1732 the prices are those of the weekly lists in The South-Carolina Gazette. The lists say “Skins” until 1746 and “Deer-Skins” after. They are taken as dressed: in 1764 the list prices those “in the Hair” apart, at 7s 6d to 10s. No price was found for 1719–31, nor for 1758–61, the years of war with the Cherokee.',
		cites: [SKIN_TABLE, SKINS_DRESSED, SKIN_SLAVES]
	},
	{
		id: 'X-USM',
		text: 'Shell beads were money in the region for over a thousand years before Europeans came. The dates here are those of two written accounts, not of the beads. In these years Spanish missions relied on Chumash labour. In 1792 José Longinos Martínez called the unit a ponco: two turns about the wrist and the extended third finger. How Hill’s hand-width relates to it is not known.',
		cites: [
			CHUMASH_AGE,
			FAUVELLE_PONCO,
			read(
				'US National Park Service. Native Inhabitants, Channel Islands National Park',
				'https://www.nps.gov/chis/learn/historyculture/nativeinhabitants.htm',
				'The mission system depended on the use of native labor to propel industry and the economy'
			)
		]
	},
	{
		id: 'X-USH',
		text: 'A chalk was a unit of account in the deerskin trade with the Creek (Muscogee) towns, not a coin. In claims of 1796, ten deerskins were 20 chalks. The trade is older than these dates, which are those of the papers found.',
		cites: [CHALK_SKINS, CHALK_TROUBLE]
	},
	{
		id: 'X-USF',
		text: 'The state was set up in what is now East Tennessee and never admitted to the Union. Taxes could be paid in goods at set prices, and its officers’ salaries in those goods or in the state’s money: deerskins at six shillings “the pattern”, raccoon or fox skins at 1s 3d, rye whiskey at 2s 6d a gallon. The Cherokee claimed much of its south, and their treaty with the United States in 1785 upheld the claim.',
		cites: [
			FRANKLIN_MONEY,
			wiki('State of Franklin', [
				'was an unrecognized',
				'The Cherokee claim to sovereignty over much of the area of southern Franklin'
			])
		]
	},
	{
		id: 'X-BRK',
		text: 'Settlers in Pará relied on Indigenous labour to gather and grow goods such as cacao, and bought enslaved Indigenous people with goods used as money. Coin arrived with the fleet in May 1750.',
		cites: [...PARA_LABOUR, PARA_COIN_ARRIVES]
	},
	{
		id: 'X-VER',
		text: 'Most of the pearls came from the fisheries around Margarita. By the late 1500s many of the divers there were enslaved Africans. Before them, Indigenous people had been captured and forced to dive.',
		cites: [
			wiki('Pearl hunting', [
				'indigenous peoples were captured and often forced to work as pearl divers',
				'The pearl industry was partially revived in the late sixteenth century when Spaniards replaced indigenous labor with'
			]),
			PEARL_FISHERY
		]
	},
	{
		id: 'X-BOC',
		text: 'Indigenous people grew and picked the coca in hot, wet valleys. The Jesuit José de Acosta wrote in 1590 that it cost them much labour, and that many who came down from the cold highlands to do it died.',
		cites: [
			read(
				'Acosta, J. de (1590). The Natural and Moral History of the Indies, trans. E. Grimston (1604), ed. C. R. Markham (1880), vol. I. London: Hakluyt Society, p. 246',
				'https://archive.org/details/naturalmoralhist01acos',
				'wherein the Indians endure much labour and paine to entertaine it, and often many die, for that they go from the Sierra and colde places to till and gather them in the valleys.'
			)
		]
	},
	{
		id: 'X-PYH',
		text: 'In the 1600s, Spanish settlers forced many Guaraní people to cut, dry and carry yerba mate, one of the goods this money was paid in. The tribute they owed the settlers was set in pesos huecos and paid off in labour. The Jesuit Antonio Ruiz de Montoya wrote in 1639 that the yerba had cost many thousands of them their lives. The Jesuits’ missions also sent Guaraní to gather it, at a high cost in lives, until they planted their own.',
		cites: [
			MONTOYA('ff. 8–9', [
				'Tiene la labor de aquesta yerua consumidos muchos millares de Indios, testigo soy de auer visto por aquellos montes ossarios bien grãdes de Indios',
				'Prohibio con graues penas el forçar los Indios al beneficio de la yerua',
				'mas no se cumple',
				'El Doctor don Francisco tassò los Indios en cinco pesos huecos',
				'pagados en dos meses de seruidumbre personal'
			]),
			read(
				'Perusset, M. (2011). Dinámicas socio-culturales entre los grupos guaraníes frente a la violencia del régimen de encomienda. Paraguay (siglos XVI–XVII). Revista Eletrônica da ANPHLAC 10, p. 168',
				'https://anphlac.emnuvens.com.br/anphlac/article/download/1292/1159',
				'los guaraníes eran empleados de manera intensiva en el trabajo de corte y curado de la yerba, para luego emplearlos en el transporte terrestre o fluvial'
			),
			read(
				'Pastore, M. (1990). Coerced Indigenous Labor and Free Mestizo Peasantry: A Property-Rights, Rent-Seeking View of Colonial Paraguay. MPRA Paper 27150, p. 11',
				'https://mpra.ub.uni-muenchen.de/27150/1/MPRA_paper_27150.pdf',
				[
					'supervised teams of indigenous laborers gathered yerba mate in far-off royally owned lands',
					'the operation was very costly in terms of human life',
					'the Jesuits eventually set up plantations in the missions themselves'
				]
			)
		]
	},
	{
		id: 'X-BRA',
		text: 'Much of the sugar was grown and made by enslaved people: at first mostly Indigenous, later mostly African.',
		cites: [
			SUGAR_SLAVERY,
			wiki('Slavery in Brazil', 'Slave labor was the driving force behind the growth of the')
		]
	},
	{
		id: 'X-BRP',
		text: 'Indigenous people were paid in this cloth: ordinarily two varas for a month’s work in 1653. The Jesuit António Vieira called these workers “half captive or half free”, and their pay unworthy even to be spoken of.',
		cites: [VIEIRA]
	},
	{
		id: 'X-USY',
		text: 'The dates are those of the dollar value, not of the shells. The Yurok, Karuk, Hupa, Tolowa, Wiyot and their neighbours used them long before. They are still used in ceremonies today.',
		cites: [
			wiki('Dentalium shell', 'dentalium was traditionally the most important unit of exchange'),
			read(
				'Clarke Historical Museum. The Irven & John Becker Memorial Collection',
				'https://clarkemuseum.org/becker-memorial-collection.html',
				[
					'Dentalium utilized by the Yurok, Hupa, Karuk, Tolowa, and Wiyot communities',
					'Today dentalium is sourced from around the world for use in local ceremonies and daily life'
				]
			),
			DENTALIUM_MONEY
		]
	},
	{
		id: 'X-MDT',
		text: 'Much of the tobacco was grown by enslaved people. By 1700 most plantations on the Chesapeake had more enslaved Black workers than servants.',
		cites: [
			wiki(
				'Tobacco in the American colonies',
				'By 1700, most plantations in Chesapeake had more black slaves than servants.'
			)
		]
	},
	{
		id: 'X-VAT',
		text: 'Much of the tobacco was grown by enslaved people. By 1700 most plantations on the Chesapeake had more enslaved Black workers than servants.',
		cites: [
			wiki(
				'Tobacco in the American colonies',
				'By 1700, most plantations in Chesapeake had more black slaves than servants.'
			)
		]
	},
	// R-174's rates of 1985–86 are the banking market's, against the page's "equal to the United States dollar".
	{
		id: 'GTQ',
		text: 'The quetzal was equal to the dollar only at the official rate. By 1985 that rate covered part of trade and the public debt. All other dealings went through a banking market, where the dollar cost more: the rates of 1985 and 1986 are that market’s.',
		cites: [
			book(
				'imf-areaer-1986',
				255,
				'All other transactions take place in the banking market at a fluctuating rate.'
			)
		]
	},
	// R-174's rates for these years are the market's, against the official ones the pages quote.
	{
		id: 'KRO',
		text: 'The 6,000 won to the dollar of 1953 was the official rate. It was kept low in the war, because the UN’s forces paid back in dollars, at that rate, the won they were advanced. In August 1953, just after the won was replaced, a dollar note fetched 264 hwan, or 26,400 of these won. The rates here from 1946 are the black market’s.',
		cites: [
			book(
				'yoo-2008',
				8,
				'the exchange rate was kept low and devaluation was delayed as long as possible'
			),
			book('yoo-2008', 9, 'Aug. 28, 1953 6.00 n.a. n.a. 26.4')
		]
	},
	{
		id: 'KRH',
		text: 'The 6,000 won to the dollar of 1953, or 60 hwan, was the official rate, kept low in the war. A dollar note fetched 264 hwan that August and 387 in December. The rates here for 1953 to 1955 are the market’s, and those from 1956 are official.',
		cites: [
			book(
				'yoo-2008',
				8,
				'the exchange rate was kept low and devaluation was delayed as long as possible'
			),
			book('yoo-2008', 9, [
				'Aug. 28, 1953 6.00 n.a. n.a. 26.4',
				'Dec. 15, 1953 18.0 n.a. n.a. 38.7'
			])
		]
	},
	{
		id: 'X-MAF',
		text: 'Falus, or flous, is the plural of fals, the Arabic name for a copper coin. Six went to the mouzouna, or blanquil, and 24 to the ounce, by the last count. Up to 1852 the word meant a piece a quarter the value, 24 to the mouzouna, so a falus of the 1860s counts as four older ones. The drop between 1852 and 1853 in the rates here is that change of name, not a fall in the dollar. Its exact year isn’t known: a handbook has the old count for 1852, and a book of 1854 the new.',
		cites: [
			book('beyda-1921', 11, 'puis 24 à la mouzouna'),
			read(
				'Mathews, F. A. (1879), in Papers relating to the Foreign Relations of the United States, 1879, document 401, p. 843',
				'https://history.state.gov/historicaldocuments/frus1879/d401',
				'24 to the copper ounce or 6 to a blankil, 4 blankils making a copper ounce'
			)
		]
	},
	{
		id: 'X-AFR',
		text: 'Fulus, or falus, was the general name for copper coins in Islamic countries, not one currency. It is the plural of fals, a word that goes back to the Byzantine follis. Jordan’s fils has the same plural.',
		cites: [
			book(
				'pamuk-2000',
				38,
				'Pul goes back to the Byzantine folis which was then adopted as fels or fulus in plural by the medieval Islamic societies.'
			),
			wiki('Jordanian dinar', '1000 fulus (singular is fils)')
		]
	},
	{
		id: 'X-CRM',
		text: 'In six of the contracts behind these rates, of 1721 to 1784, the rate comes from the price put on an enslaved person. Two of them were buying their own freedom. The contracts are records of slavery in colonial Costa Rica. The historian José Corrales writes that cacao would not have been produced there on such a scale without enslaved labour.',
		cites: [
			read(
				'Corrales, J. R. (2008). La esclavitud en Cartago 1750–1775. Diálogos, special number, p. 789',
				'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31202',
				'la producción de cacao no se hubiese dado en esa escala, sin la mano de obra esclava'
			)
		]
	},
	{
		id: 'X-CDK',
		text: 'Katanga proclaimed its independence from the Congo on 11 July 1960. In 1961 the UN Security Council rejected the claim that it was “a sovereign independent nation”.',
		cites: [
			wiki(
				'State of Katanga',
				'proclaimed its independence from Congo-Léopoldville on 11 July 1960'
			),
			read(
				'United Nations Security Council, resolution 169 (1961), p. 2',
				'https://digitallibrary.un.org/record/112133/files/S_RES_169%281961%29-EN.pdf',
				'rejecting the claim that Katanga is " a sovereign independent nation "'
			)
		]
	},
	{
		id: 'X-NGB',
		text: 'Biafra, until then Nigeria’s Eastern Region, declared its independence on 30 May 1967. The civil war that followed lasted until January 1970. Most of the civilians who died in it starved, under Nigeria’s blockade: estimates run from hundreds of thousands to about two million.',
		cites: [
			doc('symes-biafra', [
				'on 30 May 1967, the Eastern Region was declared an independent republic',
				'reports of starvation which cost hundreds of thousands of Biafran lives'
			]),
			wiki(
				'Biafra',
				'almost two million Biafran civilians (three-quarters of them small children) died from starvation caused by the total blockade of the region by the Nigerian government'
			)
		]
	},
	{
		id: 'X-RUC',
		text: 'Grigory Semenov, ataman of the Baikal Cossacks, led the anti-Bolshevik (White) forces in Transbaikalia, with Japan’s support. US Army intelligence estimated that he was responsible for executing 30,000 people in one year. He ordered that his notes be taken at par with the Siberian ones, on pain of arrest and a fine, but the order “remained only on paper”, and the market gave half as much for them.',
		cites: [
			wiki('Grigory Semyonov (general)', [
				'was a Japanese-supported leader of the White movement in Transbaikal',
				'U.S. Army intelligence estimated that he was responsible for executing 30,000 people in one year'
			]),
			CHITA_LAW,
			CHITA_HALF
		]
	},
	{
		id: 'X-MDK',
		text: 'This rouble was issued by the central bank of the Pridnestrovian Moldavian Republic, which broke away from Moldova and controls the area. The area is internationally recognised as part of Moldova, whose own currency is the leu.',
		cites: [
			wiki(
				'Transnistria',
				'landlocked breakaway state internationally recognised as part of Moldova'
			),
			wiki('Transnistrian ruble', 'Notes are issued by the Transnistrian Republican Bank')
		]
	},
	{
		id: 'X-MDR',
		text: 'This rouble is issued by the central bank of the Pridnestrovian Moldavian Republic, which broke away from Moldova and controls the area. The area is internationally recognised as part of Moldova, whose own currency is the leu.',
		cites: [
			wiki(
				'Transnistria',
				'landlocked breakaway state internationally recognised as part of Moldova'
			),
			wiki('Transnistrian ruble', 'Notes are issued by the Transnistrian Republican Bank')
		]
	},
	{
		id: 'X-SOH',
		text: 'This shilling is issued by the central bank of the Republic of Somaliland, which declared independence from Somalia in 1991 and controls much of the area it claims. Israel recognised it in December 2025. Most countries recognise the area as part of Somalia, whose own currency is the Somali shilling.',
		cites: [
			wiki('Somaliland', [
				'recognised by most countries as part of Somalia',
				'upon the declaration of independence following the Somali Civil War in 1991',
				'Israel became the first and only United Nations member state to formally recognise Somaliland',
				'It is currently in control of the vast majority of the former State of Somaliland'
			]),
			wiki('Somaliland shilling', 'is the official currency of the Republic of Somaliland')
		]
	},
	{
		id: 'RUB',
		text: 'Russia brought the rouble into circulation in Crimea on 24 March 2014, after annexing it. The UN General Assembly called on states not to recognise any change in the status of Crimea and Sevastopol.',
		cites: [
			wiki(
				'Republic of Crimea (Russia)',
				'On 24 March, the Russian ruble went into official circulation with parallel circulation of the Ukrainian hryvnia permitted until 1 January 2016'
			),
			read(
				'United Nations General Assembly, resolution 68/262 (27 March 2014), p. 2',
				'https://digitallibrary.un.org/record/767883/files/A_RES_68_262-EN.pdf',
				'not to recognize any alteration of the status of the'
			)
		]
	},
	...SERB_NOTES,
	...CROAT_NOTES,
	{
		id: 'RUB',
		text: 'The rouble is also used in Abkhazia and South Ossetia, which most countries regard as parts of Georgia.',
		cites: [
			wiki(
				'Russian ruble',
				'The Russian ruble is also used as a de facto legal tender in Baikonur, Abkhazia and South Ossetia.'
			),
			wiki('Abkhazia', 'recognised by most countries as part of Georgia'),
			wiki(
				'South Ossetia',
				'The Georgian government and all other UN member states regard South Ossetia as sovereign territory of Georgia.'
			)
		]
	},
	{
		id: 'TRY',
		text: 'The lira is also used in northern Cyprus. Only Türkiye recognises the state declared there in 1983; the UN Security Council considered the declaration legally invalid.',
		cites: [
			wiki(
				'Turkish lira',
				'It is also legal tender in the de facto state of the Turkish Republic of Northern Cyprus.'
			),
			wiki('Northern Cyprus', 'It is recognised only by Turkey'),
			read(
				'United Nations Security Council, resolution 541 (1983), p. 1',
				'https://www.hamamoto.law.kyoto-u.ac.jp/kogi/siryo/1983_Sres541e_Cyprus.pdf',
				'Considers the declaration referred to above as legally invalid'
			)
		]
	},
	{
		id: 'XOF',
		text: 'From 1945 to 1958 “CFA” stood for Colonies françaises d’Afrique, “French colonies of Africa”, and then for Communauté française d’Afrique, “French Community of Africa”.',
		cites: [
			wiki(
				'CFA franc',
				'Between 1945 and 1958, CFA stood for Colonies françaises d\'Afrique ("French colonies of Africa"); then for Communauté française d\'Afrique ("French Community of Africa")'
			)
		]
	},
	{
		id: 'ATS',
		text: 'The notes dated 1944 were issued by the Allied Military when the schilling came back on 30 November 1945.',
		cites: [
			wiki(
				'Austrian schilling',
				'The schilling was reintroduced after World War II on 30 November 1945 by the Allied Military, who issued paper money (dated 1944)'
			)
		]
	}
];

/** R-174: what the dollar rates of Japan's wartime zone in 1942–45 are worth, and who set the official ones. */
const SCHULER = (quote: string) => doc('schuler-asia-2005', quote);
const HUFF = (page: number, quote: string) => book('huff-2020', page, quote);
const SET_RATES = HUFF(
	112,
	'To fund the war effort, Japan imposed administratively set exchange rates'
);
const YEN_PARITIES = SCHULER(
	'when the rate was established at 1 Japanese yen = 1 military yen (China) = 1 Burmese rupee = 1 Javanese gulden = Malayan $1 = 1 Philippine peso = 1 Thai baht = 2 Japanese Oceanic shillings'
);
const YEN_PEGS = book(
	'wong-2025',
	68,
	'the Japanese government maintained a fixed exchange rate (1:1)'
);
const WHOLESALE = book(
	'wong-2025',
	69,
	'Monthly wholesale prices and inflation in Tokyo, Beijing and Shanghai'
);
const TAKAGI = (quote: string) =>
	read(
		'Takagi, S. (2025). Building a Potemkin village in occupied China: Japan’s wartime system of linked trade, 1939–43. The Economic History Review (Osaka University repository)',
		'https://ir.library.osaka-u.ac.jp/repo/ouka/all/103457/EconHistRev.pdf',
		quote
	);
const OUTLAWED = HUFF(
	103,
	'After the first year of occupation, Japanese administrations outlawed the use of pre-war currencies. Their mere possession was deemed criminal and led to draconian punishment'
);
const PEGGED = (what: string, later: string) =>
	`The dollar rates for 1942–44 are estimates, not rates anyone could use. Japan kept ${what} officially at one yen, but practically nobody could change yen into dollars while Japan was at war with the United States. 1942 takes the yen’s last rate, of 1941. ${later}`;
const LIKE_THE_YEN =
	'1943–45 follow the yen’s own estimates, from black-market prices in Japan. Japan’s rule ended in 1945, but that year’s figure is for the whole of it.';
const AT_PAR = HUFF(
	88,
	'colonial currencies were allowed to circulate at par alongside Japanese military scrip'
);
const OUTLAWED_NOTE =
	'The rate for 1942–44, during the Japanese occupation, is the pre-war one, shown as an estimate of what the money was worth; practically nobody could change it into dollars. In the first year it still passed beside the occupation’s notes. After that the Japanese administration made it a crime to use or hold it, with harsh punishments.';
const WARTIME_NOTES: Note[] = [
	{
		id: 'JPY',
		text: 'Practically nobody could change yen into dollars from 1942 to 1945, when Japan was at war with the United States. The figures for 1943–45 are rough estimates, worked back from the black market’s dollar rate of 1946 by black-market food prices in Japan. No such prices were found for 1942, which takes the last rate, of 1941, as an estimate. The yen’s rates with the currencies of Japan’s colonies, of the countries it occupied, and of Thailand and French Indochina were set by governments, so they were not market rates.',
		cites: [
			read(
				'Bank of Japan, Institute for Monetary and Economic Studies (2018). Black Market Prices during World War II in Japan: An Estimate Using the Hedonic Approach. Discussion Paper 2018-E-17',
				'https://www.imes.boj.or.jp/research/papers/english/18-E-17.pdf',
				'This paper derives data related to the black-market prices of goods during World War II (WWII) in Japan'
			),
			SCHULER(
				'Taiwan, Korea, and Manchuria were also parts of the Japanese yen currency zone through their older pegs to the yen.'
			),
			YEN_PARITIES,
			SET_RATES
		]
	},
	{
		id: 'X-TWY',
		text: PEGGED('the yen of Taiwan, then under Japanese rule,', LIKE_THE_YEN),
		cites: [SCHULER('1 Taiwanese yen / Taiwan dollar or yuan = 1 Japanese yen')]
	},
	{
		id: 'X-KRY',
		text: PEGGED('the yen of Korea, then under Japanese rule,', LIKE_THE_YEN),
		cites: [SCHULER('1 Korean won = 1 Japanese yen')]
	},
	{
		id: 'X-CNM',
		text: PEGGED(
			'the yuan of Manchukuo, the state it had set up in occupied Manchuria,',
			'1943 and 1944 compare prices in its capital, Changchun (which it called Hsinking), with American ones. Those prices were official and held down, so the yuan was probably worth less. 1945 takes what China’s Nationalist government gave for the notes after the war.'
		),
		cites: [
			SCHULER(
				'The Manchukuo yen was pegged to the Japanese yen at 1 Manchukuo yen = 1 Japanese yen.'
			),
			SCHULER('established a puppet government of Manchuria, which they called Manchukuo')
		]
	},
	{
		id: 'X-CNJ',
		text: PEGGED(
			'the Mengjiang Bank’s yuan, issued in occupied Inner Mongolia,',
			'1943 and 1944 take the rate of occupied Beijing’s yuan, as no prices were found for the region. 1945 takes what China’s Nationalist government gave for the notes after Japan’s surrender.'
		),
		cites: [
			YEN_PEGS,
			TAKAGI(
				'the Inner Mongolia border region, for which it invented the name Mengkiang (Mengjiang)'
			)
		]
	},
	{
		id: 'X-CNF',
		text: 'The dollar rates for 1942–44 are estimates, not rates anyone could use. 1942 takes the yen’s last rate, of 1941, and 1943 and 1944 compare Beijing’s prices with American ones. 1945 takes the rate that China’s Nationalist government set for the notes after Japan’s surrender. Japan kept this yuan officially at one yen, but that rate was too high: from December 1941 to May 1944 wholesale prices rose nearly fourfold in Beijing, and by a fifth in Tokyo by its official index (both derived).',
		cites: [
			YEN_PEGS,
			TAKAGI('the overvaluation of the official rate fixed to the Japanese yen'),
			WHOLESALE
		]
	},
	{
		id: 'X-CNN',
		text: 'The rates for 1942–45 are worked out from what Swiss francs, dollars and gold fetched in Shanghai, not from the official rate. That was set at 18 Japanese military yen to 100 yuan in March 1942 and stayed there while the yuan lost most of its value: by May 1944 wholesale prices had risen nearly elevenfold in Shanghai, and by a sixth in Tokyo by its official index (both derived).',
		cites: [TAKAGI('on 22 March, the new rate was set at ML¥18'), WHOLESALE]
	},
	{
		id: 'THB',
		text: 'The dollar rates for 1942–44 are estimates, from the yen’s last rate for 1942 and from prices in Bangkok after that. Thailand was allied to Japan. In 1942 the two governments agreed to lower the baht from about 1.56 yen to one yen. That rate was set by agreement, with Japan’s army in the country, not by a market.',
		cites: [
			read(
				'Foreign Relations of the United States, 1942, vol. I, document 808',
				'https://history.state.gov/historicaldocuments/frus1942v01/d808',
				'This mission negotiated and signed a Yen–Baht'
			),
			SCHULER('= 1.557 Japanese yen'),
			SCHULER(
				'and Thailand, though occupied by Japanese troops, did not have Japanese occupation currency'
			)
		]
	},
	{
		id: 'X-ICP',
		text: 'The dollar rates for 1942–44 are estimates, from the yen’s last rate for 1942 and from prices in Saigon after that. Indochina was under French colonial rule, with Japanese troops in the country. The piastre’s rate with the yen, about one to one, was fixed between the French colonial government and Japan, not by a market.',
		cites: [
			SCHULER('0.976 Indochinese piastre = 1 Japanese yen'),
			HUFF(90, 'colonial government was in no position to resist demands from Tokyo')
		]
	},
	{
		id: 'X-MYD',
		text: 'The rate for 1942–44, during the Japanese occupation, is the pre-war one, shown as an estimate of what this dollar was worth. It could not then be changed into pounds. It soon went out of circulation: people hoarded it, trusting it more than the occupation’s notes, and after the first year the Japanese administration made it a crime to use or hold it. Those notes were officially equal to it, but fell quickly against it on the black market.',
		cites: [
			SCHULER('it was inconvertible into the pound sterling'),
			SCHULER(
				'Malayan dollars soon went out of circulation because they were hoarded as a more reliable store of value than Japanese military currency.'
			),
			OUTLAWED,
			SCHULER(
				'on the black market, the military dollar depreciated rapidly against the still-hoarded Malayan dollar'
			)
		]
	},
	{
		id: 'PHP',
		text: OUTLAWED_NOTE,
		cites: [
			AT_PAR,
			OUTLAWED,
			HUFF(104, 'In the Philippines, the only monetary substitutes left were the clandes')
		]
	},
	{
		id: 'HKD',
		text: 'The rate for 1942–44, during the Japanese occupation, is the pre-war one, shown as an estimate of what the money was worth; practically nobody could change it into US dollars. The occupation authorities brought in military yen, at first for two Hong Kong dollars and soon for four. They ordered holders to exchange their dollars by the end of May 1943, after which the money was no longer legal tender.',
		cites: [
			read(
				'Bank for International Settlements, 13th Annual Report, 1943, p. 49',
				'https://www.bis.org/publications/annual-report-1943.pdf',
				[
					'was originally fixed at Hong Kong $2 = Military Yen 1, but was soon altered to Hong Kong $4 = Military Yen 1',
					'all holders of Hong Kong dollars were told to exchange them for military yen before 31st May 1943'
				]
			)
		]
	},
	{
		id: 'X-NIG',
		text: 'The rate for 1942–44, during the Japanese occupation, is the pre-war one, shown as an estimate of what the money was worth; practically nobody could change it into dollars. The Japanese administration let this money circulate beside its own notes, and it rose steadily against them.',
		cites: [HUFF(103, 'the guilder continuously appreciated against Japanese-issued')]
	},
	{ id: 'X-SKD', text: OUTLAWED_NOTE, cites: [AT_PAR, OUTLAWED] },
	{ id: 'X-MYN', text: OUTLAWED_NOTE, cites: [AT_PAR, OUTLAWED] },
	{ id: 'X-MMR', text: OUTLAWED_NOTE, cites: [AT_PAR, OUTLAWED] },
	{
		id: 'X-MMJ',
		text: 'The rates for 1943–45 are estimates from prices in Rangoon. Officially these notes stayed equal to the old Burmese rupee and to the yen, but the rates were set by the Japanese authorities, and no record of what the notes were worth in trade from 1943 has been found.',
		cites: [
			SCHULER('1 Japanese military rupee (= 1 Japanese yen) = 1 (Burmese) Indian rupee'),
			SET_RATES
		]
	},
	{
		id: 'X-IDJ',
		text: 'The rates for 1943 and 1944 are estimates from prices in Jakarta, called Batavia until December 1942. Japan’s occupation authorities kept these notes officially equal to the old guilder and to the yen. On the black market they fell to a third or a quarter of the old guilder near the end of the war, but the sources disagree about the years before.',
		cites: [
			YEN_PARITIES,
			SCHULER(
				'Toward the end of the war, occupation currency fell to 3-4 occupation guilders per Javasche Bank-issued guilder.'
			),
			HUFF(103, 'the guilder continuously appreciated against Japanese-issued')
		]
	}
];

export const NOTE_CITES = [...NOTES, ...WARTIME_NOTES]
	.map((n) => n.cites.map((cite) => ({ label: `NOTES.${n.id}`, cite })))
	.flat();

/** For the details file. */
export function notesByCurrency(): Record<CurrencyId, CurrencyNote[]> {
	const out: Record<CurrencyId, CurrencyNote[]> = {};
	for (const n of [...NOTES, ...WARTIME_NOTES])
		(out[n.id] ??= []).push({
			text: n.text,
			// Two passages of one page are one source.
			sources: n.cites
				.filter(
					(c, i) => n.cites.findIndex((d) => d.citation === c.citation && d.url === c.url) === i
				)
				.map((c) => ({ citation: c.citation, url: c.url }))
		});
	return out;
}
