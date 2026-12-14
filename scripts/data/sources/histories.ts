/**
 * Short histories of currencies whose Wikipedia article is missing or about something else (a
 * neighbour's coin), shown first in their details (Details.histories). Written for the app in
 * plain English; every statement is in the quoted passages of its paragraph's sources, which
 * `pnpm data:citations` checks. Figures are the sources' own, rounded only as they round them.
 */
import type { CurrencyHistory, CurrencyId } from '../../../src/lib/domain/types.js';
import { book, doc, wiki, type Citation } from '../cite.js';
import { AKCE_LIFE } from './ancient.js';

interface History {
	id: CurrencyId;
	paragraphs: { text: string; cites: Citation[] }[];
}

const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const DOC5 = (page: number, quote: string | string[]) => book('grierson-doc5-1999', page, quote);
const DEVROEY = (page: number, quote: string | string[]) => book('devroey-2015', page, quote);
const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const HAIDER = (page: number, quote: string | string[]) => book('haider-2024', page, quote);

export const HISTORIES: History[] = [
	{
		// "Mughal currency" is about all the empire's coins; Haider (2024) is CC BY 4.0.
		id: 'X-INM',
		paragraphs: [
			{
				text: 'The rupee (rūpiya) was the silver coin of the Mughal state, of 178 grains (11.54 g). Sher Shah Suri, who ruled from 1538 or 1540 to 1545, had issued a silver coin of 178 grains also called the rupiya; the Mughals kept the standards he had introduced. Beside it the state struck the gold muhr (169 grains) and a heavy copper coin, the paisa or dām (323 grains), with fractions such as the āna, a sixteenth of a rupee. Coins struck outside Mughal India, Spanish dollars among them, were mostly restruck into rupees.',
				cites: [
					HAIDER(36, [
						'The Mughal state issued multiple metallic money consisting of the silver rūpiya or rupee (178 grains), the gold muhr (169 grains) and a heavy copper coin called paisa or dām (323 grains)',
						'one-sixteenth of the rupee (āna)',
						'The coins minted outside Mughal India, such as larī, reales of eight (Spanish dollars), maḥmūdī, and hun were mostly restruck into legal tender'
					]),
					HAIDER(56, 'rupees, the Mughal silver coin of 178 grains (11.54 grams)'),
					wiki(
						'Rupee',
						'During his reign from 1538/1540 to 1545, Sher Shah Suri of the Sur Empire set up a new civic and military administration and issued a coin of silver, weighing 178 grains, which was also termed the Rupiya.'
					),
					wiki(
						'Mughal currency',
						'He adopted the standardizations that had been introduced, and they became a part of Mughal coinage henceforth.'
					)
				]
			},
			{
				text: 'In the sixteenth century the rupee may have been struck as fine as 99.54%; its alloy increased a little in the next century. The British Museum’s assays of ten rupees from Agra, Ahmadabad, Lahore and Surat, struck between 1569–70 and 1660–61, found 97.9% to 99.2% silver, 98.8% on average. When its fineness declined in the eighteenth century, its circulation became local. The East India Company went on issuing coins in the Mughal emperors’ names until 1835.',
				cites: [
					HAIDER(49, [
						'then the rupee was struck to very high fineness (99.54 percent) in the sixteenth century',
						'Numismatic and textual evidence suggests that the alloy content of the rupee marginally increased, and its fineness declined, in the next century.',
						'the British Museum analyzed 10 specimens of Mughal rupees from four mints (Agra, Ahmadabad, Lahore and Surat)',
						'from 1569–70 to 1660–61 AD'
					]),
					HAIDER(50, [
						'(fineness) in the range of 97.9–99.2 percent with an average of 98.8 percent.',
						'When the fineness of the rupee declined in the eighteenth century, its circulation was localized'
					]),
					wiki(
						'Mughal currency',
						'The company would continue to issue coins in the name of the Mughal emperors until 1835.'
					)
				]
			}
		]
	},
	{
		// Peng's translation calls the tael (liang) an ounce.
		id: 'X-CNL',
		paragraphs: [
			{
				text: 'Under the Qing, silver and copper cash were in principle to circulate side by side, but for the government silver was what mattered: officials’ salaries were reckoned and paid in it, and in the Qianlong reign government payments were ordered to be made in taels (ounces) of silver. For the dynasty’s first hundred years most places used only lumps of silver; though cast as ingots, they were reckoned by the tael. Foreign silver dollars spread into the interior from the Jiaqing period (1796–1821), but silver went on passing by the tael.',
				cites: [
					PENG(668, [
						'Though the coinage of Qing was on a standard under which silver and coins were to be circulated with equal emphasis, from the government’s point of view, the important thing was silver',
						'Official salaries were calculated and paid in silver',
						'qianlong 10: "Hereafter, in places where officials',
						'government payments are to be in ounces of silver',
						'The first stage comprises the first hundred years, during which most places in the country used only lumps of silver. Though these were cast into the shape of ingots, they were still reckoned by the ounce.',
						'The second stage includes the 80 or 90 years from the jiaqing period [1796- 1821] on',
						'foreign silver dollars gradually penetrated deeply into the interior',
						'Of course silver continued to circulate by the ounce during the sec'
					])
				]
			},
			{
				text: 'Silver took many shapes and names. The largest piece, the yuanbao (“original treasure”), called horse-hoof silver from its shape, weighed 50 taels, and the middle size 10. Each place had its own tael of account, adopted because no standard money was actually in the market; for the country as a whole that amounted to having no unit of account at all.',
				cites: [
					PENG(668, [
						'Silver assumed a number of different shapes and took on a number of different names.',
						'The first is the Original Treasure, generally called Treasure Silver, or Horse-hoof Silver because it resembled a horse’s hoof',
						'A large Original Treasure weighed 50 ounces.',
						'The second category was the Middle Treasure. It weighed 10 ounces'
					]),
					PENG(
						669,
						'Such standard silver ounces of account were adopted because there was no standard money actually in the market'
					),
					PENG(
						670,
						'each locality had its own money of account, and from a national perspective, this amounted to not having any unit of account at all.'
					)
				]
			}
		]
	},
	{
		// Japanese Wikipedia's "Koban"; the English "Ryō (Japanese coin)" is two sentences.
		id: 'X-JPR',
		paragraphs: [
			{
				text: 'The ryō was the unit of the Tokugawa shogunate’s gold money, struck as the koban, an oval gold coin of one ryō. In 1601 Tokugawa Ieyasu had the Gotō family cast the Keichō koban, the first of ten kinds issued until the Man’en koban of 1860. A koban was in fact an alloy of gold and silver, the silver taken from its surface so that it looked gold. The ryō was divided by fours, into bu and shu, a system taken from Takeda Shingen’s Kōshū gold, and the one-bu piece was always a quarter of a koban at the same fineness. One Keichō ryō bought 3 to 4 koku of rice: far more than ordinary people handled.',
				cites: [
					doc('jawiki-koban', [
						'額面は金一両。',
						'慶長6年（1601年）に徳川家康が後藤家に命じて鋳造させた慶長小判を嚆矢とし、万延元年（1860年）発行の万延小判まで10種が発行された。',
						'一般的に小判は「金貨」とされ純金のように見えるものが多いが、実際は金銀合金である。',
						'表面の銀を薬品と共に加熱して塩化銀として取り去る処理を施した結果である',
						'甲州金の四進法（両、分、朱）を取り入れたものであった',
						'一分判は、小判の小額貨幣として常に小判と同品位、四分の一の量目でもって本位貨幣的に発行されていた。',
						'例えば慶長小判一両であれば米3～4石を入手する購買力を持っており',
						'庶民には縁遠い存在であった'
					])
				]
			},
			{
				text: 'Apart from the Shōtoku and Kyōhō recoinages, each recoinage lowered its fineness and weight, mostly for the shogunate’s profit. The Keichō koban weighed 4.76 monme at 84.3% to 86.8% gold; the Genroku koban of 1695 was 57.4% gold, and the Genbun koban of 1736 3.5 monme at 65.7%. Because gold and silver were valued so differently abroad, the Man’en koban of 1860 was made very small, 0.88 monme, which set off inflation. Under the Meiji government’s New Currency Act one ryō was made equal to one yen.',
				cites: [
					doc('jawiki-koban', [
						'正徳･享保期を除き、時代ごとに主に出目（改鋳利益）の収得を目的とした品位（金含有率）・量目ともに改悪されることが多かった。',
						'慶長小判（慶長6年（1601年）頃、14,727,055両（推定値）、4.76匁、84.3%→86.8%）',
						'元禄小判（元禄8年（1695年）9月、13,936,220両1分、4.76匁、57.4%）',
						'元文小判（元文元年（1736年）5月、17,435,711両1分、3.5匁、65.7%）',
						'万延小判（万延元年（1860年）2月、666,700両、0.88匁、56.8%）',
						'日本国外での金銀比価が日本国内と大きく異なったため、これを是正するため極端に小型の万延小判に改鋳され、インフレーションを引き起こした。',
						'明治以降新貨条例が施行され、1両は1圓（円）と等価とされ'
					])
				]
			}
		]
	},
	{
		// Japanese Wikipedia's "Chōgin": the silver money the monme counted.
		id: 'X-JPM',
		paragraphs: [
			{
				text: 'The monme was the unit of Edo Japan’s silver money, which passed by weight. Silver was cast as chōgin, bars with no face value and no set weight, about 43 monme (about 160 g) but most of them thirty-odd to forty-odd monme; their value was their weight. Trade was reckoned in kan and monme of silver; the monme was used, not the ryō of the weights, so as not to confuse silver with the gold coins. Only the small mameitagin, of the same fineness, were weighed at each payment: chōgin were made up with them into sealed packets, such as packets of 500 monme. Silver passed mainly in western Japan around Osaka, and in Hokuriku and Tōhoku.',
				cites: [
					doc('jawiki-chogin', [
						'量目（質量）は不定だがおおよそ43匁[3]（約160.4グラム）前後で実際には三十何匁から四十何匁辺り（120-180g程度）が多かった',
						'額面は記載されておらず、量目によって貨幣価値が決まる秤量貨幣である',
						'額面は天秤による量目の実測値で、商取引において銀何貫、銀何匁と表記される銀目取引の通貨単位であった。',
						'小判の通貨単位との混同を避けるため「両」は用いられず「匁」が銀の通貨単位であった。',
						'実際に取引の度に秤量して用いたのは豆板銀（小玉銀）だけであり、丁銀はこれに小玉銀を掛け足して五百目包(1865g)など包銀の形で用いられた',
						'主に大坂を中心とした西日本および北陸、東北と広域に亘って流通した'
					])
				]
			},
			{
				text: 'The Keichō chōgin, cast from 1601 at the Fushimi silver mint, was 80% silver. In 1695 the shogunate lowered its fineness to restore its finances, and the Hōei recoinages went further, to 20% in 1711. The coins of 1714 went back to 80%, but from 1736 (46%) the silver was lowered again and again, to 13% or 14% in 1859. From the Bunsei era, token silver coins counted in gold units made up most of what circulated, and reckoning in silver by weight became nominal. In 1868 the Meiji government abolished reckoning in silver, and chōgin ceased to circulate.',
				cites: [
					doc('jawiki-chogin', [
						'慶長6年7月（1601年）には、伏見銀座から慶長丁銀が鋳造され',
						'慶長丁銀（慶長6年7月（1601年）、1,200,000貫（推定値）、80%）',
						'元禄8年（1695年）には幕府の財政再建の目的で吹替えにより銀品位が下げられた',
						'宝永四ツ宝丁銀（正徳元年8月（1711年）、401,240貫余、20%）',
						'享保丁銀（正徳丁銀）（正徳4年8月（1714年）、331,420貫余、80%）',
						'元文丁銀（元文元年6月（1736年）、525,465貫900匁、46%）',
						'安政丁銀（安政6年12月（1859年）、102,907貫、13%〔ママ〕14%）',
						'文政年間以降はこのような定位貨幣の流通が大半を占めるようになった。一方で丁銀の流通は次第に衰退し銀目取引は藩札および手形で代用されるなど名目化した',
						'慶応4年5月（1868年）に、明治維新政府は銀目廃止令の布令を出し、丁銀は豆板銀と共に流通停止となった'
					])
				]
			}
		]
	},
	{
		// German Wikipedia's article; the English "Florin" is about Florence's coin.
		id: 'X-XRG',
		paragraphs: [
			{
				text: 'The Rhenish gulden (florenus Rheni) was the gold currency of the Rhenish Monetary Union in the late Middle Ages, and its only coin. Trier and Cologne were granted the right to strike gold in 1346 and Mainz in 1354, and from 1354 at the latest the four Rhenish electors struck their own gold coins, still true florins in weight and design: 66 to the Cologne mark, 3.543 g at 23½ carats. On 8 June 1386 the four electors founded the first Rhenish Monetary Union, and the gulden was its common gold coin.',
				cites: [
					doc('dewiki-rheinischer-gulden', [
						'Der Rheinische Gulden (lat.: florenus Rheni) war im Spätmittelalter die regionale Goldwährung im Geltungsbereich des Rheinischen Münzvereins. Das einzige Münznominal dieser Währung war der Rheinische Gulden',
						'Trier erhielt das Privileg am 25. November 1346, Köln am 26. November 1346 und Mainz am 22. Januar 1354.',
						'die Einzelprägungen der vier Kurfürsten gelten, die spätestens ab 1354 begannen. Diese waren nach Gewicht und Gepräge noch echte Florine: 66 von ihnen gingen auf die Kölner Mark von 233,856 g, das Raugewicht betrug also 3,543 g, der Feingehalt von 23½ Karat',
						'Am 8. Juni 1386 gründeten die vier rheinischen Kurfürsten',
						'Der Rheinische Münzverein ließ als gemeinsame Goldmünze den Rheinischen Gulden prägen'
					])
				]
			},
			{
				text: 'With the union its gold was cut to 23 carats, and by 1417, at the same weight, through 22½ carats (1399) and 22 (1409) to 20. From 1420 to 1490 it was to be 19 carats, while the coin grew lighter, from 66 to 68 to the mark. The Diet of Worms in 1495 took over 71⅓ to the mark at 18½ carats (2.527 g of gold), and in 1559 the standard became 72 to the mark (2.504 g). The coins themselves were often worse: at an assay held in Nuremberg in 1551 the worst German gulden were only 15 carats fine.',
				cites: [
					doc('dewiki-rheinischer-gulden', [
						'Aber schon mit Gründung des Münzvereines wurde der Feingehalt auf 23 Karat reduziert',
						'bis 1417 blieb zumindest das Raugewicht konstant, der Goldanteil wurde jedoch über 22½ Karat 1399 (= 3,322 g), 22 Karat 1409 (= 3,248 g) bis auf 20 Karat (= 2,952 g) abgesenkt.',
						'Von 1420 bis 1490 sollte der Feingehalt 19 Karat betragen, allerdings wurde das Raugewicht nach und nach verringert, von 66 Stück pro Gewichtsmark auf 68',
						'Auf dem Reichstags zu Worms 1495 wurden die von den rheinischen Kurfürsten 1490 festgelegten Werte übernommen: Aufzahl 71⅓ auf die raue Mark (= 3,278 g) und Feingehalt 18½ Karat (= 2,527 g).',
						'1559 schließlich wurde der Münzfuß auf den Wert von 72 auf die raue Mark verschlechtert (= 3,248 g Gesamtgewicht), was bei gleichbleibenden 18½ Karat nur noch einen Goldgehalt von 2,504 g ergab.',
						'Die schlechtesten deutschen Gulden waren nur 15 Karat fein'
					])
				]
			},
			{
				text: 'The union’s gold gulden were accepted everywhere as a trade coin and used as a money of account into the seventeenth century. Many regional currencies of the Holy Roman Empire were based on it, and silver coins were valued in it: in Brandenburg in 1426 three good Rhenish gulden were reckoned to a shock (60) of groschen.',
				cites: [
					doc('dewiki-rheinischer-gulden', [
						'Die Goldgulden des Rheinischen Münzvereines wurden überall als Handelsmünze akzeptiert und bis ins 17. Jahrhundert als Rechnungsmünze verwendet.',
						'Der Rheinische Gulden war die Grundlage für viele regionale Währungen im gesamten Heiligen Römischen Reich',
						'„drey gute rheinische gulden für ein schock groschen“',
						'1426, Mark Brandenburg: 3 Gulden = 1 Schock (60 Stück) Groschen'
					])
				]
			}
		]
	},
	{
		id: 'X-XFD',
		paragraphs: [
			{
				text: 'The denier was the Franks’ silver penny. It had been the main coin of Neustria, Aquitaine and Provence since the 670s. The first Merovingian deniers weighed 1.35 g in theory, 240 to the pound, and from 675 to 750 their silver varied from 40% to 100%.',
				cites: [
					DEVROEY(181, [
						'Il était devenu la monnaie prédominante en Neustrie, en Aquitaine et en Provence depuis les années 670',
						'Les premiers deniers mérovingiens ont une masse théorique de 1,35 g, soit une taille de 240 deniers à la livre.',
						'Pour la période de frappe des deniers mérovingiens de 675 à 750, les titres d’argent varient de 40 à 100%.'
					])
				]
			},
			{
				text: 'When Pepin III became king, in the middle of the eighth century, he replaced the small Merovingian deniers, irregular in make and weight, with heavier coins bearing his name and title. The capitulary of Vernon (751–755) set 264 deniers to the pound (about 1.24 g each), and from his reign the mints struck the denier and the half denier (obole). The money of account built on the denier, 12 deniers to the sou and 20 sous to the pound, lasted until the twentieth century. Charlemagne’s reform of 793–94 raised the denier to 1.7 g.',
				cites: [
					DEVROEY(181, [
						'dès l’accession au trône de Pépin III qui remplaça les petits deniers d’argent mérovingiens de facture et de poids irréguliers',
						'renvoyant au nom et au titre du nouveau roi',
						'monnaie de compte basée sur le denier qui allait perdurer jusqu’au xxe siècle'
					]),
					DEVROEY(182, [
						'Le capitulaire de Vernon (751-755) détermina le montant des frais de frappe à un sou',
						'(1 denier = c. 1,24 g)',
						'Dès le règne de Pépin III, la frappe incluait deux dénominations en Francia',
						'le denier et le demi-denier (obole)'
					]),
					DEVROEY(183, '793/4 denier réformé 1,7 g')
				]
			},
			{
				text: 'Assays of the Cabinet des Médailles’ deniers give an average of 92.0% silver for Pepin III’s, 88.1% to 96.1% for Charlemagne’s and 83.8% to 93.3% for Louis the Pious’s. Under Charles the Bald it fell to 66.6% (840–864), until the Edict of Pîtres (864): its new deniers returned to the weight (1.7 g) of Charlemagne’s heavy deniers, and those of 864–877 average 94.2% silver.',
				cites: [
					DEVROEY(188, [
						'Analyse des deniers du Cabinet des Médailles (BnF)',
						'Pépin III 751-768 92,0',
						'cl. 2 770-793/4 88,1',
						'cl. 4 812-814 96,1',
						'cl. 2 818-822 93,3',
						'cl. 3 822-840 83,8',
						'Charles le Chauve pér. 1 840-864 66,6',
						'pér. 2 864-877 94,2'
					]),
					DEVROEY(203, [
						'Les nouveaux deniers reprennent la masse (1,7 g)',
						'des deniers lourds de Charle'
					])
				]
			}
		]
	},
	{
		// Pamuk's text layer garbles "akçe" and dashes, so the quotes stop short of them.
		id: 'X-OTA',
		paragraphs: [
			{
				text: 'The akçe was the Ottomans’ small silver coin. They began to strike coins in the name of Orhan Bey in 1326. Until they minted gold in the last quarter of the fifteenth century, their coinage was the small silver akçe and the copper mangır, and the akçe was the basic unit of account. Western sources call it the asper.',
				cites: [
					PAMUK(30, 'the Ottomans began to strike coins in the name of Orhan Bey in 1326 (727 H)'),
					PAMUK(34, [
						'Until the minting of gold coins in the last quarter of the',
						'Ottoman coinage consisted of the small silver',
						'Western sources also refer to it as asper'
					])
				]
			},
			{
				text: 'Mehmed II debased it to raise revenue for the treasury: its silver fell from about 1.15 g in 1326 to 0.75 g in 1481. From 1481 to 1585 its weight and silver were unchanged but for a small debasement of 7 percent in 1566. The debasement of 1585–86 cut its silver by 44 percent, and Ottoman prices more than doubled. From the 1580s to the 1640s frequent debasements and swings in its value led the mints of the Balkans and Anatolia to stop, and the akçe became an invisible unit of account, while payments were often made in European coins.',
				cites: [
					PAMUK(
						51,
						'The most basic reason for the periodic use of debasements by Mehmed II was to raise revenue for the central treasury.'
					),
					PAMUK(46, ['1326 265 1.15', '1481 410 0.75']),
					PAMUK(
						58,
						'From 1481 until 1585, its weight and silver content remained unchanged except for the relatively small debasement of 7 percent undertaken in 1566.'
					),
					PAMUK(96, 'underwent a major debasement of 44 percent in'),
					PAMUK(68, 'when Ottoman prices more than doubled'),
					PAMUK(19, [
						'From the 1580s until the 1640s, however, was an unusually turbulent period with frequent debasements and major',
						'which eventually led to the cessation of mint activity in the Balkans and Anatolia.',
						'was reduced to an invisible unit of account while actual exchanges were often undertaken with European coinage.'
					])
				]
			},
			{
				text: 'In 1687 the akçe was given up as the coinage’s unit, and coins were struck on the kuruş’s system; no coin was struck as an akçe after that, and it became a unit used only in accounts.',
				cites: [AKCE_LIFE]
			}
		]
	},
	{
		id: 'X-XBT',
		paragraphs: [
			{
				text: 'The stavraton was the Byzantine Empire’s silver coin from about 1367. Rather than go on with a debased gold hyperpyron, the empire gave up gold altogether for a heavy silver coinage. A silver coin worth even a debased hyperpyron would have weighed some 18 g, so the stavraton was worth half a hyperpyron, with fractions of a half and an eighth; there was no quarter, as the Venetian silver grosso of nearly that weight still circulated widely in the empire.',
				cites: [
					DOC5(11, [
						'abandon a coinage in gold altogether and introduce a heavy silver coinage to take its place',
						'A silver coin equal in value to even a debased hyperpyron would have had to weigh some 18 g',
						'Instead a coin known as a stavraton was struck having the value of a half hyperpyron',
						'but there was no quarter, for this would have weighed ca. 2 g and the Venetian silver grosso of nearly this weight still circulated widely in the em'
					]),
					DOC5(
						42,
						'the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367'
					)
				]
			},
			{
				text: 'It weighed about 8.5 g at first, most of the coins 91% to 95.5% silver. Under Manuel II its weight was reduced to about 7.2 g, and John VIII’s (1425–48) were about 7.09 g at 90.4% silver. It was of high-quality silver, but crudely made. It was struck until the empire’s end: the first coin of Constantine XI to be found was a half stavraton.',
				cites: [
					DOC5(42, 'the stavraton of ca. 8.5 g'),
					DOC5(46, 'The majority of them fall between 910/1,000 and 955/1,000'),
					DOC5(214, 'The weight of the stavraton was reduced to ca. 7.2 g'),
					DOC5(230, ['indicating a mode of 7.09 g', '90.4% Ag (8 specimens)']),
					DOC5(16, 'the coinage of John VIII (1425-48)'),
					DOC5(11, [
						'The stavraton had the virtue of being a coin of high-quality silver',
						'remained crude and feeble in the extreme'
					]),
					DOC5(236, 'The first coin of Constantine XI to be discovered was a half stavraton')
				]
			}
		]
	},
	{
		// No article on Merovingian gold as such: "Tremissis" is a neighbour's (R-079, 2026-12-14).
		id: 'X-XMS',
		paragraphs: [
			{
				text: 'The Merovingian kings went on striking gold in Provence, at Marseille and Arles, in the names of the Byzantine emperors Justin II, Tiberius, Maurice, Phocas and Heraclius. After 613, when Chlothar II reunited the Merovingian kingdoms, the same types were struck in the kings’ own names; the moneyer Eligius (Saint Eloi) is named on them until about 640. Gold striking stopped about 675.',
				cites: [
					MERO(179, [
						'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins Justin II, Tibère, Maurice, Phocas et Héraclius.',
						'Après 613, au moment où le roi Clotaire II réunifie l’ensemble des royaumes mérovingiens, les fabrications continuent avec les mêmes types, mais cette fois-ci aux noms des rois mérovingiens.',
						'Eligius d’abord, pour un bref moment jusque vers 640',
						'jusqu’à l’arrêt des frappes d’or vers 675'
					])
				]
			},
			{
				text: 'The coins in the emperors’ names held about 95% gold. Chlothar II’s held about 4 points less, and Dagobert’s (629–639) about 4 points less again; then the gold fell quickly and varied more from coin to coin. Around 640 a coin of Clovis II from Arles held 73.4% gold. In the hoards the coins average about 90% gold at Escharen (a little before 600), 85% at Sutton Hoo (625), 80% at Nietap (about 630–635), 62% at Crondall (about 650) and 38–39% at Séviac (a little before 670).',
				cites: [
					MERO(177, [
						'La moyenne et la médiane des titres se situent autour de 90 % à Escharen, trésor daté d’un peu avant 600',
						'Elles sont autour de 85 % à Sutton Hoo'
					]),
					MERO(179, [
						'daté de 625 par J. Lafaurie et J. Kent, de 80 % à Nietap, vers 630-635, de 62 % à Crondall, daté vers 650',
						'moyenne et médiane se situent autour de 38-39% pour un trésor daté de peu avant 670',
						'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 %',
						'On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 % et à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639), puis une plongée rapide du titre, doublée d’une augmentation de la dispersion des valeurs.'
					]),
					MERO(
						181,
						'L’analyse d’une pièce d’Arles au nom de Clovis II et d’Éloi (vers 639-641) donne un titre de 73,4 %'
					)
				]
			}
		]
	}
];

export const HISTORY_CITES = HISTORIES.flatMap((h) =>
	h.paragraphs.flatMap((p, i) =>
		p.cites.map((cite) => ({ label: `HISTORIES.${h.id} ¶${i + 1}`, cite }))
	)
);

/** One reference per work: a book's pages together ("pp. 177, 179"), in the order first cited. */
export function merged(cites: Citation[]): { citation: string; url: string }[] {
	const works = new Map<string, { citation: string; url: string; pages: number[] }>();
	for (const c of cites) {
		const key = c.book ?? c.url;
		const work = c.book ? c.citation.replace(/, p\. \d+$/, '') : c.citation;
		const w = works.get(key) ?? { citation: work, url: c.url, pages: [] };
		if (c.page !== undefined && !w.pages.includes(c.page)) w.pages.push(c.page);
		works.set(key, w);
	}
	return [...works.values()].map((w) => ({
		citation: w.pages.length
			? `${w.citation}, ${w.pages.length > 1 ? 'pp.' : 'p.'} ${w.pages.join(', ')}`
			: w.citation,
		url: w.url
	}));
}

/** For the details file. */
export function historiesByCurrency(): Record<CurrencyId, CurrencyHistory> {
	return Object.fromEntries(
		HISTORIES.map((h) => [
			h.id,
			{
				paragraphs: h.paragraphs.map((p) => ({
					text: p.text,
					sources: merged(p.cites)
				}))
			}
		])
	);
}
