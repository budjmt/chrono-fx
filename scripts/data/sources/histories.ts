/**
 * Passages quoted from the sources, for currencies whose Wikipedia article is missing or about
 * something else (a neighbour's coin), shown first in their details (Details.histories). None of
 * the text is the app's: each excerpt is its source's own words, in its own language, checked
 * against the source by `pnpm data:citations`. Parts of one excerpt are shown joined by "[…]",
 * where a footnote mark or some words are left out.
 */
import type { CurrencyHistory, CurrencyId } from '../../../src/lib/domain/types.js';
import { book, doc, wiki, type Citation } from '../cite.js';

interface Excerpt {
	cite: Citation;
	/** BCP 47 language of the passage, when not English. */
	lang?: string;
	/**
	 * The passage follows straight on from the one before in the source (a footnote mark aside),
	 * so nothing between them is left out. Without it, "[…]" marks the gap.
	 */
	follows?: true;
}

interface History {
	id: CurrencyId;
	excerpts: Excerpt[];
}

const LOCATELLI = (page: number, quote: string | string[]) => book('locatelli-2025', page, quote);
const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const DOC5 = (page: number, quote: string | string[]) => book('grierson-doc5-1999', page, quote);
const DEVROEY = (page: number, quote: string | string[]) => book('devroey-2015', page, quote);
const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const HAIDER = (page: number, quote: string | string[]) => book('haider-2024', page, quote);
const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);
const DINAR = (page: number, quote: string | string[]) => book('iranica-dinar', page, quote);
const DIRHAM = (page: number, quote: string | string[]) => book('iranica-dirham', page, quote);
const BACHARACH = (page: number, quote: string | string[]) => book('bacharach-1973', page, quote);
const MUNRO = (page: number, quote: string | string[]) => book('munro-2009', page, quote);
const PENG_EARLY = (page: number, quote: string | string[]) => book('peng-1994-early', page, quote);
const SEEGER = (page: number, quote: string | string[]) => book('seeger-1978', page, quote);
const FRAGNER = (page: number, quote: string | string[]) => book('fragner-1987', page, quote);
const ACHAEMENID = (quote: string | string[]) => wiki('Achaemenid coinage', quote);
const DEBEN = (quote: string | string[]) => wiki('Deben (unit)', quote);
const GUILDER = (quote: string | string[]) => wiki('Dutch guilder', quote);
const RIKSDALER = (quote: string | string[]) => wiki('Swedish riksdaler', quote);
const en = (cite: Citation): Excerpt => ({ cite });
const fr = (cite: Citation): Excerpt => ({ cite, lang: 'fr' });
const de = (cite: Citation): Excerpt => ({ cite, lang: 'de' });
const ja = (cite: Citation): Excerpt => ({ cite, lang: 'ja' });
const tr = (cite: Citation): Excerpt => ({ cite, lang: 'tr' });
const ca = (cite: Citation): Excerpt => ({ cite, lang: 'ca' });
const ro = (cite: Citation): Excerpt => ({ cite, lang: 'ro' });
const nl = (cite: Citation): Excerpt => ({ cite, lang: 'nl' });
const es = (cite: Citation): Excerpt => ({ cite, lang: 'es' });
const zh = (cite: Citation): Excerpt => ({ cite, lang: 'zh' });
const it = (cite: Citation): Excerpt => ({ cite, lang: 'it' });

/** The Leeward Islands' common dollar of 1800 on, and the date an island's pound became sterling. */
const leeward = (sterling: string): Excerpt[] => [
	en(
		CHALMERS(76, [
			'With the dawn of the nineteenth century the doubloon, as 16 dollars, came to be the standard coin of the Leeward Islands',
			'Antigua, Montserrat, Nevis, and St. Kitts agreed in having a common rating of the dollar at 9s., or 12 bits'
		])
	),
	en(CHALMERS(78, ['The next step was to assimilate the money of account to sterling', sterling]))
];
/** Dominica and the Virgin Islands, joined to the Leeward Islands late (Chalmers wrote in 1893). */
const LATER_LEEWARDS = en(
	CHALMERS(60, [
		'St. Kitts, Antigua, Montserrat, and Nevis were the four original Leeward Islands',
		'Dominica and the Virgin Islands being added about a century ago'
	])
);

export const HISTORIES: History[] = [
	{
		// No article on Merovingian gold as such: "Tremissis" is a neighbour's (R-079).
		id: 'X-XMS',
		excerpts: [
			fr(
				MERO(
					179,
					'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins Justin II, Tibère, Maurice, Phocas et Héraclius. Après 613, au moment où le roi Clotaire II réunifie l’ensemble des royaumes mérovingiens, les fabrications continuent avec les mêmes types, mais cette fois-ci aux noms des rois mérovingiens.'
				)
			),
			fr(
				MERO(
					179,
					'Les deux frères frappent respectivement à Arles et Marseille, avec Eligius d’abord, pour un bref moment jusque vers 640, puis seuls, eux et leurs successeurs jusqu’à l’arrêt des frappes d’or vers 675.'
				)
			),
			fr(
				MERO(
					179,
					'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 % (avec des titres un peu plus bas pour les ateliers de Viviers ou de Valence). On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 % et à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639), puis une plongée rapide du titre, doublée d’une augmentation de la dispersion des valeurs.'
				)
			)
		]
	},
	{
		id: 'X-XFD',
		excerpts: [
			fr(
				DEVROEY(
					181,
					'Les premiers deniers mérovingiens ont une masse théorique de 1,35 g, soit une taille de 240 deniers à la livre. Pour la période de frappe des deniers mérovingiens de 675 à 750, les titres d’argent varient de 40 à 100%.'
				)
			),
			fr(
				DEVROEY(181, [
					'dès l’accession au trône de Pépin III qui remplaça les petits deniers d’argent mérovingiens de facture et de poids irréguliers',
					'par des pièces plus lourdes renvoyant au nom et au titre du nouveau roi'
				])
			),
			fr(
				DEVROEY(
					197,
					'L’introduction du denier lourd par Charlemagne durant l’hiver 793/4 marque un véritable tournant dans la standardisation de la monnaie. La masse du denier est relevée de 30% de 1,3 g à 1,7 g'
				)
			),
			fr(
				DEVROEY(
					203,
					'Les nouveaux deniers reprennent la masse (1,7 g), l’aloi (en principe d’argent monnayé pur)'
				)
			)
		]
	},
	{
		// German Wikipedia's article; the English "Florin" is about Florence's coin.
		id: 'X-XRG',
		excerpts: [
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Der Rheinische Gulden (lat.: florenus Rheni) war im Spätmittelalter die regionale Goldwährung im Geltungsbereich des Rheinischen Münzvereins.'
				)
			),
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Als Vorläufer dieses Rheinischen Guldens mögen die Einzelprägungen der vier Kurfürsten gelten, die spätestens ab 1354 begannen. Diese waren nach Gewicht und Gepräge noch echte Florine: 66 von ihnen gingen auf die Kölner Mark von 233,856 g, das Raugewicht betrug also 3,543 g, der Feingehalt von 23½ Karat bedeutete ein Feingewicht von 3,469 g.'
				)
			),
			{
				// After the last, with only the footnote mark "a" between.
				follows: true,
				lang: 'de',
				cite: doc(
					'dewiki-rheinischer-gulden',
					'Aber schon mit Gründung des Münzvereines wurde der Feingehalt auf 23 Karat reduziert (= 3,396 g Gold); bis 1417 blieb zumindest das Raugewicht konstant, der Goldanteil wurde jedoch über 22½ Karat 1399 (= 3,322 g), 22 Karat 1409 (= 3,248 g) bis auf 20 Karat (= 2,952 g) abgesenkt.'
				)
			},
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Die Goldgulden des Rheinischen Münzvereines wurden überall als Handelsmünze akzeptiert und bis ins 17. Jahrhundert als Rechnungsmünze verwendet.'
				)
			)
		]
	},
	{
		id: 'X-XBT',
		excerpts: [
			en(
				DOC5(
					42,
					'The basic silver coin, much heavier than any previous Byzantine silver coin, and thus taking over some of the functions of the gold, was the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367 with a value of half the debased hyperpyron of the mid-century.'
				)
			),
			en(
				DOC5(
					11,
					'A silver coin equal in value to even a debased hyperpyron would have had to weigh some 18 g, and this was apparently thought something too revolutionary to contemplate in a world where, for centuries, no silver coin had weighed much above 4 g and most had been much below this figure. Instead a coin known as a stavraton was struck having the value of a half hyperpyron, and with it fractions of a half and an eighth, but there was no quarter, for this would have weighed ca. 2 g and the Venetian silver grosso of nearly this weight still circulated widely in the empire.'
				)
			),
			en(
				DOC5(
					11,
					'The stavraton had the virtue of being a coin of high-quality silver, but its slovenly appearance contrasts sadly with the Gothic designs and elegant lettering of the contemporary coinage of almost every country in western Europe.'
				)
			)
		]
	},
	{
		id: 'X-OTA',
		excerpts: [
			en(
				PAMUK(
					34,
					'Until the minting of gold coins in the last quarter of the fifteenth century, Ottoman coinage consisted of the small silver akçe and the copper mangır. The basic unit of account was the akçe or akça, which has the connotation of “white.” Western sources also refer to it as asper which has the same connotation.'
				)
			),
			en(
				PAMUK(
					58,
					'From 1481 until 1585, its weight and silver content remained unchanged except for the relatively small debasement of 7 percent undertaken in 1566.'
				)
			),
			en(
				PAMUK(
					135,
					'The growing fiscal difficulties culminated in the largest debasement to date and one of the largest in Ottoman history that reduced the silver content of the akçe by 44 percent. Whereas 450 akçes had been legally struck from 100 dirhams of “pure” silver, the mints were now ordered to strike 800 akçes from the same amount of silver.'
				)
			),
			en(
				PAMUK(
					19,
					'From the 1580s until the 1640s, however, was an unusually turbulent period with frequent debasements and major fluctuations in the value of the currency which eventually led to the cessation of mint activity in the Balkans and Anatolia. The akçe was reduced to an invisible unit of account while actual exchanges were often undertaken with European coinage.'
				)
			),
			tr(
				doc(
					'trwiki-akce',
					"1687'de Osmanlı para sistemindeki akçe birimi kaldırılıp paralar, kuruş usulüne göre basıldı. Bu tarihten sonra akçe adıyla para basılmayıp, sadece hesaplarda kullanılan bir birim haline geldi."
				)
			)
		]
	},
	{
		// "Mughal currency" is about all the empire's coins; Haider (2024) is CC BY 4.0.
		id: 'X-INM',
		excerpts: [
			en(
				wiki(
					'Rupee',
					'During his reign from 1538/1540 to 1545, Sher Shah Suri of the Sur Empire set up a new civic and military administration and issued a coin of silver, weighing 178 grains, which was also termed the Rupiya.'
				)
			),
			en(
				HAIDER(
					36,
					'The Mughal state issued multiple metallic money consisting of the silver rūpiya or rupee (178 grains), the gold muhr (169 grains) and a heavy copper coin called paisa or dām (323 grains), as well as their fractions (juz), namely one-sixteenth of the rupee (āna), adhela (half paisa), pā’ula (quarter paisa), damrī (one eighth).'
				)
			),
			en(
				HAIDER(
					49,
					'the rupee was struck to very high fineness (99.54 percent) in the sixteenth century. Numismatic and textual evidence suggests that the alloy content of the rupee marginally increased, and its fineness declined, in the next century.'
				)
			),
			en(
				HAIDER(50, [
					'The laboratory results show that all rupee coins have very similar silver content',
					'(fineness) in the range of 97.9–99.2 percent with an average of 98.8 percent.'
				])
			),
			en(
				HAIDER(
					50,
					'When the fineness of the rupee declined in the eighteenth century, its circulation was localized'
				)
			)
		]
	},
	{
		// Peng's translation calls the tael (liang) an ounce.
		id: 'X-CNL',
		excerpts: [
			en(
				PENG(
					668,
					'Though the coinage of Qing was on a standard under which silver and coins were to be circulated with equal emphasis, from the government’s point of view, the important thing was silver'
				)
			),
			en(
				PENG(
					668,
					'The Qing Dynasty’s use of silver may be divided into three stages. The first stage comprises the first hundred years, during which most places in the country used only lumps of silver. Though these were cast into the shape of ingots, they were still reckoned by the ounce.'
				)
			),
			en(
				PENG(668, [
					'The first is the Original Treasure, generally called Treasure Silver, or Horse-hoof Silver because it resembled a horse’s hoof',
					'A large Original Treasure weighed 50 ounces.'
				])
			),
			en(
				PENG(
					669,
					'Such standard silver ounces of account were adopted because there was no standard money actually in the market, which made commercial calculations very inconvenient.'
				)
			),
			en(
				PENG(
					670,
					'Nevertheless, each locality had its own money of account, and from a national perspective, this amounted to not having any unit of account at all.'
				)
			)
		]
	},
	{
		// Japanese Wikipedia's "Koban"; the English "Ryō (Japanese coin)" is two sentences.
		id: 'X-JPR',
		excerpts: [
			ja(doc('jawiki-koban', '小判（こばん）とは、江戸時代に流通した金貨の一種である。')),
			ja(
				doc(
					'jawiki-koban',
					'江戸幕府を開くに先立ち、徳川家康は大判より小型のものとし、墨書を極印に改め一般流通を想定した通貨を発行する構想を持っており、慶長6年（1601年）に徳川家康が後藤家に命じて鋳造させた慶長小判を嚆矢とし、万延元年（1860年）発行の万延小判まで10種が発行された。'
				)
			),
			ja(
				doc(
					'jawiki-koban',
					'後世に金銀産出の衰退、幕府の支出拡大による慢性的な財政難の補填のため、正徳･享保期を除き、時代ごとに主に出目（改鋳利益）の収得を目的とした品位（金含有率）・量目ともに改悪されることが多かった。'
				)
			),
			ja(doc('jawiki-koban', '明治以降新貨条例が施行され、1両は1圓（円）と等価とされ'))
		]
	},
	{
		// Japanese Wikipedia's "Chōgin": the silver money the monme counted.
		id: 'X-JPM',
		excerpts: [
			ja(
				doc(
					'jawiki-chogin',
					'丁銀（ちょうぎん）とは、日本国内において主に商取引用として室町時代後期から明治維新まで流通した銀貨である。'
				)
			),
			ja(
				doc(
					'jawiki-chogin',
					'額面は天秤による量目の実測値で、商取引において銀何貫、銀何匁と表記される銀目取引の通貨単位であった。'
				)
			),
			ja(
				doc('jawiki-chogin', '額面は記載されておらず、量目によって貨幣価値が決まる秤量貨幣である')
			),
			ja(
				doc(
					'jawiki-chogin',
					'慶応4年5月（1868年）に、明治維新政府は銀目廃止令の布令を出し、丁銀は豆板銀と共に流通停止となった'
				)
			)
		]
	},
	// Added with R-079's follow-up (2026-12-15): currencies added since whose History was empty.
	{
		id: 'X-BBC',
		excerpts: [
			en(
				CHALMERS(
					46,
					'From the historical point of view, the currency of Barbados is of greater interest than that of any other existing colony.'
				)
			),
			en(
				CHALMERS(
					47,
					'About 1715 Barbados dispensed with the use of commodities as money, and finally established a metallic standard.'
				)
			),
			en(
				CHALMERS(
					57,
					'ten years’ experience of the new system led to the passing of the local Act of 21st August 1848 (No. 195) for the assimilation of the Colonial currency and moneys of account to sterling'
				)
			)
		]
	},
	{
		id: 'X-JMC',
		excerpts: [
			en(
				CHALMERS(
					97,
					'A special importance attaches to the early history of currency in this island, seeing that in the seventeenth and eighteenth centuries it was the bullion-centre of the British possessions in the New World.'
				)
			),
			en(
				CHALMERS(111, [
					'But instead of retaining the needless complications of "currency," Jamaica, in 1839, passed an Act (3 Vic. cap. 39) enacting',
					'That, as from 31st December 1840, the currency of the United Kingdom should be that of Jamaica.'
				])
			)
		]
	},
	{
		id: 'X-BMC',
		excerpts: [
			en(
				CHALMERS(
					150,
					'has the distinction of having been the first of existing Colonies to strike a separate coin for its own exclusive use.'
				)
			),
			en(
				CHALMERS(
					151,
					'From 1658 onwards coin tended to supplant tobacco for external, if not for internal, payments'
				)
			),
			en(
				CHALMERS(
					159,
					'the colony in 1841 wisely dispensed with its old system of denominational currency by enacting that on and after 1st January 1842 the currency of the United Kingdom'
				)
			)
		]
	},
	{
		id: 'X-AGC',
		excerpts: [
			en(
				CHALMERS(66, [
					'Consequently, five years later, Antigua passed the quaint local Act of 26th March 1699.',
					'is notable as first introducing in the Leeward Islands (i) a rating of silver coins by weight, and (ii) a concurrent rating of gold coins'
				])
			),
			...leeward('Antigua, 13th January 1847')
		]
	},
	{
		id: 'X-KNC',
		excerpts: [
			en(
				CHALMERS(63, [
					'Still later evidence of the internal circulation of commodities as money is afforded by a Revenue Act passed in St. Christopher in 1784',
					'And whereas it may be burthensome and oppressive to the Inhabitants of this Island to pay the amount in specie, be it enacted that the payment of the taxes aforesaid may be in cash, sugar, or rum, at the option of the person or persons liable to pay the same.'
				])
			),
			...leeward('St. Kitts, 20th August 1849')
		]
	},
	{
		id: 'X-KNN',
		excerpts: [
			en(
				CHALMERS(
					62,
					'This step deposed sugar from being the standard, as is shown in the case of Nevis.'
				)
			),
			...leeward('Nevis, 18th November 1858')
		]
	},
	{
		id: 'X-MSC',
		excerpts: leeward('Montserrat, 1st December 1864')
	},
	{
		id: 'X-VGC',
		excerpts: [
			LATER_LEEWARDS,
			en(
				CHALMERS(79, [
					'There were no troops in the Islands to attract sterling coins, and the commerce of the little community was mainly with St. Thomas and the neighbouring Danish Islands.',
					'Moreover, as a result of the cutting and stamping of dollars in 1801, the Virgin Islands possessed a circulatory medium which from sheer badness could only disappear if demonetised, or if driven out by a currency still worse.'
				])
			),
			en(
				CHALMERS(78, [
					'The next step was to assimilate the money of account to sterling',
					'Virgin Islands, 25th October 1852'
				])
			)
		]
	},
	{
		id: 'X-DMC',
		excerpts: [
			LATER_LEEWARDS,
			en(
				CHALMERS(78, [
					'The next step was to assimilate the money of account to sterling',
					'Dominica, 13th June 1842'
				])
			)
		]
	},
	{
		id: 'X-GDC',
		excerpts: [
			en(
				CHALMERS(82, [
					'the currency of the three Windward Islands (Grenada, St. Vincent, and St. Lucia) was derived from, and identical with, that of the Leewards',
					'But the characteristic feature of the Windward Islands was the prevalence of the Portuguese Johannes as the standard coin.'
				])
			),
			en(
				CHALMERS(
					90,
					'This measure (which Grenada had been anxious to adopt since 1825, and St. Vincent since 1834) was readily carried out by the passing of a local Act on 16th December 1839 by St. Vincent, and on 24th August 1840 by Grenada.'
				)
			)
		]
	},
	{
		// An English Wikipedia stub, from an Internet Archive copy: the details can't fetch it.
		id: 'X-MZR',
		excerpts: [
			en(
				doc('enwiki-mz-real', [
					'The real (plural: réis) was the currency of Portuguese Mozambique until 1914. It was equivalent to and circulated alongside the Portuguese real.',
					'Coins specific for Mozambique were issued until 1853, whilst the first banknotes appeared in 1877. The real was replaced by the escudo at a rate of 1 escudo = 1000 réis.'
				])
			)
		]
	},
	{
		id: 'X-STR',
		excerpts: [
			en(
				doc(
					'enwiki-st-real',
					'The real was the currency of Portuguese São Tomé and Príncipe until 1914. It was equivalent to the Portuguese real. Coins were issued specifically for São Tomé and Príncipe until 1825 and banknotes were issued for the colony beginning in 1897. The real was replaced by the escudo at a rate of 1000 réis = 1 escudo.'
				)
			)
		]
	},
	{
		id: 'X-ESB',
		excerpts: [
			ca(
				doc(
					'cawiki-lliura-barcelonina',
					'La lliura barcelonina era una unitat monetària encunyada a Barcelona i utilitzada a l’edat mitjana i l’edat moderna a Catalunya.'
				)
			),
			{
				follows: true,
				lang: 'ca',
				cite: doc(
					'cawiki-lliura-barcelonina',
					'Va ser la moneda oficial de la República Catalana l’any 1641 però ja s’hi usava a l’edat mitjana. A la baixa edat mitjana va arribar a ser una de les monedes més fortes a la Mediterrània i a Europa, malgrat que a partir de finals del segle xiv va anar reculant fora del país en front d’altres monedes. Tot i així, va continuar funcionant com a moneda de compte.'
				)
			},
			en(
				doc(
					'enwiki-croat-coin',
					'The croat was a silver coin of Catalonia introduced by the king Peter III in 1285 and minted at Barcelona, Perpignan and Tortosa.'
				)
			),
			en(
				doc(
					'enwiki-croat-coin',
					'The croat was originally worth twelve terns of 25% silver billon. In 1340 the gold florín was introduced at a value of eleven croats. The purity of the florín was fixed at eighteen carats (75% gold) in 1365. As the popularity of the florín and the croat grew, the Aragonese empire settled into bimetallism. The Catalan croat was equivalent in value to the Aragonese ral (which went by many names: grosso, real, alfonsino, anfusinus). It was the most stable of all the Aragonese coinage and widely used in the Mediterranean trade.'
				)
			),
			ca(
				doc(
					'cawiki-moneda-catalana',
					"A partir del 1612, com que el diner valia poc, es generalitza l'encunyació de múltiples superiors com el sou i la lliura, que al Principat van estar en circulació fins a prou més enllà del 1714."
				)
			),
			ca(
				doc(
					'cawiki-croat',
					"Es van encunyar croats durant segles, encara que la quantitat de plata que duien va anar variant. Els darrers croats es van fer a Barcelona els anys 1705 i 1706, primer a nom de Felip V de Borbó, i després per al pretendent Carles III d'Àustria."
				)
			)
		]
	},
	{
		// Catalan Wikipedia's article on Barcelona's pound, on the two derived from it.
		id: 'X-ESV',
		excerpts: [
			ca(
				doc(
					'cawiki-lliura-barcelonina',
					'Els tres sistemes comptaven amb lliures que tenien com a divisors 20 sous o també 240 diners.'
				)
			),
			ca(
				doc('cawiki-lliura-valenciana', [
					"La lliura valenciana era una unitat monetària referencial pertanyent a un sistema monetari valencià basat en monedes efectives encunyades des del segle xiii al xviii al País Valencià. La lliura valenciana s'encunyava a la ciutat de València i equivalia a 240 diners (diners valencians), és a dir, a vint sous (sous valencians).",
					"El sistema monetari valencià, igual que el mallorquí, derivava del sistema barceloní, que a la vegada tenia el seu origen en el carolingi i es fonamentava en el pes de l'argent, de manera que una lliura corresponia a 327 grams de plata."
				])
			)
		]
	},
	{
		id: 'X-ESY',
		excerpts: [
			ca(
				doc(
					'cawiki-lliura-barcelonina',
					'Els tres sistemes comptaven amb lliures que tenien com a divisors 20 sous o també 240 diners.'
				)
			),
			ca(
				doc('cawiki-lliura-mallorquina', [
					"La lliura mallorquina era una unitat monetària referencial de compte que mai tingué expressió monetària. Derivava del sistema barceloní que a la vegada era un sistema monetari de tradició carolíngia i es fonamentava en el pes de l'argent, de manera que una lliura corresponia a 327 g d'argent. Els seus divisors eren 20 sous o també 240 diners.",
					"Aquestes equivalències foren constants al llarg de l'edat mitjana i moderna, per la qual cosa anà divergint progressivament de la moneda circulant que, a causa de les distintes polítiques monetàries, varià la llei i el pes al llarg de la història."
				])
			),
			{
				// The next paragraph.
				follows: true,
				lang: 'ca',
				cite: doc(
					'cawiki-lliura-mallorquina',
					"Amb independència de la seva correlació amb la moneda circulant, la lliura i els seus divisors no varen perdre en cap moment la seva funció d'unitat de compte, de manera que s'utilitzà, gaire bé exclusivament, per fixar el valor de les coses entre els segles xiii al xix."
				)
			}
		]
	},
	{
		id: 'X-ROW',
		excerpts: [
			ro(
				doc(
					'rowiki-leu',
					'Chiar și după ieșirea din uz a talerilor, numele de „leu” a fost păstrat ca termen generic pentru monede.'
				)
			),
			ro(
				doc(
					'rowiki-romanat',
					'Prima încercare de a reglementa politica monetară a fost redactată în Regulamentul Organic, o lege cvasi-constituțională adoptată în 1830. Legea a introdus o nouă unitate de cont, numită leu, după talerul de leu olandez, care circulase de multă vreme în principatele dunărene. Ducatul de aur era echivalent cu 31 de lei și 20 de parale, iar moneda de argint austriacă de 20 de creițari era echivalentă cu 2 lei și 10 parale. Mai multe încercări de a introduce o moneda fizică au eșuat înainte de 1867.'
				)
			)
		]
	},
	{
		id: 'X-XAD',
		excerpts: [
			en(
				DINAR(1, [
					'In 132/750, when the Omayyad caliphate was overthrown by the ʿAbbasids, the caliphal mint for gold was removed to Iraq, the former territory of the Sasanian empire, where the ʿAbbasids established their capital.',
					'About 146/763-64 the capital and the mint were settled in Madīnat-al-Salām (i.e., Baghdad). This is known only indirectly, because early ʿAbbasid dinars, like those of the Omayyads, had no mint name on the coin'
				])
			),
			en(
				DINAR(2, [
					'A second ʿAbbasid dinar mint was established in Egypt in 170/786. Dinars were occasionally issued at other places in the western caliphate, but no dinars were issued in Persia until, apparently, the year 220/835 in Marv.',
					'These ʿAbbasid dinars of Persia were all struck after the coinage standardization carried out in the caliphate of al-Maʾmūn (198-201/813-17). They carried uniform inscriptions which were continued by all dynasties that recognized the ʿAbbasid caliphate until the 13th century'
				])
			),
			en(
				DINAR(
					3,
					'Another development of the 11th century was the abandonment of fixed weight standard for coined dinars.'
				)
			)
		]
	},
	{
		id: 'X-XAH',
		excerpts: [
			en(
				DIRHAM(
					2,
					'Commencing with the ʿAbbasid caliphate (132/750), a series of changes in the appearance and weight standard of the dirham were made, ending with the beginning of the reign of al-Moʿtaṣem (218/833), when the dirham, as well as the gold dinar, was fixed in the form it would retain until the 11th century.'
				)
			),
			en(
				DIRHAM(3, [
					'The weight standard of the dirham continued to be defined as 7/10 of this meṯqāl of 4.25 grams, and the 7:10 ratio between the weight of the silver dirham and the gold dinar became a tenet of Muslim Šarīʿa law. The value of the two coins was, however, never fixed. The dinar and dirham were two separate currencies, with their relative value set in the marketplace.',
					'Around the beginning of the 11th century, dirhams in Persia became increasingly debased in alloy and scarce, finally disappearing completely.'
				])
			)
		]
	},
	{
		id: 'X-EGM',
		excerpts: [
			en(
				BACHARACH(84, [
					'The traditional Muslim coin was the dinar with a canonical weight standard, the mithqal, of 4.25 grams.',
					"With the advent of Saladin's rule in Egypt (566/1171) this traditional weight standard for individual dinars was dropped and stamped pieces of coined gold of varying weight were issued. This policy was continued under Saladin's descendants, the Ayyubids (566-648/1171-1250), then during the first period of Mamluk rule, the Bahri, and finally into the Circassian period. While the weight of individual pieces varied from under 5 to over 15 grams, almost all the issues had a very high degree of fineness."
				])
			),
			en(
				BACHARACH(
					80,
					'When the Mamluks became rulers of Egypt in 648/1250, they continued the monetary policies of their predecessors, the Ayyubids, by minting dinars (gold), dirhams (silver) and fulus (copper).'
				)
			),
			en(
				BACHARACH(
					85,
					'As the harja could not be traded by number, it had to be traded by weight, and exchange rates were announced as if each coin weighed one mithqal.'
				)
			)
		]
	},
	{
		id: 'X-BEG',
		excerpts: [
			en(
				MUNRO(
					2,
					'The money-of-account system of Burgundian Flanders, the pond groot Flemish, and the prevailing systems used in medieval and early modern western Europe, were all based on one devised by Charlemagne’s government, ca. 790-802: in which one pound weight of fine silver was then valued at one libra or pound of money of account, consisting of 20 shillings, each of which contained 12 pence (d), so that one pound = 240d.'
				)
			),
			en(
				GUILDER(
					'The most notable version of the latter, the Flemish grote, subsequently depreciated faster than its counterparts in France, from its initial fine silver content of 4.044 g, to around 2.5 g by 1350, and to just 0.815 g before the reforms of 1434.'
				)
			),
			en(
				GUILDER(
					'And finally, the pound Flemish (pond Vlaams), equal to 240 Flemish grote or 6 gulden'
				)
			)
		]
	},
	{
		id: 'X-BEB',
		excerpts: [
			en(
				GUILDER([
					'Philip the Good devised a monetary system in 1434 relating the new Dutch currency to that of its neighbors',
					'The stuiver of 1.63 g fine silver, equal to 2 Flemish grote or 3 Brabant grote'
				])
			),
			nl(
				doc(
					'nlwiki-groot',
					'In de 14e eeuw begon men de munt ook in Vlaanderen te slaan. De munt verspreidde zich snel en werd in Noordwest-Europa een van de standaardmunten. Een munt ter waarde van twee groten duikt er op onder Filips de Stoute (1384-1404), de dubbelgroot of specifiek voor Vlaanderen de botdrager. In de 15e eeuw wordt in de Nederlanden een munthervorming doorgevoerd. De waarde van de dubbelgroot wordt vastgesteld op een twintigste deel van een Rijnlandgulden. In 1496 wordt de laatste enkelgroot geslagen. Rond deze periode komt ook een nieuwe benaming in omloop voor de dubbelgroot, de (Brabantse) stuiver.'
				)
			)
		]
	},
	{
		id: 'X-SED',
		excerpts: [
			en(
				RIKSDALER(
					'The daler was introduced in 1534. It was initially intended for international use and was divided into 4 marks and then a mark is further subdivided into 8 öre and then an öre is further subdivided into 24 pennings. In 1604, the name was changed to riksdaler ("daler of the realm", cf. Reichsthaler). In 1609, the riksdaler rose to a value of 6 mark when the other Swedish coins were debased but the riksdaler remained constant.'
				)
			),
			en(
				RIKSDALER(
					'From 1624, daler was issued in copper as well as silver. Because of the low value of copper, large plate money (plåtmynt) was issued.'
				)
			),
			en(
				RIKSDALER(
					'In 1681, the silver daler was debased, so that one riksdaler became equal to two silver dalers. A further debasement in 1712 resulted in one riksdaler equalling three silver daler.'
				)
			)
		]
	},
	{
		id: 'X-DEA',
		excerpts: [
			en(
				doc('enwiki-albus-coin', [
					'From the Late Middle Ages the albus was a common currency in parts of the Holy Roman Empire, especially in the Rhineland. The name albus is Latin and means "white". Because of its higher silver content, this lighter coin differed in colour from the other inferior coins.',
					'The albus was introduced around the middle of the 14th century by the Archbishop of Trier, Kuno II of Falkenstein and is first documented in the coinage treaty between Cologne and Trier in 1372. Over time, the albus became the currency of the coin union of the Electors of Trier, Mainz and Cologne, and was adopted by numerous adjacent territories.'
				])
			),
			en(
				doc(
					'enwiki-albus-coin',
					"In the Thirty Years' War (1618-1648), the coin lost its importance, but was still minted regionally as a low denomination coin in the 18th century (e.g. in Hesse)."
				)
			)
		]
	},
	{
		id: 'X-AFS',
		excerpts: [
			en(
				doc('enwiki-hindu-shahis', [
					'The Hindu Shahis issued silver jital coinage which underwent wide circulation from nearby Sindh',
					'These coins exhibit progressive debasement with time, with a regular decrease of silver content, allowing for the sequencing of the coinage.',
					'The characteristic motif of a horseman on the reverse with a bull on the obverse goes back to the Indo-Scythian ruler Azes I.'
				])
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'The Samantadeva series prototype was followed by all future Hindu Shahi rulers and even the Muslim Ghaznavids, who succeeded Hindu Shahis'
				)
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'Non-debased Spalapati series (Kabul mint) — weighs between 3.1 and 3.5 g with a uniform content of 70% silver.'
				)
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'The gold coins of Bhīmadeva who reigned c. 921–964 CE contain the legend brāhmaṇa śāhi (Brahman Shahi) on obverse, along with Brahmanical motifs.'
				)
			),
			en(
				doc('enwiki-hindu-shahis', 'The reign of Bhimadeva saw conflict with the Samanid dynasty,')
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-hindu-shahis',
					'while his successor Jayapala struggled against the newly formed Ghaznavid dynasty. He was defeated and lost territories west of Indus in 1001 CE.'
				)
			}
		]
	},
	{
		id: 'X-INC',
		excerpts: [
			en(
				doc('enwiki-indo-sasanian-coinage', [
					'Indo-Sasanian coinage was major type of coinage of the post-Gupta Empire period, in the areas of Gujarat and Rajasthan in western India and in the Gangetic region, from the 6th century to the 12th century CE.',
					'This coinage was current among the various polities of Western India succeeding the collapse of the Gupta Empire, such as the Rashtrakuta, Chaulukya and Palas from circa 530 CE to 1202 CE. In the case of the Chaulukyas, these are also often called "Gadhaiya Paise".'
				])
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Typically, the bust of the king on the obverse is highly simplified and geometric, and the design of the fire altar, with or without the two attendants, appears as a geometrical motif on the reverse of this type of coinage.'
				)
			)
		]
	},
	{
		id: 'X-IND',
		excerpts: [
			en(
				doc('enwiki-tomara-dynasty', [
					'The writings of the medieval Muslim historians suggest that a king named Mahipala was ruling Delhi in the 11th century.',
					'Some coins featuring crude depictions of a horseman and a bull, and bearing the name "Mahipala", have been attributed to this king. These coins are similar to those of Mawdud of Ghazni (r. 1041-50 CE), confirming that Mahipala must have ruled in the 11th century. The horseman-and-bull were a characteristic of the Kabul Shahi coinage; Mawdud probably adopted this style after capturing the Shahi territories.'
				])
			),
			en(
				doc('enwiki-tomara-dynasty', [
					'Three Tomara kings seem to have shared the name "Anangapala" (IAST: Anaṅgapāla).',
					'His coins also feature the horseman-and-bull figure, and bear the title "Shri Samanta-deva". These coins are very similar to those of the Shakambhari Chahamana kings Someshvara and Prithviraja III, indicating that Anangapala was a contemporary of these 12th century kings.'
				])
			)
		]
	},
	{
		id: 'X-INV',
		excerpts: [
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Around the beginning of the 9th century, coin designs derived from the Sasanians were adopted in the Gangetic region: the Vigrahapala drammas of a certain ruler named Vigrahapala, and later the Adivaraha drammas of the Gurjara-Pratihara ruler Bhoja I (c. 836–886 CE).'
				)
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Adivaraha drammas: Gurjara-Pratihara coinage of Mihira Bhoja, King of Kanauj, 850–900 CE. Obv: Boar, incarnation of Vishnu, and solar symbol. Rev: "Traces of Sasanian type". Legend: Srímad Ādi Varāha "The fortunate primaeval boar".'
				)
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Indo-Sasanian coinage was major type of coinage of the post-Gupta Empire period, in the areas of Gujarat and Rajasthan in western India and in the Gangetic region, from the 6th century to the 12th century CE.'
				)
			),
			en(
				doc(
					'enwiki-gurjara-pratihara',
					'The power of the Pratihara dynasty was weakened by dynastic strife, and further diminished as a result of a great raid led by the Rashtrakuta ruler Indra III who, in about 916, sacked Kannauj. Under a succession of rather obscure rulers, the dynasty never regained its former influence. Their feudatories became increasingly powerful, throwing off their allegiance until, by the end of the tenth century, the dynasty controlled little more than the Gangetic Doab.'
				)
			)
		]
	},
	{
		id: 'X-CNB',
		excerpts: [
			en(
				PENG_EARLY(
					20,
					'Ancient Yunnan may have formed a single monetary region with the Bay of Bengal coast of India and Burma, and so its use of cowry may have derived from South Asian rather than from ancient Chinese practice.'
				)
			),
			en(
				PENG(
					556,
					'At the beginning of Ming, 1 string was worth 0.01 ounce of silver. Evidently the price of haiba had fallen considerably from the early Yuan level. At the beginning of Yuan a string of cowry was worth 0.12 ounce of silver. Over the course of a century it had fallen to one-twelfth of its former level. During the middle years of Ming, a string was only worth 0.006 ounce of silver. By the end of Ming it had fallen to 0.0025.'
				)
			),
			en(
				PENG(
					556,
					'The distinctive position in Chinese monetary history of Yunnan’s coinage does not merely rest in its use of haiba sea-cowry, but also in the circumstances of cowry’s abolition. This probably happened after Sun Kewang entered Yunnan.'
				)
			)
		]
	},
	{
		id: 'X-NGC',
		excerpts: [
			en(
				CHALMERS(
					213,
					'It was further stated in 1870 that at that date cowries were very little used, except in the eastern districts, and no further imports of cowries were being made.'
				)
			),
			en(CHALMERS(213, 'In 1859 Governor Bird stated that 16,000 cowries were worth a sovereign.')),
			en(
				CHALMERS(
					217,
					'Cowries are in general use as currency at 6d. per "head" of 2,000 cowries. Within the colony they are used in procuring articles of less value than the silver unit (3d.); in the interior they still form the recognised currency, though silver is preferred.'
				)
			)
		]
	},
	{
		id: 'X-EGA',
		excerpts: [
			en(
				BACHARACH(
					88,
					'Unfortunately, the Muslim sources do not give any specific background information as to why Barsbay on 15 Safar 829/27 December 1425 called a meeting of the leading amīrs, judges and traders and announced that the ducat was not to be used and that it was to be replaced by the ashrafi.'
				)
			),
			en(
				BACHARACH(88, [
					'Eleven days later the ducat was again outlawed, but this time the weight of the ashrafi was given as equal to the ducat.',
					"Therefore, in a completely free market, the ashrafi should have been worth 97 per cent of the ducat's (3.51 grams) value."
				])
			),
			en(
				BACHARACH(
					89,
					'During the long reign of Qayitbay (872-901/1468-96) the weights of the ashrafi were all below 3.40 g, and the percentage of gold dropped to below 95 per cent; it was debased.'
				)
			),
			en(
				FRAGNER(
					797,
					'The original coin weighed about 3.45 gm and corresponded in standard and fineness to the Venetian ducat (zecchino) or Florentine fiorino. The Italian coins had gained favor because of their constant weight and fineness, and so equivalent issues came to be struck in the Islamic world. The Egyptian ašrafī was clearly distinguishable from the usual gold coin, the dinar, and was disseminated to the Islamic east along with the ducat'
				)
			)
		]
	},
	{
		id: 'X-MXC',
		excerpts: [
			en(
				SEEGER(
					170,
					'More than anything else, cacao was the commodity most generally used as a medium of exchange and a standard of value in New Spain.'
				)
			),
			en(
				SEEGER(
					172,
					'Cacao beans were sold by count, a process both difficult and liable to fraud. The beans were counted according to the Aztec base of twenty. Four hundred cacaos (20 times 20) made up a zontle, and 20 zontles or 8000 beans, was a xiquipilli.'
				)
			),
			en(
				SEEGER(172, [
					'Viceroy Velasco, on June 17, 1555, ordered that one hundred forty cacao beans were to be valued at one Spanish real',
					'Cacao continued to use as money to the end of the colonial period',
					'even, according to Riva Palacio, until the first years of the nineteenth century.'
				])
			)
		]
	},
	{
		id: 'X-XSN',
		excerpts: [
			en(
				DIRHAM(
					1,
					'Under the Sasanian emperors, numerous mints throughout Persia issued large quantities of silver drahms (Plate XXIX.a), while scarcely any silver coins were issued elsewhere in the world. These coins have the image and name of the Sasanian emperor on the obverse and on the reverse a Zoroastrian fire altar with two attendants and inscriptions in Pahlavi giving the date and mint. Since the Arabs knew and used Sasanian coins, it was natural that they allowed minting of silver coins like those of the Sasanians to continue when they conquered Persia in the mid-7th century.'
				)
			),
			en(DIRHAM(2, 'The weight standard of the new dirhams was 7/10 of the old Sasanian standard.'))
		]
	},
	{
		id: 'X-XLY',
		excerpts: [
			en(
				ACHAEMENID([
					'Cyrus the Great introduced coins to the Persian Empire after 546 BCE, following his conquest of Lydia and the defeat of its king Croesus, whose father Alyattes had put in place the first coinage in history. With his conquest of Lydia, Cyrus acquired a region in which coinage was invented, developed through advanced metallurgy, and had already been in circulation for about 50 years, making the Lydian Kingdom one of the leading trade powers of the time.',
					'It seems that Cyrus initially adopted the Lydian coinage as such, and continued to strike Lydia\'s lion-and-bull Croeseid coinage. The stater coins had a weight of 10.7 grams, a standard initially created by Croesus, which was then adopted by the Persians and became commonly known as the "Persic standard".',
					'Under Darius I, the minting of Croeseids in Sardis was progressively replaced by the minting of Darics and Sigloi.'
				])
			)
		]
	},
	{
		id: 'X-XPD',
		excerpts: [
			en(
				ACHAEMENID(
					"Darius introduced the reformed currency system from about 510–500, consisting of gold Darics and silver Sigloi. The rate of exchange was 1 Daric = 20 Siglos. A Daric was between 8.10 and 8.50 grams in weight, based on the Babylonian shekel of 8.33 grams, slightly heavier than the Croesus standard of 8.06 grams. The purity of gold was between 98 and 99%. 1 Daric = 25 Attic Drachmae. It represented initially about 1 month of a soldier's wage. This new coin became popular throughout all of the ancient world for more than 150 years."
				)
			),
			en(
				ACHAEMENID(
					'The first important competition against the prestigious Daric, as a means of storing wealth and making large payments on an international scale, came later from Philip II of Macedon (ruled 359–336), when he issued his own gold coinage, pointedly called Dareikos Philippeios by the Greeks.'
				)
			)
		]
	},
	{
		id: 'X-XPS',
		excerpts: [
			en(
				ACHAEMENID(
					'The Siglos was 5.40-5.60 grams each, based on the 0.5 Lydian Siglos of 10.73-10.92 grams for the full unit. Purity was at first issue 97-98% but by the middle 4th century was 94-95%. 1 Siglos = 7.5 Attic Obols.'
				)
			),
			en(
				ACHAEMENID(
					'Although the gold Daric became an international currency which was found throughout the Ancient world, the circulation of the silver Sigloi remained very much limited to Asia Minor: important hoards of Sigloi are only found in these areas, and finds of Sigloi beyond are always very limited and marginal compared to Greek coins, even in Achaemenid territories.'
				)
			)
		]
	},
	{
		id: 'X-RUG',
		excerpts: [
			en(
				wiki('Russian ruble', [
					'According to one version, the word "ruble" is derived from the Russian verb рубить (rubit), "to cut, to chop, to hack", as a ruble was considered a cutout piece of a silver grivna.',
					'Others say the ruble was never part of a grivna but a synonym for it. This is attested in a 13th-century birch bark manuscript from Novgorod, where both ruble and grivna referred to 204 grams (6.6 troy ounces) of silver.'
				])
			),
			en(
				wiki(
					'Russian ruble',
					'The coinage system in medieval Russia was connected to a system of weights. The grivna was used in Russia as the basic monetary unit, but during the 14th and 15th centuries, it was replaced by the ruble as the primary accounting unit. The first chronicle mention of the ruble as an accounting unit is found under the year 1316.'
				)
			)
		]
	},
	{
		id: 'X-EGB',
		excerpts: [
			en(
				DEBEN(
					'From the Middle Kingdom date deben weight units used for particular metals, referred to as copper deben and gold deben, the former being about twice as heavy (27 g (0.95 oz; 0.87 ozt)) as the latter.'
				)
			),
			en(
				DEBEN(
					"From the New Kingdom one deben was equal to about 90 g (3.2 oz; 2.9 ozt) to 95 grams (3.4 oz; 3.1 ozt). It was divided into ten kidet (alt. kit, kite or qedet) of c. 9.0 grams (0.32 oz; 0.29 ozt) to 9.5 grams (0.34 oz; 0.31 ozt), or into what is referred to by Egyptologists as 'pieces', one twelfth of a deben weighing 7.6 g (0.27 oz; 0.24 ozt). It was frequently used to denote value of goods, by comparing their worth to a weight of metal, generally silver or copper. The value of the metal artefacts was expressed by deben, and the weight equalled the value."
				)
			),
			en(
				wiki(
					'Ancient Egypt',
					'Although the ancient Egyptians did not use coinage until the Late period, they did use a type of money-barter system, with standard sacks of grain and the deben, a weight of roughly 91 g (3 oz) of copper or silver, forming a common denominator.'
				)
			),
			en(
				wiki(
					'Ancient Egypt',
					'Prices were fixed across the country and recorded in lists to facilitate trading; for example a shirt cost five copper deben, while a cow cost 140 deben.'
				)
			),
			en(
				DEBEN(
					'In the 19th Dynasty, a slave girl priced four deben and one kite of silver was paid for with various goods: 6 bronze vessels, 10 deben of copper, 15 linen garments, a shroud, a blanket, and a pot of honey.'
				)
			)
		]
	},
	{
		id: 'X-EGG',
		excerpts: [
			en(
				DEBEN(
					'Stone weights from the Old Kingdom have been found, weighing about 13.6 g (0.48 oz; 0.44 ozt), giving presumed value of the gold deben, e.g. the weighing stone of king Userkaf. The same unit was used for the jasper weighing stone of the First Intermediate Period king Nebkaure Khety. From the Middle Kingdom date deben weight units used for particular metals, referred to as copper deben and gold deben, the former being about twice as heavy (27 g (0.95 oz; 0.87 ozt)) as the latter.'
				)
			),
			en(
				DEBEN(
					'On the well-known Juridical stela from the reign of the Sixteenth Dynasty king Nebiryraw I, debt of 60 gold deben (consisting in fact of gold, copper, grain, and clothes as listed on the stela) was worth the governorship of el-Kab.'
				)
			)
		]
	},
	{
		id: 'X-EGD',
		excerpts: [
			en(
				doc(
					'enwiki-ptolemaic-coinage',
					'During Ptolemaic rule, Egypt transformed from a widely currency-free society to a largely monetized one by the course of the third century BC. King Ptolemy II Philadelphus had a marked influence in the process. Greek rule monetized Egyptian taxation, and this was one of the key reasons for the success of the Ptolemaic state.'
				)
			),
			en(
				doc('enwiki-ptolemaic-coinage', [
					'As it became increasingly difficult to obtain silver for the Ptolemaic kingdom, bronze coinage largely replaced silver in Egypt.',
					"Early Ptolemaic silver coinage was struck from pure silver, but by the time of Cleopatra VII it had suffered a very large degree of debasement. Despite the economic difficulties in the Ptolemaic realm, economically notable debasement began in 136 BC. After Cleopatra VII's economic reform in 51 BC a type of stater that was only one third silver was issued."
				])
			)
		]
	},
	{
		id: 'X-TNC',
		excerpts: [
			en(
				doc(
					'enwiki-carthaginian-currency',
					'The first Carthaginian coinage seems to have been minted in 410 or 409 BC, to pay for the massive Carthaginian military intervention in Sicily that led to the Second Sicilian War (410-404 BC) and it continued through until the end of the Third Sicilian War (398-393 BC). This coinage consisted solely of Attic weight silver tetradrachms (17.26 g), known as Series I (c. 410-390 BC), containing five separate chronological sub-groups (A-F).'
				)
			),
			en(
				doc(
					'enwiki-carthaginian-currency',
					'During the Second Punic War, the Carthaginians minted coinage in electrum, silver, bronze and billon in several different theatres. In North Africa, coinage was minted throughout the war. Coinage was minted in Spain until it was lost to the Romans in 205 BC.'
				)
			)
		]
	},
	{
		id: 'X-XSE',
		excerpts: [
			en(
				doc(
					'enwiki-seleucid-coinage',
					'Seleucid regulations on coinage different from Achaemenid Persia on several aspects. Achaemenid rulers did not try to unify standards for the coinage, and they allowed local satraps to strike coins in their own name. While the Seleucids preserved the system of satraps, they banned local rulers from striking coins in their own name. Some cities had their own mints for bronze coinage, while gold coins and large silver denominations were made only at the royal mints.'
				)
			),
			en(
				doc(
					'enwiki-seleucid-coinage',
					'After Antiochus III was defeated in a war against Rome and a large war indemnity had to be paid, silver coinage became scarcer and lighter. There were few new silver coins struck for two decades after the defeat. Bronze mostly replaced silver in mints between 173 BC and 171 BC.'
				)
			)
		]
	},
	{
		id: 'X-ING',
		excerpts: [
			en(
				doc('enwiki-coinage-of-india', [
					'The Gupta Empire produced large numbers of gold coins depicting the Gupta kings performing various rituals, as well as silver coins clearly influenced by those of the earlier Western Satraps by Chandragupta II.',
					'The gold coinage of Guptas, with its many types and infinite varieties and its inscriptions in Sanskrit, are examples of pure Indian art.',
					"Their era starts from around 320 with Chandragupta I's accession to the throne."
				])
			),
			en(
				doc(
					'enwiki-coinage-of-india',
					'The gradual deterioration in design and execution of the gold coins and the disappearance of silver money, bear ample evidence to their curtailed territory.'
				)
			)
		]
	},
	{
		id: 'X-MLC',
		excerpts: [
			en(
				doc('enwiki-shell-money', [
					'In West Africa the cowrie shell was widely used, including regions far from the coast. By the early 16th century European traders were importing thousands of kilograms of cowries to trade for cloth, food, wax, hides, and other goods as well as slaves.',
					'Around 1850 the German explorer Heinrich Barth found it fairly widespread in Kano, Kuka, Gando, and even Timbuktu.'
				])
			)
		]
	},
	{
		id: 'X-HUD',
		excerpts: [
			en(
				doc(
					'enwiki-hungarian-forint',
					"In Hungary, the florentinus (later forint), also a gold-based currency, was used from 1325 under Charles Robert, with several other countries following Hungary's example."
				)
			),
			en(
				PAMUK(
					65,
					'The Hungarian gold pieces were minted with gold from the mines in Hungary which had been the principal source of gold for most of Europe since the thirteenth century. They were produced primarily for use outside the country and as straightforward imitations of the Florentine florin. In time, their appearance changed but their weight and fineness remained the same as those of the Italian coins.'
				)
			),
			en(
				PAMUK(
					147,
					'The Venetian ducat together with the Hungarian gold piece in the Balkans remained the most important gold coins.'
				)
			)
		]
	},
	{
		id: 'X-IEB',
		excerpts: [
			en(
				doc(
					'enwiki-early-irish-law',
					'The laws discuss slaves, both male and female, and the term for a female slave, Cumhall, became a broader currency term.'
				)
			),
			en(
				doc(
					'enwiki-early-irish-law',
					'Much depended on status, and each rank was assigned an honour that was quantified in an honour-price to be paid to them if their honour was violated by certain crimes.'
				)
			),
			en(
				doc('enwiki-early-irish-law', [
					'There are two main ranks of commoners, the ócaire (lit. "young lord") and bóaire ("cow lord"), though Binchy thinks the ócaire is a recent offshoot of the latter, who had less property but was still a freeman. In addition are the bóaire febsa (a bóaire of quality who had an honour-price of 5 séts).',
					'According to Críth Gablach, each grade of lord increase by 5 séts for each rank, and also increased the number of clients.',
					'The basic king had an honour price of seven cumals, and higher kings had yet a higher status.'
				])
			)
		]
	},
	{
		id: 'X-INW',
		excerpts: [
			en(
				doc('hobson-jobson-1903', [
					'When the Mahommedans conquered Bengal, early in the 13th century, they found the ordinary currency composed exclusively of cowries, and in some remote districts',
					'this continued to the beginning of the last century.'
				])
			),
			en(
				doc('hobson-jobson-1903', [
					'The cowry table given by Mr. Lindsay at Silhet, circa 1778, exactly agrees with that given by Milburn as in Calcutta use in the beginning of last century, and up to 1854 or thereabouts it continued to be the same',
					'This gives about 5120 cowries to the Rupee.'
				])
			)
		]
	},
	{
		id: 'X-ESN',
		excerpts: [
			es(
				doc(
					'eswiki-sanchete',
					'Sanchete fue una moneda de vellón, del tipo “dinero”, acuñada en el Reino de Navarra a partir de Sancho VI el Sabio y Sancho VII el Fuerte, de quienes toma el nombre.'
				)
			),
			es(
				doc(
					'eswiki-sanchete',
					'«El sistema monetario se hallaba basado en el sueldo y la libra, común a toda la Europa del siglo XI, como recuerdo del sistema carolingio. La base del sueldo era el dinero, moneda efectiva, de vellón, con un divisor, su mitad, llamado óbolo o miaja; la suma de doce dineros integraban el sueldo, unidad de cuenta, llamado sueldo jaqués; la suma de 20 sueldos jaqueses era la libra, unidad también de cuenta, la mayor.»'
				)
			),
			es(
				doc('eswiki-sanchete', [
					'Con la entrada de la Casa de Evreux en el trono navarro, especialmente durante el reinado de Carlos II de Navarra, se produce nueva acuñación de moneda dando paso al carlín (1351).',
					'Sin embargo, poco a poco, «el viejo dinero sanchete se sustituye por el tornés negro y 13 de aquéllos equivalían a un tornés de plata.» Para 1355 «la moneda menuda está representada por el dinero carlín con cruz en un lado y el típico motivo tornés en el otro.»'
				])
			)
		]
	},
	{
		id: 'MVP',
		excerpts: [
			en(
				wiki(
					'Maldivian rufiyaa',
					'Following the end of coin production specifically for the Maldives, the Sultanate came to use the Ceylonese rupee. This was supplemented in 1947 by issues of banknotes denominated in rufiyaa, equal in value to the rupee. In 1960, coins denominated in laari, now worth one hundredth of the rufiyaa, were introduced.'
				)
			),
			en(
				wiki(
					'Maldivian rufiyaa',
					'In 1945, the Majlis of the Maldives (Parliament) passed bill number 2/66 on the "Maldivian Bank Note". Under this law, banknotes for Rf. 1⁄2, Rf. 1, Rf. 2, Rf. 5 and Rf. 10 were printed and put into circulation on 5 September 1948. In 1951, Rf. 50 and Rf. 100 banknotes were introduced.'
				)
			)
		]
	},
	{
		id: 'X-INT',
		excerpts: [
			en(
				wiki(
					'History of the taka',
					'Sultan Shams al-Din Iltutmish (r. 1210–1235) established the currency of the Delhi Sultanate drawing on Muslim settler and native Indian elements. The basic units were the silver tanka having the weight of one tola of 96 rattis (11.2 grams). The tanka was made up of 48 billon jitals containing 2 rattis of silver, mixed with copper, weighing about 3.5 grams in total.'
				)
			),
			en(
				wiki(
					'History of the taka',
					"Under the monetary reforms of Muhammad bin Tughluq, the tanka was modeled as representative money, a concept pioneered as paper money by the Mongols in China and Persia. Tughluq's tanka was minted in copper and brass. Its value was exchanged with gold and silver reserves in the imperial treasury. The currency was introduced due to the shortage of metals. Over time, the tanka was minted in silver."
				)
			)
		]
	},
	{
		id: 'X-XBS',
		excerpts: [
			en(
				wiki(
					'Shekel',
					'The earliest shekels were a unit of weight, used as other units such as grams and troy ounces for trading before the advent of coins. The shekel was common among western Semitic speakers.'
				)
			),
			en(
				wiki(
					'Shekel',
					'As with many ancient units, the shekel had a variety of values depending on the era, government and region; weights between 7 and 17 grams and values of 11, 14, and 17 grams are common.'
				)
			),
			en(
				wiki(
					'Shekel',
					'Use of the word was first attested in c. 2150 BC under the reign of Naram-Sin of Akkad, and later in c. 1700 BC in the Code of Hammurabi.'
				)
			)
		]
	},
	{
		id: 'X-XDH',
		excerpts: [
			en(
				wiki(
					'Gold dinar',
					'By the year 695 CE (AH 75) Abd al-Malik had decided on changes to the coinage. A scattering of patterned pieces in silver exist from this date, based on Sassanian prototypes but with distinctive Arabic reverses. This experiment, which maintained the Sassanian weight standard of 3.5–4.0 grams was not proceeded with, and in AH 79 (698 CE) a completely new type of silver coin was struck at 14 mints to a new nominal weight of 2.97 grams. Unlike the contemporary gold coinage, this figure does not seem to have been achieved in practice.'
				)
			)
		]
	},
	{
		id: 'X-XUD',
		excerpts: [
			en(
				wiki(
					'Gold dinar',
					'Towards the end of the 7th century CE, Arabic copies of solidi – dinars issued by the caliph Abd al-Malik (685–705 CE), who had access to supplies of gold from the upper Nile – began to circulate in areas outside of the Byzantine empire.'
				)
			),
			en(
				wiki(
					'Gold dinar',
					'This type was used without appreciable change for the whole of the Umayyad period, the coins being struck to a new and carefully controlled standard of 4.25 grams. This weight was reputed to be based on the average of the Byzantine solidi circulating at the time, was called a Mithqal'
				)
			),
			en(
				wiki(
					'Gold dinar',
					'In the year 692 CE, the shahada or profession of faith was added onto the obverse and in 694 CE it was added to the reverse. In the year 696–697 CE, images were almost completely removed from coins and were replaced by coins exclusively decorated with inscriptions.'
				)
			)
		]
	},
	{
		id: 'GRD',
		excerpts: [
			en(
				wiki(
					'Modern drachma',
					'On 9 April 1953, in an effort to halt inflation, Greece joined the Bretton Woods system. On 1 May 1954, the drachma was revalued at a rate of 1,000 old drachmas to 1 new drachma, and small change notes were abolished for the last time. The third drachma assumed a fixed exchange rate of 30 drachmas per dollar until 20 October 1973: over the next 25 years, the official exchange rate gradually declined, reaching 400 drachmas per dollar. On 1 January 2002, the Greek drachma was officially replaced as the circulating currency by the euro, and it has not been legal tender since 1 March 2002.'
				)
			)
		]
	},
	{
		id: 'X-ALF',
		excerpts: [
			en(
				wiki(
					'Albanian lek',
					"From 1926 to 1939, the Albanian leke adhered to the gold standard de jure, with leke banknotes being convertible to gold. The leke's conversion to gold was guaranteed and the issue of gold francs was limited to three million units. Due to the gold standard, until 1939, the leke did not undergo significant inflation, and the amount of currency in circulation remained relatively constant. Following the Italian invasion of Albania, the entire gold reserves of Albania, totaling 300,000 gold francs, were confiscated and sent to the Reichsbank in Berlin."
				)
			),
			en(
				wiki(
					'Albanian lek',
					'Before then, Albania was a country without a currency, using a gold standard to fix commercial values.'
				)
			)
		]
	},
	{
		id: 'X-DKC',
		excerpts: [
			en(
				wiki(
					'Danish rigsdaler',
					'The Danish rigsdaler used in the 18th century was a common system shared with the silver reichsthalers of Norway, Hamburg and Schleswig-Holstein.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'In 1713, the government introduced notes for 1, 2 and 3 mark, 1, 5, 10, 25, 50 and 100 rigsdaler. The Copenhagen Assignation, Exchange and Loans Bank issued notes between 1737 and 1804 for 10, 20, 30, 40, 50 and 100 rigsdaler courant.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'Following the Danish state bankruptcy of 1813, Denmark dropped out of the currency system above, in favor of a new rigsbankdaler reduced to 1⁄2 a Rigsdaler specie. The new rigsbankdaler was exchanged for 6 rigsdaler courant in banknotes which were severely devalued during the Napoleonic Wars.'
				)
			)
		]
	},
	{
		id: 'X-GBP-AU',
		excerpts: [
			en(
				wiki(
					'Australian pound',
					'The Deakin government\'s Coinage Act 1909 distinguished between "British coin" and "Australian coin", giving both status as legal tender of equal value.'
				)
			),
			en(
				wiki(
					'Australian pound',
					'The first coins were issued in 1910, produced by the Royal Mint in London.'
				)
			),
			en(
				wiki(
					'Australian pound',
					'In the same year the Bank Notes Tax Act 1910 was passed imposing a prohibitive tax of 10% per annum on "all bank notes issued or re-issued by any bank in the Commonwealth after the commencement of this act, and not redeemed", which effectively ended the use of private currency in Australia.'
				)
			)
		]
	},
	{
		id: 'X-IRT',
		excerpts: [
			en(
				wiki(
					'Iranian toman',
					'Iranian gold coins were denominated in toman, with copper and silver coins denominated in dinar, rial or qiran.'
				)
			),
			en(
				FRAGNER(
					798,
					'In 1768 the mohr ašrafī of 11.016 gm was valued at 10,000 silver dinars and thus was made equivalent to a tūmān.'
				)
			)
		]
	},
	{
		id: 'X-LSP',
		excerpts: [
			en(
				wiki(
					'Syrian pound',
					'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs. As the political status of Lebanon evolved, the Banque de Syrie, which was to act as the official bank for Lebanon and Syria, was renamed the Banque de Syrie et du Grand-Liban (BSL). BSL issued the Syro-Lebanese pound for 15 years, starting in 1924. Two years before the expiration of the 15-year period, BSL split the Lebanese-Syrian currency into two separate currencies that could still be used interchangeably in either state.'
				)
			),
			en(
				wiki(
					'Syrian pound',
					'In 1941, the peg to the French franc was replaced by a peg to sterling of LS 8.83125 = £1, as a consequence of the occupation of Syria by British and Free French forces.'
				)
			),
			en(wiki('Syrian pound', 'The Lebanese and Syrian currencies split in 1948.'))
		]
	},
	{
		id: 'X-RUM',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					'In the second half of the 14th century, Dmitry Donskoy issued the ruble and a smaller coin known as the denga (pl. dengi). The relative value of the ruble differed between regions in the country. In the Sudebnik of 1497, the ruble was equal to 200 dengi and the altyn was equal to 6 dengi.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'Since the monetary reform of 1534, one Russian accounting ruble became equivalent to 100 silver Novgorod denga coins or smaller 200 Moscow denga coins or even smaller 400 polushka coins.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'Silver ruble coins entered circulation in 1654 but it was not until during the reign of Peter the Great did Russia completely shift to domestically minted silver ruble coins. In 1704, he reformed the old monetary system and ordered mintage of a 28 g (0.90 ozt) silver ruble coin equivalent to 100 new copper kopeck coins.'
				)
			)
		]
	},
	{
		id: 'X-THS',
		excerpts: [
			en(
				wiki(
					'Thai baht',
					'Its currency value was originally expressed as that of silver of corresponding weight (now defined as 15 grams), and was in use probably as early as the Sukhothai period in the form of bullet coins known in Thai as photduang.'
				)
			),
			en(
				wiki(
					'Thai baht',
					'Until 27 November 1902, the baht was fixed on a purely silver basis, with 15 grams of silver to the baht. This caused the value of the currency to vary relative to currencies on a gold standard. From 1856 to 1864, the values of certain foreign silver coins were fixed by law, with 5 baht = 3 Spanish dollar = 7 Indian rupees. Before 1880 the exchange rate was fixed at 8 baht per £, falling to 10 to the £ during the 1880s.'
				)
			),
			en(
				wiki(
					'Thai baht',
					'The baht was originally known to foreigners by the term tical, which was used in English language text on banknotes until the series 2 1925.'
				)
			)
		]
	},
	{
		id: 'X-XAR',
		excerpts: [
			en(
				wiki(
					'Ancient drachma',
					'The 5th century BC Athenian tetradrachm ("four drachmae") coin featured the helmeted profile bust of Athena on the obverse (front) and an owl on the reverse (back).'
				)
			),
			en(
				wiki(
					'Ancient drachma',
					'The tetradrachm ("four drachmae") coin was perhaps the most widely used coin in the Greek world prior to the time of Alexander the Great (along with the Corinthian stater). Athenian coinage was especially attractive due to the purity of the silver used to create each coin.'
				)
			),
			en(
				wiki(
					'Ancient drachma',
					"The valuable silver used in Athenian coins was gathered from Athens's Laurium Mines in Attica, which were subject to large-scale use and exploitation beginning in the 6th century BCE."
				)
			)
		]
	},
	{
		id: 'X-XBH',
		excerpts: [
			en(
				wiki(
					'Hyperpyron',
					'Consequently, in 1092, Emperor Alexios I Komnenos (r. 1081–1118) undertook a drastic overhaul of the Byzantine coinage system and introduced a new gold coin, the hyperpyron (meaning "super-refined"). This was of the same standard weight (4.45 grams) as the solidus, but only 20.5 carat purity (0.854 fineness) instead of the standard 24 carat, resulting in a reduced gold content of only 4.1 grams instead of 4.8 grams.'
				)
			),
			en(
				wiki(
					'Hyperpyron',
					'The hyperpyron remained the standard gold coin until gold coins ceased to be minted by the Byzantines in the mid-14th century. It too, however, was subject to gradual debasement: under the Empire of Nicaea (1204–1261), its gold content fell gradually to 18 carats, under Michael VIII Palaiologos (r. 1259–1282) to 15 and under his son and successor Andronikos II Palaiologos (r. 1282–1328) to 12 carats. At the same time, the quality of the coins declined as well, and in the 14th century, their weight was far from uniform. The last hyperpyra, and thus the last Byzantine gold coins, were struck by Emperor John VI Kantakouzenos (r. 1347–1352). The name remained in use thereafter solely as a money of account, divided into 24 keratia.'
				)
			)
		]
	},
	{
		id: 'X-XRD',
		excerpts: [
			en(
				wiki(
					'Denarius',
					"Rome overhauled its coinage shortly before 211 BC, and introduced the denarius alongside a short-lived denomination called the victoriatus. The denarius contained an average of 4.5 grams of silver, or 1⁄72 of a Roman pound, and was at first tariffed at ten asses, hence its name, which means 'tenner'. It formed the backbone of Roman currency throughout the Roman Republic and the early Empire."
				)
			),
			en(
				wiki(
					'Denarius',
					'The denarius began to undergo slow debasement toward the end of the republican period. From about 200 BC its weight was 3.9 grams (a theoretical weight of 1⁄84 of a Roman pound). It remained at nearly this weight until the time of Nero (AD 54–68), when it was reduced to 1⁄96 of a pound, or 3.4 grams.'
				)
			),
			en(
				wiki(
					'Denarius',
					'The denarius continued to be the main coin of the Roman Empire until it was replaced by the antoninianus under Gordian III (AD 238–244). The coin was last issued, in bronze, under Aurelian between 270 and 275 AD, and in the first years of the reign of Diocletian.'
				)
			)
		]
	},
	{
		id: 'X-YUO',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Yugoslavia re-denominated the dinar for the fourth time on 1 October 1993, at a ratio of 1 million to 1. This did not mitigate the hyperinflation, and the 1993 dinar (ISO 4217 code: YUO) lasted for only three months.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Coinage became redundant. The 1993 dinar had the largest denomination out of all incarnations of Yugoslav currency: the banknote featuring Jovan Jovanović Zmaj had a face value of 500 billion (5×1011) dinara (pictured). Wages became worthless; if paid in cash, workers had to rush out and spend their wages before they lost their value overnight. Many businesses started to pay wages in goods instead, and a simple barter system developed.'
				)
			)
		]
	},
	{
		id: 'X-EGF',
		excerpts: [
			en(
				doc(
					'enwiki-fatimid-coinage',
					'When Abdallah al-Mahdi assumed the throne in 910, he put his name and claimed titles on the coins: al-Imam al-Mahdi bi\'llah Abdallah Amir al-Mu\'minin, "The Imam rightly guided by God Abdallah, Commander of the Faithful".'
				)
			),
			en(
				doc(
					'enwiki-fatimid-coinage',
					'Despite the severe crises of the late 11th and 12th centuries, the fineness of Fatimid gold coinage is generally reported to have remained exceptionally high throughout most of their history.'
				)
			),
			en(
				doc(
					'enwiki-fatimid-coinage',
					'The very quality of Fatimid dinars made it a ready target for imitation by the Crusader states installed in the Levant during the turn of the 12th century. These "Saracen bezants" were mostly imitations of the coins of al-Mustansir and al-Amir.'
				)
			)
		]
	},
	{
		id: 'X-ETA',
		excerpts: [
			en(
				doc(
					'enwiki-aksumite-currency',
					'Aksumite currency were first minted in the later stages of the growth of the empire, when its Golden Age had already begun. The minting of coins began around 270, beginning with the reign of Endybis.'
				)
			),
			en(
				doc(
					'enwiki-aksumite-currency',
					'The quality of the Aksumite coins were also closely controlled, usually of high purity. For example, the lowest purity of gold recorded thus far for Aphilas is 90 percent.'
				)
			),
			en(
				doc(
					'enwiki-aksumite-currency',
					'This may have reflected a desire to conform to the Diocletian monetary reform of 301, when the aureus was decreased from 1⁄60 of a Roman pound to 1⁄72. Despite decreases in weight, the purity of the gold was largely maintained, even by later kings.'
				)
			)
		]
	},
	{
		id: 'X-INK',
		excerpts: [
			en(
				doc(
					'enwiki-kushan-empire',
					'The Kushans adopted elements of the Hellenistic culture of Bactria. They adopted the Greek alphabet to suit their own language (with the additional development of the letter Þ "sh", as in "Kushan") and soon began minting coinage on the Greek model.'
				)
			),
			en(
				doc(
					'enwiki-kushan-empire',
					'Coins of the Kushans are found in abundance as far as Bengal, and the ancient Bengali state of Samatata issued coins copied from the coinage of Kanishka I, although probably only as a result of commercial influence.'
				)
			)
		]
	},
	{
		id: 'X-ESM',
		excerpts: [
			en(
				doc(
					'enwiki-maravedi',
					'In Castile, the maravedí de oro soon became the accounting unit for gold, alongside the sueldo (from solidus) for silver and the dinero (from [denarius]) for billon (vellón in Spanish).'
				)
			),
			en(
				doc(
					'enwiki-maravedi',
					'The gold content of the maravedí fell to a gram during the reign of James I of Aragon (1213–1276), and it kept falling, eventually becoming a silver coin under Alfonso X of Castile (1252–1284). By this time the word maravedí was being used for a specific coin officially, for any coin colloquially, and as a synonym for money itself, resulting in a certain confusion in interpreting 13th-century references to money, values, and coinage.'
				)
			),
			en(
				doc(
					'enwiki-maravedi',
					'His basic silver coin of 1258–1271 was also called a maravedí (maravedí de plata). It weighed 6.00 g and contained 3.67 g of fine silver. It was worth 30 dineros. At that time, the money of account was the Maravedí of 15 Sueldos or 180 Dineros, so that one maravedí as an accounting unit was worth six silver maravedí coins.'
				)
			)
		]
	},
	{
		id: 'X-NPM',
		excerpts: [
			en(
				doc(
					'enwiki-nepalese-mohur',
					'The mohur was the currency of the Kingdom of Nepal from the second half of the 17th century until 1932. Silver and gold mohurs were issued, each subdivided into 128 dams. Copper dams were also issued, together with copper paisa worth 4 copper dams. The values of the copper, silver and gold coinages relative to one another were not fixed until 1903. In that year, the silver mohur became the standard currency, divided into 50 paisa. It was replaced in 1932 by the rupee, also called the mohru (Moru), at a rate of 2 mohurs = 1 rupee.'
				)
			)
		]
	},
	{
		id: 'GEK',
		excerpts: [
			en(
				doc(
					'enwiki-georgian-kuponi',
					'The kuponi (Georgian: კუპონი k’up’oni, "coupon"; ISO 4217: GEK) was the currency of Georgia. It was introduced on 5 April 1993, replacing the Russian ruble at par. This currency was temporary, with no coins nor subdivisions. It also suffered from hyperinflation.'
				)
			),
			en(
				doc(
					'enwiki-georgian-kuponi',
					'Kuponi banknotes were issued in five series: four in 1993 and one in 1994. Each denomination was introduced in no more than two series.'
				)
			),
			en(
				doc('enwiki-georgian-kuponi', [
					'On 2 October 1995,',
					'the government of Eduard Shevardnadze replaced the provisional coupon currency with the lari, at a rate of one million to one.'
				])
			)
		]
	},
	{
		id: 'X-ATP',
		excerpts: [
			en(
				doc(
					'enwiki-pfennig',
					'The pfennigs of the Schinderling period, the black pfennigs, were minted from 1457 mainly in southern Germany, especially in Austria and Bavaria, with almost no silver. The so-called Böse Halser ("Evil Halser") of this time essentially consisted of a copper-tin alloy. The period of the so-called Schinderling ended with the phasing out of the 5-lot pfennigs in 1460. The black pfennigs undermined confidence in Austria\'s silver currency for a long time.'
				)
			)
		]
	},
	{
		id: 'X-LRK',
		excerpts: [
			en(
				wiki(
					'Lao kip',
					'On 10 October 1958, the kip\'s peg switched to the US dollar, and was officially devalued from ₭35 to ₭80 per US dollar: however, the official exchange rate did not reflect market conditions at the time, with the parallel rate reaching ₭600 per dollar by the end of 1963. Laos devalued the kip again on 1 January 1964, and adopted an official rate of ₭240 per dollar and a "free market" rate of about ₭505 per dollar: the free market rate then fell to ₭600 per dollar on 8 November 1971, with the official rate being abolished on 4 April 1972.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'In 1976, the new communist Laotian government replaced the royal kip with the liberation kip. The exchange rate was 20 royal kip per liberation kip. A currency confiscation was carried out, where individuals could exchange up to 100,000 royal kip for liberation kip, and businesses up to one million royal kip; they had to deposit the rest in state-owned banks.'
				)
			)
		]
	},
	{
		id: 'LAK',
		excerpts: [
			en(
				wiki(
					'Lao kip',
					'The Pathet Lao introduced the "liberation kip" on 12 October 1968, for circulation in the areas that the group controlled.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'In 1976, the new communist Laotian government replaced the royal kip with the liberation kip. The exchange rate was 20 royal kip per liberation kip.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'On 16 December 1979, the former Pathet Lao "liberation kip" was replaced by the new Lao kip at a rate of 100 to 1.'
				)
			)
		]
	},
	{
		id: 'X-DKM',
		excerpts: [
			en(
				wiki(
					'Danish rigsdaler',
					'Several different currency systems have been used by Denmark from the 16th to 19th centuries. The krone (lit. "crown") first emerged in 1513 as a unit of account worth 8 marks. The more generally used currency system until 1813, however, was the Danish rigsdaler worth 11⁄2 krone (or schlecht daler), 6 marks, or 96 skilling.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'In 1713, the government introduced notes for 1, 2 and 3 mark, 1, 5, 10, 25, 50 and 100 rigsdaler.'
				)
			)
		]
	},
	{
		id: 'X-XPA',
		excerpts: [
			en(
				doc(
					'enwiki-parthian-coinage',
					'Parthian coinage was produced within the domains of the Parthian Empire (247 BC – 224 AD). The coins struck by the Parthians were mainly made of silver,'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-parthian-coinage',
					'with the main currencies being the drachm and tetradrachm.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-parthian-coinage',
					'The tetradrachm, which generally weighed around 16 g, was only minted in Seleucia, first conquered by the Parthians in 141 BC.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-parthian-coinage',
					'Design-wise, Parthian coinage was based on Seleucid and Achaemenid satrapal coinage.'
				)
			}
		]
	},
	{
		id: 'X-CNT',
		excerpts: [
			en(
				book('morse-1908', 152, [
					'The proper name for the Shanghai tael is "Convention Currency," referring to the convention, or understanding, by which 98 taels on the scale settle a liability of 100 taels in money of account.',
					'taels of Shanghai convention currency, then the latter will contain 525 grains of pure silver of Kuping standard.'
				])
			),
			zh(
				doc(
					'zhwiki-feiliang',
					'1933年3月正式颁布《废两改元令》，先从上海开始废两改元，最后又在4月提前在全国施行废两改元。'
				)
			),
			zh(
				doc(
					'zhwiki-feiliang',
					'本部为准备废两先从上海开始实施，特规定上海市面通用银两与银本位币一元，或旧有一元银币之合原定成色者，以规元七钱一分五厘合银币一元为一定之换算率，并自本年三月十日起施行。'
				)
			)
		]
	},
	{
		id: 'X-XWG',
		excerpts: [
			en(
				wiki(
					'Shekel',
					'When used to pay labourers, recorded wages in the ancient world range widely. The Code of Hammurabi (circa 1800 BC) sets the value of unskilled labour at approximately ten shekels per year of work, confirmed in Israelite law by comparing Deut 15:18 with Exod 21:32. Later, records within the Achaemenid Empire (539–333 BC) give ranges from a minimum of two shekels per month for unskilled labour, to as high as seven to ten shekels per month in some records.'
				)
			),
			en(
				wiki(
					'Ancient drachma',
					'In the heyday of ancient Greece (the fifth and fourth centuries) the daily wage for a skilled worker or a hoplite was one drachma, and for a heliast (juror) half a drachma since 425 BC. Before the Peloponnesian War (beginning in 431), which caused significant inflation, a laborer might earn one-third of a drachma per day.'
				)
			),
			en(
				wiki(
					'Denarius',
					'By the late Roman Republic and early Roman Empire (c. 27 BC), a common soldier or unskilled laborer would be paid 1 denarius/day (with no tax deductions), around 300% inflation compared to the early period.'
				)
			),
			en(
				wiki(
					'Denarius',
					"In the New Testament, the gospels refer to the denarius as a day's wage for a common laborer (Matthew 20:2, John 12:5)."
				)
			),
			en(
				wiki(
					'Statute of Labourers 1351',
					'Item that carpenters masons and tilers and other workmen of houses shall not take by the day further work except in the manner as they were wont to do, that is to say, a master carpenter 3 d and other carpenters 2 d; a master mason 4 d and other masons 3 d and their servants 1½ d;'
				)
			)
		]
	},
	{
		id: 'X-ITP',
		excerpts: [
			en(
				LOCATELLI(57, [
					'Starting in the 1150s, due to the increasing demand for money and the progressive debasement of the circulating denari, other Tuscan centres began to produce their own coinage: new mints were opened first in Pisa in 1155, followed by Siena and Volterra between 1186 and 1189, and eventually Arezzo and Florence in the second and third decades of the thirteenth century.',
					'Between the late twelfth and early thirteenth centuries, in particular, it was the Pisan denaro that dominated the Florentine currency, as attested by the above-mentioned treaty with Pisa of 1171 and by later evidence from the Florentine archives.'
				])
			),
			en(
				LOCATELLI(
					91,
					'Generally, the standard money of account for contracts redacted in Florence and its contado between 1171 and 1181 was the denari of Lucca and Pisa, and from the middle of 1181 onwards, it was the Pisan coinage alone.'
				)
			),
			en(
				LOCATELLI(
					96,
					'On Friday, 18 September 1243, the Florentine Brocardo son of Ricovero acknowledged that he owed Maffeo d’Afflitto of Scala (near Amalfi) the sum of £465 in denari of Lucca or Pisa for 100 ounces of gold of the weight of Naples, which he promised to pay in a week in the city of Pisa.'
				)
			),
			it(
				book('zanetti-1779', 416, [
					'per molto tempo la Zecca di Pisa, e Lucca batterono monete di egual valore',
					'In appresso però qualche leggier mutazione si andò facendo ; mentre trovo che negli anni 1319. 1348. e 1355 la Moneta Lucchese era deteriorata dal valore della Pisana per circa una settima parte'
				])
			),
			it(
				book(
					'carli-1754',
					345,
					'Per dir poi qualche cosa delle monete Pisane prima di detto tempo, in corrispondenza di quelle di Lucca ; osservaremo, che nel MCCCXL il Fiorino valeva in Pisa lire tre ; come nel MCCCXXXVIII in Lucca ne valeva due, e Soldi diciotto. La notizia si ricava da Paolo Tronci'
				)
			),
			{
				// After the last, with only the footnote mark 1 between.
				follows: true,
				lang: 'it',
				cite: book(
					'carli-1754',
					345,
					"; ove dice, che il famoso Giureconsulto Bartolo si chiamò a leggere in quella Università con Salario di CL Fiorini , di Lire III l'uno di moneta Pisana."
				)
			}
		]
	},
	{
		id: 'X-GRP',
		excerpts: [
			en(
				wiki(
					'Phoenix (currency)',
					"The creation of a national currency was one of the most pressing issues for the newborn Greek state, so that the monetary chaos reigning in the country could subside. Prior to the Phoenix's introduction, transactions were settled with a wide variety of coins, including the kuruş; coins from major European states, such as France, Britain, Russia and Austria, were also popular. Therefore, minting the phoenix was one of Governor Kapodistrias' greatest priorities, and he signed a decree authorising it on 12 April 1828. The Russian Imperial government lent Kapodistrias' administration 1.5 million roubles to start the project."
				)
			),
			en(
				wiki(
					'Phoenix (currency)',
					'On 30 June 1829 the National Mint was founded, and production of coins continued. 1 October 1829 was set as the official launch date for the new currency. All phoenixes were minted at the National Mint of Aegina, which continued to operate until 1833.'
				)
			),
			en(
				wiki(
					'Phoenix (currency)',
					'Only a small number of coins were minted, estimated to just under twelve thousand and most transactions in Greece continued to be carried out in foreign currency at a rate fixed by the newly established Committee of Economy. Lacking precious metals to mint more coins, the government in 1831 issued an additional 300,000 phoenixes as paper currency with no underlying assets to back them. As a result, the paper notes were universally rejected by the public. In 1832, with the arrival of King Otto as King of Greece, the currency system was reformed and the Drachma was introduced to replace the Phoenix at par - 1 Drachma = 1 Phoenix.'
				)
			)
		]
	},
	{
		id: 'X-ESE',
		excerpts: [
			en(
				wiki(
					'Spanish escudo',
					'The second escudo was the currency of Spain between 1864 and 1869. It was subdivided into 100 céntimos de escudo. The escudo replaced the real at a rate of 10 reales = 1 escudo. It was itself replaced by the peseta, at a rate of 2+1⁄2 pesetas = 1 escudo, when Spain joined the Latin Monetary Union. The later silver escudo was worth one quarter of the earlier, gold escudo.'
				)
			),
			en(
				wiki(
					'Spanish escudo',
					'Copper coins were issued in denominations of +1⁄2, 1, 2+1⁄2 and 5 céntimos; silver coins of 10, 20 and 40 céntimos, 1 and 2 escudos; and gold coins of 2, 4 and 10 escudos. The 1 escudo was introduced in 1864, followed by the other silver and gold coins in 1865 and the copper coins in 1866. All the coins were minted until 1868, with 10 escudos also minted in 1873 during the First Republic.'
				)
			)
		]
	},
	{
		id: 'X-MGC',
		excerpts: [
			en(
				wiki(
					'Comorian franc',
					'When the Comoros became a separate French territory in 1945, the name of the issuing bank was changed to the Banque de Madagascar et des Comores (still headquartered in Paris). A branch office opened in Comoros in 1953. While the banknotes were changed to reflect the new status of Comoros, the coins were not changed and bore only the name Madagascar. On 26 December 1945, the Madagascar-Comores CFA franc was established and its value was fixed at 1.7 French francs. Old Madagascar coins and banknotes continued to circulate as this new currency. On 17 October 1948, the CFA franc was revalued to 2 French francs.'
				)
			),
			en(
				wiki(
					'Comorian franc',
					'In 1950, the French government took over majority ownership of the Banque de Madagascar et des Comores. On 1 January 1960, the French franc was redenominated, with 100 old francs becoming 1 new franc.'
				)
			),
			en(
				wiki(
					'Comorian franc',
					'The new exchange rate was 1 Madagascar-Comores CFA franc = 0.02 French francs (50 Madagascar-Comores CFA francs = 1 French franc).'
				)
			),
			en(
				wiki(
					'Malagasy franc',
					"After independence from France, the privilege to issue banknotes was transferred to the Institut d'Émission Malgache on 31 December 1961. The CFA franc was replaced by the Malagasy franc on 1 July 1963. It was pegged to the French franc with the same value as the CFA franc (1 FRF = 50 MGF), guaranteed by the French treasury."
				)
			)
		]
	},
	{
		id: 'X-RUA',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					'In 1768, during the reign of Catherine the Great, the Russian Assignation Bank was instituted to issue the government paper money. It opened in Saint Petersburg and in Moscow in 1769.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'In 1769, Assignation rubles were introduced for 25, 50, 75 and 100 rubles, with 5 and 10 rubles added in 1787 and 200 rubles in 1819. The value of the Assignation rubles fell relative to the coins until, in 1839, the relationship was fixed at 1 silver ruble = 3+1⁄2 assignat rubles.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'In 1843, the Assignation Bank ceased operations, and state credit notes (Russian: государственные кредитные билеты, gosudarstvenniye kreditniye bilety) were introduced in denominations of 1, 3, 5, 10, 25, 50 and 100 rubles.'
				)
			)
		]
	},
	{
		id: 'AON',
		excerpts: [
			en(
				wiki(
					'Angolan kwanza',
					'In 1990, the novo kwanza was introduced, with the ISO 4217 code AON. Although it replaced the kwanza at par, Angolans could only exchange 5% of all old notes for new ones; they had to exchange the rest for government securities. This kwanza suffered from high inflation.'
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'The first banknotes issued in 1990 were overprints on earlier notes in denominations of 50 (report not confirmed), 500, 1000 and 5000 novos kwanzas (5000 novos kwanzas overprinted on 100 kwanzas). In 1991, the word novo was dropped from the issue of regular banknotes for 100, 500, 1000, 5000, 10,000, 50,000, 100,000 and 500,000 kwanzas.'
				)
			)
		]
	},
	{
		id: 'AOR',
		excerpts: [
			en(
				wiki(
					'Angolan kwanza',
					'In 1995, the kwanza reajustado (plural kwanzas reajustados) replaced the previous kwanza at a rate of 1,000 to 1. It had the ISO 4217 code AOR. The inflation continued and no coins were issued.'
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'Despite the exchange rate, such was the low value of the old kwanza that the smallest denomination of banknote issued was 1000 kwanzas reajustados.'
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'In 1999, a second currency was introduced simply called the kwanza. It replaced the kwanza reajustado at a rate of 1,000,000 to 1.'
				)
			)
		]
	},
	{
		id: 'BAD',
		excerpts: [
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The Republic of Bosnia and Herzegovina declared independence from SFR Yugoslavia in March 1992. The first Bosnian dinar was issued in July 1992, replacing the 1990 version of the Yugoslav dinar at the rate of 1 Bosnia dinar = 10 Yugoslav. Consequently, the Bosnian dinar was at par with the 1992 version of the Yugoslav dinar when it was introduced.'
				)
			),
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The first issues were overprinted on Yugoslav banknotes. In November 1992, 10 dinar banknotes were overprinted with denominations of 100,000 dinars.'
				)
			)
		]
	},
	{
		id: 'BAN',
		excerpts: [
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'After suffering from high inflation, a second dinar was introduced in August 1994, replacing the first at a rate of 1 "new" dinar = 10,000 "old" dinara. Both these dinars were restricted in their circulation to the areas under Bosniak control. The Croat areas used the Croatian dinar and kuna, whilst the Serb areas used the Republika Srpska dinar.'
				)
			),
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The convertible mark replaced the dinar in 1998. As the name indicated, the mark was convertible into the Deutsche Mark until the latter was replaced by the euro in 2002.'
				)
			)
		]
	},
	{
		id: 'X-CNG',
		excerpts: [
			en(
				wiki(
					'History of Chinese currency',
					'In response to hyperinflation, the Nationalist government issued the gold yuan in August 1948. The Gold Yuan Certificate replaced the fabi at the rate of 1 gold yuan = 3 million yuan fabi = US$0.25. The gold yuan was nominally set at 222.17 milligrams (1⁄140 ozt) of gold. Despite the implication of "gold" yuan, the currency was not backed by gold.'
				)
			),
			en(
				wiki(
					'Gold yuan',
					"After the failure of the issuance of the Golden Yuan, the government of the Republic of China immediately issued the silver yuan, but it was soon rejected in circulation, and the Chinese golden yuan was recalled by Central People's Government with the RMB; the People's Government announced from June 1949 to stop the circulation of the golden yuan, and its replacement for the modern-day yuan at a rate of 100,000 yuan to 1 yuan."
				)
			)
		]
	},
	{
		id: 'X-DZF',
		excerpts: [
			en(
				wiki(
					'Algerian franc',
					'The franc replaced the budju when France conquer the country. It was equivalent to the French franc and was revalued in 1960 at a rate of 100 old francs = 1 new franc to maintain the equivalence.  Thus, 1 old franc = 1 new centime, and prices popularly quoted in centimes are equivalent to old francs. The new franc was replaced at par by the dinar in 1964 following Algerian independence in 1962.'
				)
			),
			en(
				wiki(
					'Algerian franc',
					'The notes were overprinted with denominations of 5, 10, 50 and 100 new francs in 1960. The Bank of Algeria resumed note production with the introduction of the new franc and produced a final series of notes for 5, 10, 50 and 100 new francs until 1961.'
				)
			)
		]
	},
	{
		id: 'X-RUE',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					"In 1704, Peter the Great finally reformed the old Russian monetary system, minting a silver ruble coin of weight 28.1 g (0.90 ozt) and 72% fineness; hence 20.22 g fine silver. The decision to subdivide it primarily into 100 copper kopecks, rather than 200 Moscow denga, made the Russian ruble the world's first decimal currency."
				)
			),
			en(
				wiki(
					'Russian ruble',
					'On 17 December 1885, a new standard was adopted which did not change the silver ruble but reduced the gold content to 1.161 grams, pegging the gold ruble to the French franc at a rate of 1 ruble = 4 francs. This rate was revised in 1897 to 1 ruble = 22⁄3 francs (17.424 dolya or 0.77424 g fine gold). This ruble was worth about US$0.5145 in 1914.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'With the outbreak of World War I, the gold standard peg was dropped and the ruble fell in value, suffering from hyperinflation in the early 1920s. With the founding of the Soviet Union in 1922, the Russian ruble was replaced by the Soviet ruble.'
				)
			)
		]
	},
	{
		id: 'X-SVP',
		excerpts: [
			en(
				wiki(
					'South Vietnamese đồng',
					'In 1955, an independent issue of đồng banknotes was produced by the National Bank of Vietnam.'
				)
			),
			en(
				wiki(
					'South Vietnamese đồng',
					'In 1960, 1 đồng were added, followed by 10 đồng in 1964, 5 đồng in 1966 and 20 đồng in 1968. 50 đồng were minted dated 1975 but they were never shipped to Vietnam due to the fall of the South Vietnamese government.'
				)
			),
			en(
				wiki(
					'South Vietnamese đồng',
					'Following the defeat of South Vietnam by North Vietnamese forces, the first đồng was replaced by a new currency, known as the "liberation đồng", at a rate of 1 liberation đồng = 500 first đồng on September 22, 1975.'
				)
			)
		]
	},
	{
		id: 'X-XFL',
		excerpts: [
			en(
				book(
					'shaw-1895',
					37,
					'The monetary history of Europe begins in the thirteenth century, and in the Italian peninsula. Its starting-point is the era of the reintroduction of gold into the coinages of the Western nations, and is definitely marked for us by the minting of the gold florin of Florence in 1252.'
				)
			),
			en(
				book(
					'shaw-1895',
					353,
					'the lira came to be looked on as a fractional part of the gold piece or florin. This usage grew up in Florence from the beginning of the twelfth century, and so continued till the days of Cosimo I., who in 1534 coined the first lira, i.e. an actual silver coin. This imaginary lira of mediaeval Florence was itself divided, like the florin, into soldi and denari, similar aliquot parts.'
				)
			),
			en(
				wiki(
					'Tuscan lira',
					'In 1803 the Tuscan lira was equivalent to 0.84 French francs, 0.84 Italian lira, or 3.78 grams of fine silver. In 1826 it was replaced by the Tuscan fiorino worth 100 quattrini or 1+2⁄3 lira.'
				)
			)
		]
	},
	{
		id: 'X-YUF',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'In 1945, as Yugoslavia began to be reconstituted, the Yugoslav dinar replaced the Serbian dinar, Independent State of Croatia kuna and other occupation currencies, with the rates of exchange being 1 Yugoslav dinar for 20 Serbian dinara or 40 kuna.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'The dinar was initially pegged to the US dollar at a rate of 50 dinara to the dollar. By 1955, the peg had been depreciated to 300 dinars to the dollar, but this was only applicable to a limited number of transactions.'
				)
			)
		]
	},
	{
		id: 'YUD',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'On 1 January 1966, the first of several revaluations took place, at a ratio of 100 to 1.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'The revalued currency was initially pegged to the US dollar at a rate of 12.50 dinara to the dollar. In late 1971, this was revised to 17 dinara to the dollar.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'Under this system, the exchange rate reached about 29 dinara to the dollar in 1981, 127 dinara to the dollar by 1984, and 457 dinara to the dollar by 1987.'
				)
			)
		]
	},
	{
		id: 'YUN',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'The second revaluation took place on 1 January 1990, at a ratio of 10,000 to 1. During this period, the constituent republics began to leave the Socialist Federal Republic of Yugoslavia.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'This was the last dinar that bore the coat of arms and the name of the "Socialist Federal Republic of Yugoslavia" in multiple languages.'
				)
			)
		]
	},
	{
		id: 'YUR',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					"In the Federal Republic of Yugoslavia, which consisted of the former Yugoslav republics of Serbia and Montenegro, a revaluation took place on 1 July 1992, at a ratio of 10 to 1. Hyperinflation in the country began during this currency's period of circulation."
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Coins were issued for this currency in 1992 in denominations of 1, 2, 5, 10 and 50 dinara.'
				)
			)
		]
	},
	{
		id: 'X-YUG',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Yugoslavia re-denominated the dinar for the fifth time on 1 January 1994, at a ratio of 1 billion (109) to 1.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'The 1994 dinar (ISO 4217 code: YUG) was the shortest-lived out of all incarnations of Yugoslav currency, as hyperinflation continued to intensify, and only one coin (1 dinar) was issued for it.'
				)
			)
		]
	},
	{
		id: 'YUM',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'On 24 January 1994, the novi dinar (nominative plural: novi dinari, Cyrillic script: нови динар, нови динари; genitive plural: novih dinara, Cyrillic: нових динара; novi means new) was introduced. This was not merely a revaluation of the dinar. Instead, the novi dinar was pegged at par to the Deutsche Mark.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'In 2003, after the creation of Serbia and Montenegro, the dinar, by then only used in Serbia, was replaced by the Serbian dinar.'
				)
			)
		]
	},
	{
		id: 'X-BCF',
		excerpts: [
			en(
				wiki(
					'Congolese franc',
					"Currency denominated in centimes and francs (called frank in Dutch) was first introduced in 1887 for use in the Congo Free State (1885–1908). After the Free State's annexation by Belgium, the currency continued in the Belgian Congo. The francs were equal in value to the Belgian franc. From 1916, the Congolese franc also circulated in Ruanda-Urundi (present day Rwanda and Burundi) and, from 1952, the currency was issued jointly in the names of the Belgian Congo and Ruanda-Urundi."
				)
			),
			en(
				wiki(
					'Congolese franc',
					'A decree in 1911 authorised the private Bank of the Belgian Congo (Banque du Congo Belge, BCB) to issue banknotes for the Belgian Congo payable to the bearer. They could be converted into the gold or silver currency of the Latin Union or into foreign currencies at the prevailing gold exchange rate. Convertibility was suspended during World War I and was only restored in 1927. Although the Congolese franc had appreciated during the conflict, it was restored to parity with the Belgian franc in 1919.'
				)
			),
			en(
				wiki(
					'Congolese franc',
					"The franc remained Congo's currency after independence in 1960. Afterwards, its value relative to the Belgian franc fell. In 1967, when the zaire was introduced, at a rate of 1 zaïre = 1,000 francs."
				)
			)
		]
	},
	{
		id: 'MNT',
		excerpts: [
			en(
				wiki(
					'Mongolian tögrög',
					'The tögrög was introduced on December 9, 1925, at a value equal to one Soviet ruble, where one ruble or tögrög was equal to 18 grams (0.58 ozt) of silver. It replaced the Mongolian dollar and other currencies and became the sole legal currency on April 1, 1928.'
				)
			),
			en(
				wiki(
					'Mongolian tögrög',
					'In 2010, the tögrög  rose 15% against the US dollar, due to the growth of the mining industry in Mongolia. However, its exchange rate eroded by 24% from early 2013 to June 2014 due to falling foreign investment and mining revenue.'
				)
			)
		]
	},
	{
		id: 'PYG',
		excerpts: [
			en(
				wiki(
					'Paraguayan guaraní',
					'The law creating the guaraní was passed on 5 October 1943, and replaced the peso fuerte at a rate of ₲1 = 100 pesos fuertes. Guaraníes were first issued in 1944. Between 1960 and 1985, the guaraní was pegged to the United States dollar at ₲126 = US$1.'
				)
			),
			en(
				wiki(
					'Paraguayan guaraní',
					'In 2011, plans were released under which the Paraguayan guaraní would be revalued as the Nuevo guaraní ("New guaraní") (PYN) at the rate of 1,000:1.'
				)
			),
			en(
				wiki(
					'Paraguayan guaraní',
					'However, due to possible confusion and problems with the projects, it is currently suspended.'
				)
			)
		]
	},
	{
		id: 'BAM',
		excerpts: [
			en(
				doc(
					'enwiki-bam',
					'The convertible mark was established by the 1995 Dayton Agreement. It replaced the Bosnia and Herzegovina dinar, Croatian kuna and Yugoslav novi dinar as the single currency of Bosnia and Herzegovina in 1998. Mark refers to the Deutsche Mark, the currency to which it was pegged at par.'
				)
			),
			en(doc('enwiki-bam', 'Banknotes of 50 fenings circulated from 1998 to 2003.'))
		]
	},
	{
		id: 'BWP',
		excerpts: [
			en(
				doc(
					'enwiki-botswana-pula',
					'The pula was introduced on 23 August 1976, subsequently known as "Pula Day", replacing the rand at par. One hundred days after the pula was introduced, the rand ceased to be legal tender in Botswana.'
				)
			),
			en(
				doc(
					'enwiki-botswana-pula',
					"At its introduction, the pula was pegged to the US dollar. In January 1979, the pula was changed to a floating, unpegged currency. Since June 1980, it has been pegged to a basket of currencies that reflects the country's trading patterns, comprising the South African rand and the International Monetary Fund's special drawing rights."
				)
			)
		]
	}
];

/** The text shown: the source's words, its parts joined where some are left out. */
export const excerptText = (cite: Citation): string =>
	(Array.isArray(cite.quote) ? cite.quote : [cite.quote ?? '']).join(' […] ');

export const HISTORY_CITES = HISTORIES.flatMap((h) =>
	h.excerpts.map((e, i) => ({ label: `HISTORIES.${h.id} excerpt ${i + 1}`, cite: e.cite }))
);

/** A work's key: passages from one work, next to each other, are shown as one quotation. */
const workOf = (c: Citation) => c.book ?? c.doc ?? c.article ?? c.url;

/** A work's citation with every page cited from it ("…, p. 179" or "…, pp. 181, 197"). */
function withPages(cites: Citation[]): string {
	const first = cites[0]!;
	const pages = [...new Set(cites.flatMap((c) => (c.page === undefined ? [] : [c.page])))];
	if (!first.book || !pages.length) return first.citation;
	const work = first.citation.replace(/, p\. \d+$/, '');
	return `${work}, ${pages.length > 1 ? 'pp.' : 'p.'} ${pages.join(', ')}`;
}

/** A sentence's end, with any closing quotation mark. */
const ENDS = /[.!?。]["”’」』]?$/u;

/**
 * One quotation's paragraphs, with "[…]" wherever the source's words are left out: between two
 * passages unless the second `follows` (then they are one paragraph), and where a passage starts
 * or stops mid-sentence.
 */
export function marked(excerpts: Excerpt[]): string[] {
	const paragraphs: string[] = [];
	for (const e of excerpts) {
		const text = excerptText(e.cite);
		if (e.follows && paragraphs.length) paragraphs[paragraphs.length - 1] += ` ${text}`;
		else paragraphs.push(text);
	}
	return paragraphs.map((p, i) => {
		const cutBefore = i > 0 || /^\p{Ll}/u.test(p);
		// A gap already marked at the end of the paragraph before needs no second mark.
		const before = cutBefore && !(i > 0 && !ENDS.test(paragraphs[i - 1]!)) ? '[…] ' : '';
		return `${before}${p}${ENDS.test(p) ? '' : ' […]'}`;
	});
}

/** A currency's passages as quotations: those next to each other from one work together. */
export function quotations(h: History): CurrencyHistory['quotes'] {
	const groups: Excerpt[][] = [];
	for (const e of h.excerpts) {
		const last = groups.at(-1)?.at(-1);
		if (last && workOf(last.cite) === workOf(e.cite) && last.lang === e.lang)
			groups.at(-1)!.push(e);
		else groups.push([e]);
	}
	return groups.map((g) => {
		const lang = g[0]!.lang;
		return {
			paragraphs: marked(g),
			...(lang ? { lang } : {}),
			source: { citation: withPages(g.map((e) => e.cite)), url: g[0]!.cite.url }
		};
	});
}

/** For the details file. */
export function historiesByCurrency(): Record<CurrencyId, CurrencyHistory> {
	return Object.fromEntries(HISTORIES.map((h) => [h.id, { quotes: quotations(h) }]));
}
