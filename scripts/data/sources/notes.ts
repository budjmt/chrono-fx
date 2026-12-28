/**
 * Notes on a currency's data that no single rate carries, such as why its first years have no
 * rate, shown in its details (Details.notes).
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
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
/** Croatia's money in the parts of Bosnia that Herzeg-Bosnia held. */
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

export const NOTE_CITES = NOTES.map((n) =>
	n.cites.map((cite) => ({ label: `NOTES.${n.id}`, cite }))
).flat();

/** For the details file. */
export function notesByCurrency(): Record<CurrencyId, CurrencyNote[]> {
	const out: Record<CurrencyId, CurrencyNote[]> = {};
	for (const n of NOTES)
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
