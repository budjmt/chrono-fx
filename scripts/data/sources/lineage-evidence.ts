/**
 * What followed what, with the evidence (R-203, 2027-01-02): links between currencies of one place, each
 * with the money that came between and the source that says so. All are shown and none converts
 * (`informational`). A note gives the rate a source states, or says that the ratio compares two values.
 * They took the place of R-199's links, whose notes went by what the catalogue held.
 */
import { book, doc, read, wiki } from '../cite.js';
import type { GapLink } from './lineage-gaps.js';

export const EVIDENCE_LINKS: GapLink[] = [
	{
		from: 'X-OTL',
		to: 'X-RSN',
		date: '1868',
		ratio: 0.05,
		tier: 'D',
		note: 'Serbia reckoned in the Ottoman groš, but paid mostly in Austrian and other foreign coin. Its own copper coins of 1868 began the change; the silver dinar, of 100 tax paras, followed in 1875. The tax groš had 40 of them, and was worth two market groš. At 100 market groš to the lira, a dinar was a twentieth of one (derived).',
		cites: [
			read(
				'Gnjatović, D. (2007). The Introduction of a Limping Gold Standard in the Principality of Serbia. Balcanica 38, p. 92',
				'https://balcanica.rs/index.php/journal/article/download/382/365',
				'Kuruş, known in Serbia under the name groš (Lat. grossus) and divided into 40 paras, was primarily used as a unit of account, while Austrian silver coins were mostly used in transactions.'
			),
			read(
				'Gnjatović, D. (2007). The Introduction of a Limping Gold Standard in the Principality of Serbia. Balcanica 38, p. 95',
				'https://balcanica.rs/index.php/journal/article/download/382/365',
				'market groš and tax groš, the ratio between them being 2:1. The market groš was divided into 20 tax paras, and the tax groš into 40 tax paras.'
			),
			read(
				'Gnjatović, D. (2007). The Introduction of a Limping Gold Standard in the Principality of Serbia. Balcanica 38, p. 101',
				'https://balcanica.rs/index.php/journal/article/download/382/365',
				'The dinar was divided into 100 tax paras.'
			),
			read(
				'National Bank of Serbia, “History of money in Serbia”',
				'https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/',
				'These first copper coins were succeeded by silver coins in 1875, when the dinar as the national monetary unit was re-introduced.'
			)
		]
	},
	{
		from: 'X-OTL',
		to: 'BGO',
		date: '1880',
		ratio: 0.05,
		tier: 'C',
		note: 'After 1878 Bulgaria used mostly silver coin, chiefly Russian roubles, and the state kept accounts in French francs. The lev was created by law in 1880, equal to the franc. The Ottoman groš passed at 20 stotinki and the lira at 20 leva. That makes a lev a twentieth of a lira (derived). By gold the lira was worth about 22.8 leva.',
		cites: [
			read(
				'Wikipedia (Bulgarian), “Български лев”',
				'https://bg.wikipedia.org/wiki/%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B8_%D0%BB%D0%B5%D0%B2',
				[
					'Една османска лира е била 100 гроша и приравнена към 20 лева.',
					'Основната част от тях са сребърни руски рубли, навлезли масово в страната по време на войната',
					'Левът има стойност, равна на тази на френския франк.'
				]
			)
		]
	},
	{
		from: 'X-NLL',
		to: 'X-ROW',
		date: '1774',
		ratio: 0.0451,
		tier: 'E',
		regional: true,
		note: 'The leu takes its name from the Dutch lion dollar, which circulated in Wallachia and Moldavia until the first half of the 18th century. As it grew scarce, people went on pricing in “lei”, a unit of account of 40 parale, paid in other coins. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1659 with the newer one’s in 1774 (derived).',
		cites: [
			read('Wikipedia (Romanian), “Taler-leu”', 'https://ro.wikipedia.org/wiki/Taler-leu', [
				'Înlocuirea vechilor lei nu s-a putut face decât treptat, iar obiceiul de a raporta toate prețurile la o unitate de valoare denumită leu a persistat.',
				'În modul acesta leul a devenit o monedă de calcul divizată în 40 de parale',
				'din prima jumătate a secolului al XVIII-lea precizează caracterul real al monedei prin expresia leu bătut'
			]),
			read(
				'Jurnalul, interview with an adviser of the National Bank of Romania on the history of the leu',
				'https://jurnalul.ro/special-jurnalul/interviuri/istoria-leu-moneda-nationala-romania-943787.html',
				'plățile se calculau în lei și se achitau în monedele străine care circulau atunci pe teritoriul Principatelor Române'
			)
		]
	},
	{
		from: 'X-XAD',
		to: 'X-EGF',
		date: '0969',
		ratio: 1,
		tier: 'C',
		note: 'The Fatimids’ first caliph put his own name on the dinar in North Africa in 910. In Egypt and Syria their dinars followed the Abbasid ones after the conquest of 969. The Fatimids kept the same weight and, at first, the same design. The Ayyubid and Mamluk dinars came after theirs.',
		cites: [
			wiki(
				'Fatimid coinage',
				'When Abdallah al-Mahdi assumed the throne in 910, he put his name and claimed titles on the coins'
			),
			book(
				'album-2011',
				95,
				'the Fatimids attempted to maintain the canonical weight of about 4.26g for the full dinar'
			),
			doc('enwiki-fatimid-coinage', [
				'during the Fatimid conquest of Egypt in 969',
				'Otherwise his coins were identical to the contemporary Abbasid ones'
			])
		]
	},
	{
		from: 'X-XAH',
		to: 'X-XIK',
		date: '1297',
		ratio: 9.21,
		tier: 'D',
		note: 'In Iraq and Iran the Mongol Il-khans’ dirhams followed the caliphs’. Silver had been struck again at Baghdad from 1231–32 and at Tabriz by 1244–45. Ghazan’s reform of 1296–97 set a heavier dirham, and a dinar of six. Six dirhams of 4.30 g against the older one of 2.80 g make about 9.2 to the new dinar (derived).',
		cites: [
			book('iranica-dirham', 3, [
				'In the late 12th century, silver coinage resumed in Syria and Anatolia, and in 629/1231-32 at Baghdad. By 642/1244-45, the Mongols initiated silver dirham coinage at their Persian capital, Tabrīz.',
				'In the new system, the weight of the dirham was set at that of the meṯqāl, about 4.30 grams, and the dinar, formerly a gold coin of 4.25 grams, was defined as six silver dirhams.'
			]),
			book(
				'album-2011',
				59,
				'AR dirham, Madinat al-Salam & Irbil, same standard as the previous reign (about 2.80g)'
			)
		]
	},
	{
		from: 'X-XAK',
		to: 'X-ESM',
		date: '1269',
		ratio: 0.0687,
		tier: 'D',
		regional: true,
		note: 'Castile had copied the Almoravid gold dinar while the Almohads ruled the south: Alfonso VIII struck morabetinos at Toledo from 1173. The maravedí became a silver coin under Alfonso X (1252–84). Granada kept Islamic coinage until 1492. A regional successor. The ratio compares the dinar’s gold with the maravedí’s silver at its first point (1312), at a gold–silver ratio of about 10.7 to 1 for 1269 (derived).',
		cites: [
			read(
				'Wikipedia (Spanish), “Morabetino”',
				'https://es.wikipedia.org/wiki/Morabetino',
				'el rey castellano empezó a emitir en Toledo, entre 1173 y 1218, los morabetinos alfonsinos'
			),
			wiki('Maravedí', [
				'In the 12th century, it was copied by the Christian rulers',
				'eventually becoming a silver coin under Alfonso X of Castile (1252–1284)'
			]),
			book('album-2011', 73, 'survived until the final expulsion')
		]
	},
	{
		from: 'X-XCB',
		to: 'X-EGM',
		date: '1291',
		ratio: 1.8222,
		tier: 'D',
		regional: true,
		note: 'The kingdom’s gold, the “dinar suri”, was also the main gold coin of Muslim Syria “until the Mongol wars and the establishment of the Mamluk sultanate”. Mamluk coin spread with Mamluk rule, which reached the whole coast with Acre in 1291. A regional successor. The ratio is the two coins’ gold for 1270 (derived).',
		cites: [
			read(
				'Heidemann, S. (2009). Economic growth and currency in Ayyubid Palestine. In Ayyubid Jerusalem. London',
				'https://www.aai.uni-hamburg.de/voror/personen/heidemann/medien/heidemann-jerusalem-2009-economic-growth.pdf',
				'the production of the dinar suri (pl. 13. 3) within the Kingdom of Jerusalem. It was to remain the predominant gold coin in Ayyubid Syria until the Mongol wars and the establishment of the Mamluk sultanate.'
			),
			wiki('Mamluk Sultanate', [
				'In 1291, Khalil captured Acre, the last major Crusader stronghold in Palestine and Mamluk rule consequently extended across all of Syria.',
				'The Mamluks used the same currency system as the Ayyubids, consisting of gold dinars, silver dirhams and copper fulus'
			])
		]
	},
	{
		from: 'X-RUS',
		to: 'X-RUE',
		date: '1920-02',
		ratio: 0.2461,
		tier: 'D',
		note: 'West of Lake Baikal the Soviet authorities annulled the Siberian notes in February 1920, with no compensation. Soviet paper roubles took their place, and were printed at Irkutsk too. They were the older rouble’s line, which the rouble of 1922 replaced. No source gives a rate between the two: the ratio is their values in 1920 (derived).',
		cites: [
			doc(
				'pogrebetsky-1924',
				'постановлением советской власти они в феврале 1920 года бы- ли аннулированы, без какой-либо компенсации держателей'
			),
			read(
				'Shakherov, V. P. (2020). The Participation of Prisoners of War of the First World War in the Issuing Activities of the Siberian Governments in 1919–1921 (abstract). Bulletin of Irkutsk State University, History, 31, 13–23',
				'https://izvestiahist.isu.ru/en/article?id=551',
				'the release of paper money for the needs of the Soviet government in Siberia'
			),
			read(
				'Wikipedia (Russian), “Сибирский рубль”',
				'https://ru.wikipedia.org/wiki/%D0%A1%D0%B8%D0%B1%D0%B8%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D1%80%D1%83%D0%B1%D0%BB%D1%8C',
				'Все виды сибирских денег на территории Советской Сибири были аннулированы и изъяты в период с сентября 1919 по февраль 1920 гг.'
			)
		]
	},
	{
		from: 'X-AMT',
		to: 'X-EGM',
		date: '1375',
		ratio: 51.46,
		tier: 'E',
		regional: true,
		note: 'Mamluk and Seljuk coins already circulated in Cilicia beside the kingdom’s own. Armenian coinage stopped when the Mamluks took the kingdom in 1375, whose coin was already in use there. The Ottomans became overlords only in 1517. A regional successor: no source gives a rate between the two. The ratio is their values in 1375 (derived).',
		cites: [
			read(
				'PanARMENIAN.Net, “From the history of Armenian coins. Cross as symbol of Christianity in Kingdom of Cilicia”',
				'https://www.panarmenian.net/eng/details/171375/',
				[
					'Seljuk and Mamluk coins were also in circulation.',
					'After the Kingdom of Cilicia was conquered by Mamluks, the Armenian coinage stopped for a long period of time.'
				]
			),
			wiki('Ramadanid Emirate', 'from 1517, a protectorate of the Ottoman Empire')
		]
	},
	{
		from: 'X-XTA',
		to: 'X-OTA',
		date: '1461',
		ratio: 2.5,
		tier: 'D',
		note: 'Both coins were known together before the Ottomans took Trebizond in 1461. In the 1430s its aspers were reckoned at 30 to 40 to the hyperpyron, and Ottoman akçes at 14. That made an akçe worth 2 to 3 aspers (derived).',
		cites: [
			book('grierson-doc5-1999', 38, [
				'in the 1430s they were reckoned between 30 and 40 to the hyperpyron',
				'they were reckoned 14 to the hyperpyron instead of 16'
			]),
			wiki(
				'Empire of Trebizond',
				'Trebizond lasted until 1461, when the Ottoman sultan Mehmed II conquered it after a month-long siege'
			)
		]
	},
	{
		from: 'X-XAD',
		to: 'X-XIK',
		date: '1297',
		ratio: 0.2977,
		tier: 'D',
		regional: true,
		note: 'Gold of the caliphs was struck at Baghdad until 1258. Under the first Mongol rulers Iran had little coinage of its own. Ghazan’s reform of 1296 then made the dinar a unit of account of six silver dirhams; gold coins were called mithqals. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1258 with the newer one’s in 1297 (derived).',
		cites: [
			book(
				'iranica-dinar',
				4,
				'The dinar was the basic monetary unit, defined as the equivalent of six silver dirhams, each of 4.30 grams. It was a unit of account, not an actual coin.'
			),
			book(
				'iranica-dinar',
				3,
				'under his Mongol successors there was virtually no Persian coinage for most of the 13th century'
			),
			book('album-2011', 59, 'AV dinar, Madinat al-Salam only')
		]
	},
	{
		from: 'X-XDH',
		to: 'X-XCO',
		date: '0772',
		ratio: 0.899,
		tier: 'D',
		regional: true,
		note: 'Al-Andalus struck Umayyad-type dirhams for a few years after the dynasty fell in the east in 750. The Umayyads of Spain took the type up again in AH 148 (765–66) and kept it until AH 285. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 750 CE with the newer one’s in 772 CE (derived).',
		cites: [
			book(
				'album-2011',
				40,
				'The mints of al-Andalus and Ifriqiya continued to strike the Umayyad type for a few years after the demise of Marwan II in 132. The traditional Umayyad dirham was resumed in 148 at al-Andalus under the Umayyads of Spain, where it remained in use until 285'
			)
		]
	},
	{
		from: 'X-XAK',
		to: 'X-XHF',
		date: '1269',
		ratio: 2.099,
		tier: 'D',
		regional: true,
		note: 'The Almohad lands in North Africa were divided between the Hafsids, Ziyanids and Marinids. All three struck mainly gold, “to the same standard as the Muwahhidun”, that is, the Almohads. A regional successor: no source gives a rate between the two. The ratio compares their values in 1249 (derived).',
		cites: [
			book('album-2011', 82, [
				'The Almohad North African lands were subsequently divided between three kingdoms',
				'All three struck primarily gold, to the same standard as the Muwahhidun.'
			])
		]
	},
	{
		from: 'X-XHF',
		to: 'X-MAM',
		date: '1672',
		ratio: 0.6595,
		tier: 'D',
		regional: true,
		note: 'After the Marinids, the Wattasids and then the Saadians (1545–1659) struck coin, the Saadians gold from the Sudan. Gold then lapsed until Moulay Ismail (1672–1727), who also brought in the mithqal, of ten silver dirhams. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1488 with the newer one’s in 1690 (derived).',
		cites: [
			read(
				'Bank Al-Maghrib Museum, “The Cherifian Empires”',
				'https://www.bkam.ma/museum/The-history-of-currency/The-cherifian-empires',
				[
					'Under the reign of Moulay Ismail (1672-1727), gold, which had no longer been used in coinage since the last Saadians, reappeared',
					'The standard dirham was introduced as well as its tenfold equivalent, the Mithqal.',
					'the Saadians (1545-1659)'
				]
			),
			book(
				'album-2011',
				87,
				'Their coinage consists of a few extremely rare gold coins and some square silver dirhams'
			)
		]
	},
	{
		from: 'X-XHF',
		to: 'X-TNR',
		date: '1847',
		ratio: 0.05641,
		tier: 'D',
		regional: true,
		note: 'Ottoman rule at Tunis was continuous from 1574. The small silver nasri of Hafsid times stayed the everyday coin, beside gold sultanis. A Tunisian riyal of account arose in the 1630s, was struck from 1714, and was reformed in 1847. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1488 with the newer one’s in 1855 (derived).',
		cites: [
			book('pamuk-2000', 109, [
				'continuous Ottoman rule in Tunis began in 1574',
				'remained the leading coin in Tunis for daily transactions',
				'which continued to be minted during the Hafsid period'
			]),
			book('pamuk-2000', 110, [
				'Beginning in the 1630s there also emerged a Tunisian unit of account, called the Tunisian riyal which was linked to the Spanish piaster at par.',
				'The sultani exchanged for 80 nasris'
			]),
			book('pamuk-2000', 179, 'established a new unit called the riyal'),
			book(
				'pamuk-2000',
				182,
				'With the coinage reform of 1847, the Tunisian currency moved to the bimetallic system'
			)
		]
	},
	{
		from: 'X-XHF',
		to: 'X-DZB',
		date: '1822',
		ratio: 0.1677,
		tier: 'D',
		regional: true,
		note: 'Algiers struck Ottoman gold sultanis from the 1520s. In the early 17th century Spanish dollars became the main means of exchange. The silver budju came in the later 18th century; in the 1820s a sultani was worth 4.5 budjus. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1488 with the newer one’s in 1822 (derived).',
		cites: [
			book(
				'pamuk-2000',
				108,
				'Gold sultanis began to be minted in Algiers in the 1520s soon after the Turkish corsairs obtained control of the city.'
			),
			book(
				'pamuk-2000',
				109,
				'emerged as the leading means of exchange in Algeria during the early part of the seventeenth century'
			),
			book('pamuk-2000', 183, [
				'budju or riyal budju began to be issued in the second half of the century',
				'One gold sultani exchanged for 4.5 budjus and one budju exchanged for 1.85 French francs.'
			])
		]
	},
	{
		from: 'X-XAH',
		to: 'X-YER',
		date: '1236',
		ratio: 0.6219,
		tier: 'D',
		regional: true,
		note: 'Fine silver dirhams returned to Yemen under the Mahdids at Zabid in 1163, then under the Ayyubids. The first Rasulid sultan struck in Ayyubid style before using his own name. His dirham was five-eighths of a qafla, close to the old canonical dirham. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 999 CE with the newer one’s in 1236 (derived).',
		cites: [
			book('album-2011', 123, [
				'Rasulid coinage consists principally of silver dirhams to a standard of about 1.85g, described in contemporary sources as 5/8 of a qafla.',
				'thus approximately the same as the canonical Umayyad dirham',
				'was in fact struck under the authority of the first Rasulid ruler, al-Mansur ‘Umar'
			]),
			book(
				'album-2011',
				13,
				'It was not until 558/1163 that fine silver dirhams were once again manufactured in the traditional Middle East, commencing in the Yemen at Zabid under the Mahdids'
			)
		]
	},
	{
		from: 'X-YER',
		to: 'X-ATT',
		date: '1770',
		ratio: 14.04,
		tier: 'D',
		regional: true,
		note: 'After the Rasulids, old Mamluk and then Ottoman silver was the main coin in Yemen, beside the Zaydi imams’ own. The Maria Theresa thaler was used from about 1770 and became the basis of Yemeni money. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1347 with the newer one’s in 1745 (derived).',
		cites: [
			book('album-2011', 125, [
				'Yemen was supplied with massive quantities of Mamluk silver dirhams from Syria',
				'most of the circulating silver coins in the Yemen consisted of old Mamluk silver together with Ottoman silver',
				'The Maria Theresa thaler was used from about 1770 until at least the 1940s.'
			]),
			book(
				'album-2011',
				126,
				'an imported Austrian silver coin that became the de facto basis of Yemeni currency'
			)
		]
	},
	{
		from: 'X-NGK',
		to: 'X-ATT',
		date: '1849',
		ratio: 290,
		tier: 'D',
		note: 'In Barth’s time cowries and the Austrian thaler were supplanting the strips in Bornu. Sheikh Omar had brought in the thaler, with cowries as its small change. At 4 strips to the rotl and 45 to 100 rotls to the thaler in 1851, a thaler was 180 to 400 strips; the ratio is the middle (derived).',
		cites: [
			read(
				'Barth, H. (1857). Travels and Discoveries in North and Central Africa, vol. 2. London: Longman (Project Gutenberg ebook 76317), p. 311',
				'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm',
				[
					'have lately begun to be supplanted by the cowries',
					'the relation of the rotl and the Austrian dollar [79] , which is pretty well current in Bórnu',
					'four gábagá, or two-and-thirty kúngona, to one rotl'
				]
			),
			doc(
				'nachtigal-1889-3',
				"welchen der Scheich ' Omar für den Verkehr durch Ein- führung des Maria -Theresia -Thalers geschaffen hatte"
			)
		]
	},
	{
		from: 'X-TDT',
		to: 'X-ATT',
		date: '1873',
		ratio: 8,
		tier: 'C',
		note: 'At Abeche in 1873 a Maria Theresa thaler bought eight strips, and sold for barely six on the market. Imported calico did the thaler’s work in most purchases. France took Abeche in 1909; when the franc displaced the thaler is not settled.',
		cites: [
			doc('nachtigal-1889-3', [
				"von den Teqaqi gingen zur Zeit meines Aufenthalts 12 auf die Maqta' Tromba und 8 auf den Thaler.",
				"obgleich in Abesche die Maqta' Tromba den Thaler ersetzte"
			]),
			doc('nachtigal-1889-3', 'wenn er auf dem Markte ausgeboten wurde, kaum mehr als 6 Teqäqi'),
			wiki('Wadai Sultanate', 'in 1909 they took Abéché')
		]
	},
	{
		from: 'X-AOZ',
		to: 'X-AOM',
		date: '1782',
		ratio: 20,
		tier: 'C',
		note: 'At Luanda, Portuguese coin was scarce in the 17th century, and mats, cotton cloth and shells were used. Kongo itself turned to raffia cloth in 1651. In the 18th century a hundred thousand good shells were reckoned at 5,000 réis.',
		cites: [
			read(
				'Dartevelle, E. (1953). Les “N’zimbu”, monnaie du Royaume de Congo. Bulletin de la Société royale belge d’anthropologie et de préhistoire 64, p. 110',
				'https://biblio.naturalsciences.be/associated_publications/anthropologica-prehistorica/bulletin-de-la-societe-royale-belge-d-anthropologie-et-de-prehistoire/ap-064-1953-memoires/ap-64_p99-p120.pdf',
				'100.000 zi,mbos, 5 $ 000 reis'
			),
			read(
				'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 167',
				'https://archive.org/details/in.ernet.dli.2015.190322',
				'They observed that very little minted money passed in Loanda; instead, mats, cotton cloth and slaves were used as currencies.'
			),
			wiki(
				'Kingdom of Kongo',
				"to the Portuguese in 1651, he switched the kingdom's currency to raffia cloth"
			)
		]
	},
	{
		from: 'X-UGC',
		to: 'X-KER',
		date: '1906',
		ratio: 901.6,
		tier: 'C',
		regional: true,
		note: 'Coin took the place of cowries as the Uganda railway was built. Taxes could no longer be paid in shells after 31 March 1901. Indian rupees came first; the East African rupee followed them in 1906. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1905 with the newer one’s in 1906 (derived).',
		cites: [
			read(
				'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 134',
				'https://archive.org/details/in.ernet.dli.2015.190322',
				[
					'coins gradually took the place of cowries',
					'After 31st March, 1901, cowries ceased to be acceptable in payment of taxes.',
					'In 1896, cowries were exchanged for about 200 to the rupee, but by 1901 the exchange rate rose to 800.'
				]
			)
		]
	},
	{
		from: 'X-XDF',
		to: 'X-EGQ',
		date: '1876',
		ratio: 0.2227,
		tier: 'D',
		regional: true,
		note: 'Darfur came under Egyptian rule in 1874, but cloth went on as money: in 1877 Gordon wrote that the money there was cloth, and he tried to spread the use of coins. Egyptian coin came beside it and did not simply replace it. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1811 with the newer one’s in 1876 (derived).',
		cites: [
			read(
				'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 122',
				'https://archive.org/details/in.ernet.dli.2015.190322',
				[
					'the money of Darfur was cloth, certain pieces having certain values',
					'Gordon himself made an effort to popularize the use of coins'
				]
			),
			wiki(
				'Sultanate of Darfur',
				'who conquered Darfur in 1874. A decade later, the Mahdist rebellion expelled the Turco-Egyptians'
			)
		]
	},
	{
		from: 'X-SDM',
		to: 'EGP',
		date: '1898',
		ratio: 56.19,
		tier: 'D',
		note: 'The Mahdi’s and the Khalifa’s coins had circulated beside Egyptian money. The Mahdist state fell in 1898, and Egypt’s pound was the money of the Anglo-Egyptian Sudan until 1956. The ratio is their values in 1898 (derived).',
		cites: [
			wiki('Sudanese pound', [
				'both issued coins which circulated alongside the Egyptian currency',
				'a distinct Sudanese currency (the Sudanese pound) was created, replacing the Egyptian pound at par'
			]),
			wiki('Anglo-Egyptian Sudan', 'which overthrew the Mahdist State in 1898')
		]
	},
	{
		from: 'X-USG',
		to: 'X-USR',
		date: '2004',
		ratio: 3.111,
		tier: 'E',
		regional: true,
		note: 'Smoking bans ended cigarettes as money in federal prisons, between 2004 and 2006 by different accounts. Prisoners turned to food from the prison shop, mackerel above all, and from 2007 to stamps. Other prisons changed at other times. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1977 with the newer one’s in 2004 (derived).',
		cites: [
			read(
				'The Wall Street Journal, “Mackerel Economics in Prison Leads to Appreciation for Oily Fillets”, 2 October 2008',
				'https://www.wsj.com/articles/SB122290720439096481',
				"There's been a mackerel economy in federal prisons since about 2004, former inmates and some prison consultants say."
			),
			read(
				'More Than Our Crimes, “Prisonomics: the Economy of Necessity”, a federal prisoner’s account, 9 December 2024',
				'https://morethanourcrimes.org/?p=2328',
				[
					'Before stamps, it was cigarettes.',
					'Then came April 2007, when the U.S. Postal Service converted to “FOREVER” stamps; we found our new currency.'
				]
			),
			read(
				'The Takeout, “Why Prisoners Pay Each Other In Fish”, 28 November 2023',
				'https://www.thetakeout.com/why-mackerel-fish-is-prison-currency-sam-bankman-fried-1851049253',
				'mackerel has become the favored currency since the cigarette ban'
			),
			read(
				'CBS New York, “Study: Ramen’s Rise As Prison Currency Could Reflect Erosion Of Inmate Quality Of Life” (August 2016)',
				'https://www.cbsnews.com/newyork/news/ramen-cigarettes-prison',
				"The noodles are replacing cigarettes as a form of currency in prisons, but it's not because of a ban on tobacco products"
			)
		]
	},
	{
		from: 'X-AGS',
		to: 'X-KNC',
		date: '1717',
		ratio: 1,
		tier: 'C',
		note: 'Sugar was the standard of the Leeward Islands until about 1700, and coin took its place slowly. In St Kitts 100 lb of sugar was fixed at 20s. in 1717. Taxes could still be paid in sugar or rum in 1784.',
		cites: [
			book('chalmers-1893', 62, [
				'It may be concluded that up to 1700 commodities formed the sole internal currency',
				'The fixed rate per 100 lbs. was 20s. in St. Kitts in 1717, and in Nevis in 1746.'
			]),
			book(
				'chalmers-1893',
				63,
				'the payment of the taxes aforesaid may be in cash, sugar, or rum, at the option of the person or persons liable to pay the same'
			)
		]
	},
	{
		from: 'X-AGS',
		to: 'X-KNN',
		date: '1700',
		ratio: 1.6,
		tier: 'C',
		note: 'Nevis counted in sugar before its pound. An act of about 1699 made coin the island’s standard, which “deposed sugar from being the standard”. In 1700 a further act set 12s. 6d. of current money for every 100 lb of sugar. At that rate 160 lb of sugar made a pound (derived).',
		cites: [
			book('chalmers-1893', 62, [
				'This step deposed sugar from being the standard, as is shown in the case of Nevis.',
				'12*. 6d. currant money for every 100 lbs. of Muscovado.'
			])
		]
	},
	{
		from: 'X-AGS',
		to: 'X-MSC',
		date: '1799',
		ratio: 1.6,
		tier: 'D',
		note: 'Montserrat counted in sugar before coin. From 1670 to 1700 the four Leeward Islands rated 100 lb of sugar at 12s. 6d. Metal money had “practically” driven goods from use by the end of the 18th century. At 12s. 6d. for 100 lb, 160 lb of sugar made a pound (derived); no rate of 1799 is known.',
		cites: [
			book(
				'chalmers-1893',
				61,
				'From 1670 to 1700 the regular rating enacted in the four Islands was 12 5. 6d.'
			),
			book(
				'chalmers-1893',
				60,
				'St. Kitts, Antigua, Montserrat, and Nevis were the four original Leeward Islands'
			),
			book(
				'chalmers-1893',
				63,
				'By the close of the 18th century metallic money would appear practically to have driven commodities from circulation'
			)
		]
	},
	{
		from: 'NLG',
		to: 'X-GYG',
		date: '1796',
		ratio: 0.8868,
		tier: 'D',
		regional: true,
		note: 'The colonies were Dutch until 1796: “accounts were kept in guilders and stivers”. Britain kept the guilder as money of account, at 12 to the pound sterling. A regional successor: no source gives a rate between the two. The ratio is their values in 1796 (derived).',
		cites: [
			book('chalmers-1893', 126, [
				'as was the case in all Dutch Colonies, accounts were kept in guilders and stivers',
				'At the date of the surrender (1796)'
			]),
			book('chalmers-1893', 124, [
				'with the departure of the Dutch, the guilder became purely a money of account',
				'12 guilders to the £. sterling was " par."'
			])
		]
	},
	{
		from: 'X-XSD',
		to: 'X-CWP',
		date: '1799',
		ratio: 0.6667,
		tier: 'C',
		note: 'Curaçao already counted in the Spanish piece of eight. In the last years of the 18th century dollars were cut in four for small change. Each quarter passed for 3 reales, so the whole coin had risen from 8 reales to 12. The ratio counts the peso as 8 of the local reales, of which the dollar had 12 (derived).',
		cites: [
			read(
				'Van Hengel, J. W. A. (1940). Geschiedkundige Aanteekeningen betreffende den Muntslag voor Nederlandsch West-Indië. Jaarboek voor Munt- en Penningkunde XXVII, p. 3',
				'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/1940/1940a.pdf',
				'In de laatste jaren der 18e eeuw zien we voor het eerst gekapt geld op Curaçao in circulatie komen.'
			),
			read(
				'Van Hengel, J. W. A. (1940). Geschiedkundige Aanteekeningen betreffende den Muntslag voor Nederlandsch West-Indië. Jaarboek voor Munt- en Penningkunde XXVII, pp. 2–3',
				'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/1940/1940a.pdf',
				'gebruikte men nog altijd den pezo van achten, d.w.z. den Spaanschen pezo'
			),
			read(
				'Van Hengel, J. W. A. (1940). Geschiedkundige Aanteekeningen betreffende den Muntslag voor Nederlandsch West-Indië. Jaarboek voor Munt- en Penningkunde XXVII, pp. 3–4',
				'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/1940/1940a.pdf',
				'van 8 realen, tot 12 realen'
			)
		]
	},
	{
		from: 'X-XSD',
		to: 'X-TTS',
		date: '1798',
		ratio: 1,
		tier: 'C',
		note: 'Under Spain, Trinidad counted in the same Spanish dollar, of nine local bits. Britain took the island in 1797. The dollars were then cut and stamped so that they would stay.',
		cites: [
			book('chalmers-1893', 114, [
				'nine bits were regarded as the equivalent of a peso fuerte, or Spanish dollar',
				'up to its transfer from Spanish to British rule in 1797'
			]),
			wiki(
				'Trinidadian dollar',
				'The currency comprised various cut Spanish dollars and other Spanish colonial coins.'
			)
		]
	},
	{
		from: 'X-XSD',
		to: 'X-TTB',
		date: '1798',
		ratio: 1,
		tier: 'C',
		note: 'Tobago’s currency was first that of the Leeward and Windward Islands. Its unit was the Spanish dollar at 8s. 3d., though the coin mostly in use was the gold johannes of Portugal. Dollars were holed and stamped from 1798.',
		cites: [
			book('chalmers-1893', 94, [
				'The early currency of this Island was identical with that of the Leeward and Windward Islands.',
				'the standard coin was the Portuguese Johannes',
				'the dollar was the unit, at 8 s. 3d. currency'
			]),
			wiki('Tobagonian dollar', 'In 1798, eight-reales coins were holed')
		]
	},
	{
		from: 'X-COR',
		to: 'X-VEP',
		date: '1830',
		ratio: 8,
		tier: 'C',
		note: 'Before its own peso, Venezuela used the reales of Gran Colombia, struck in Caracas from 1821. They went on circulating after Venezuela left the union in 1830. The peso of 1811 had been worth 8 reales.',
		cites: [
			wiki('Venezuelan peso', [
				'the Caracas mint would issue Colombian reales starting in 1821, which would continue to circulate even after Venezuela separated from Gran Colombia',
				'establishes the peso with an equivalence of 8 reales to 1 peso'
			])
		]
	},
	{
		from: 'X-USW',
		to: 'X-NYC',
		date: '1710',
		ratio: 1240,
		tier: 'E',
		regional: true,
		note: 'In New York wampum lasted longest. The ferry to Brooklyn still had a fare in it in 1693, and it died out as money by the early 18th century. The New York pound, already in use beside it, went on. A regional successor: no source gives a rate between the two. The ratio is their values in 1710 (derived).',
		cites: [
			read(
				'Weeden, W. B. (1890). Economic and Social History of New England, 1620–1789, vol. 1. Boston: Houghton Mifflin, p. 44',
				'https://archive.org/details/economicsocialhi01weed',
				'New York continued the beads in circulation longer than the regular use prevailed in New England. In 1693 they were recognised in the definite rates of the Brooklyn ferry.'
			),
			wiki('Wampum', 'its use as common currency died out in New York by the early 18th century')
		]
	},
	{
		from: 'X-DOT',
		to: 'X-DOS',
		date: '1877',
		ratio: 400,
		tier: 'C',
		note: 'A decree of 11 February 1870 set the paper at 400 units to the hard peso. People had refused it since early 1868. Treasury notes (vales), taken at par for duties, followed it, before the silver peso of 1877. The ratio is the rate of 1870.',
		cites: [
			read(
				'García, J. G. Compendio de la historia de Santo Domingo, vol. 4, p. 190',
				'https://archive.org/details/compendiodelahis04garc',
				'el decreto de 11 de febrero fijando definitivamente el cam-, bio de cuatrocientas unidades papel por un peso fuerte'
			),
			read(
				'García, J. G. Compendio de la historia de Santo Domingo, vol. 4, p. 166',
				'https://archive.org/details/compendiodelahis04garc',
				'haberse el pueblo negado á recibir el papel moneda en circulación'
			),
			read(
				'Report of the Commission of Inquiry to Santo Domingo (1871). Washington: Government Printing Office, p. 171',
				'https://archive.org/details/cu31924021083344',
				'were received at par at the treasury in payment of duties'
			),
			read(
				'Report of the Commission of Inquiry to Santo Domingo (1871). Washington: Government Printing Office, p. 24',
				'https://archive.org/details/cu31924021083344',
				'at price fixed by senatorial decree, 400 for one dollar, (silver,)'
			)
		]
	},
	{
		from: 'X-PEB',
		to: 'PES',
		date: '1887-11-18',
		ratio: 33.33,
		tier: 'C',
		note: 'Paper gave way to the silver sol. In October 1886 a silver sol was worth 33.33 of paper in the market and 25.50 officially. On 18 November 1887 the minister of finance declared that nobody need accept the notes. The ratio is the market’s.',
		cites: [
			read(
				'Dargent Chamot, E. (2021). La moneda en el Perú: 450 años de historia, vol. 2, La República. Lima, p. 180',
				'https://www.tesorillo.com/articulos/libro/Peru_vol_2.pdf',
				[
					'el cambio libre era de un sol metálico por 33.33 de papel mientras que el oficial era de 25.50',
					'Finalmente el 18 de noviembre de 1887 se dio por terminada la vida de los billetes fiscales'
				]
			)
		]
	},
	{
		from: 'X-XSD',
		to: 'X-CLS',
		date: '1817-06-09',
		ratio: 1,
		tier: 'C',
		note: 'Chile kept the Spanish money system and changed only the stamp. A decree of 9 June 1817 had the silver coin struck with the new government’s stamp in place of the king’s. A peso was still a dollar of 8 reales.',
		cites: [
			book(
				'subercaseaux-1922',
				36,
				'that the monetary system of the colonial period was maintained. The new government merely replaced the image of the old sovereigns'
			),
			read(
				'Subercaseaux, G. (1922). Monetary and Banking Policy of Chile. Oxford: Clarendon Press, pp. 36–37',
				'https://archive.org/details/monetarybankingp00subeuoft',
				'June 9, 1817, the Supreme Director issued a decree'
			)
		]
	},
	{
		from: 'X-XSD',
		to: 'X-BOS',
		date: '1827',
		ratio: 0.125,
		tier: 'C',
		note: 'Bolivia’s sol took the place of the Spanish real at par in 1827. Eight of either made a dollar. It was the same system under a new name.',
		cites: [
			wiki('Bolivian sol', [
				'The sol replaced the real at par',
				'In 1827, silver 1⁄2, 1, 2, 4 and 8 soles were introduced.'
			])
		]
	},
	{
		from: 'X-XSD',
		to: 'X-ECP',
		date: '1856',
		ratio: 1,
		tier: 'C',
		note: 'Ecuador’s peso was the old Spanish dollar by another name: the eight-real coin. Colombian reales came between from 1822, and Ecuador’s own from 1833, each replacing the last at par. A peso was 8 reales.',
		cites: [
			wiki(
				'Ecuadorian peso',
				'The peso was the name of the eight real coins that have been circulating in Ecuador since the Spanish colonial period.'
			),
			wiki(
				'Ecuadorian real',
				'Until 1822, the Spanish colonial real circulated, followed by the Colombian real. Ecuador introduced its own coinage in 1833, with the Ecuadorian real replacing the earlier currencies at par.'
			)
		]
	},
	{
		from: 'MXP',
		to: 'X-SSD',
		date: '1903',
		ratio: 1,
		tier: 'C',
		note: 'The Mexican dollar stood between. Heir to the Spanish dollar, it ruled trade in the Straits through the 19th century. In 1903 the Straits dollar was issued, and Mexican and other silver dollars ceased to be legal money. One for one, as the dollars passed; no source gives a rate between the two.',
		cites: [
			book(
				'chalmers-1893',
				381,
				'has been retained and strengthened by the Mexican dollar, the lineal descendant of the old Spanish dollar'
			),
			wiki(
				'Straits dollar',
				'In 1903, the board issued the Straits dollar, valued at par with the British trade dollar, while also demonetizing the British, Mexican, and other silver dollars.'
			)
		]
	},
	{
		from: 'X-XSD',
		to: 'X-PYP',
		date: '1856',
		ratio: 1,
		tier: 'C',
		note: 'Paraguay’s peso of 1856 took the Spanish dollar’s name and value: it stood for 8 reales. Spanish and other reales had served until then.',
		cites: [
			wiki('Paraguayan peso', [
				'It replaced the real at a rate of 8 reales = 1 peso.',
				'In 1856, the National Treasury issued notes in denominations of 1⁄2 and 4 reales, 1 and 2 pesos.'
			])
		]
	},
	{
		from: 'X-COT',
		to: 'X-XSD',
		date: '1650',
		ratio: 0.4187,
		tier: 'D',
		note: 'Cotton cloths and Spanish silver passed side by side. Cloth lost its place slowly, after the middle of the 17th century, and not at one date. From about 1600 the treasury counted in silver pesos of eight reales. The ratio is their values in 1603 (derived).',
		cites: [
			read(
				'Vanegas Durán, C. M. (2018). Los textiles indígenas en la época colonial. Tributo, comercio e intercambio de mantas de algodón en los Andes centrales neogranadinos, siglos XVI y XVII. Historia y Sociedad 35, 33–60, p. 57',
				'https://www.redalyc.org/articulo.oa?id=380370401002',
				'al menos hasta la primera mitad del siglo XVII'
			),
			read(
				'Vanegas Durán, C. M. (2018). Los textiles indígenas en la época colonial. Tributo, comercio e intercambio de mantas de algodón en los Andes centrales neogranadinos, siglos XVI y XVII. Historia y Sociedad 35, 33–60, p. 53, note 74',
				'https://www.redalyc.org/articulo.oa?id=380370401002',
				'A comienzos del siglo XVII la contabilidad de la Real Hacienda se registraba en pesos de plata o patacones, equivalentes a ocho reales'
			)
		]
	},
	{
		from: 'X-BRP',
		to: 'X-BRS',
		date: '1750',
		ratio: 0.005,
		tier: 'D',
		note: 'Metal coin took the place of cloth. A royal decree of 12 September 1748 allowed coin in the State of Maranhão, and it began to circulate in May 1750. A list of prices of about 1729 put a vara of cloth at 200 réis. The ratio is the price of about 1729 (derived).',
		cites: [
			read(
				'Lima, A. J. da S. (2006). Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750). Dissertation, Universidade Federal do Pará, p. 30',
				'https://repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
				'terminando do ponto de vista formal somente com o decreto de 12 de setembro de 1748 que autorizava a introdução da moeda metálica no Estado'
			),
			read(
				'Lima, A. J. da S. (2006). Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750). Dissertation, Universidade Federal do Pará, pp. 182–183',
				'https://repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
				'o começo da circulação monetária no Estado do Maranhão se deu no mesmo ano em que a frota chegou nos portos da região, em maio de 1750'
			),
			read(
				'Lima, A. J. da S. (2006). Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750). Dissertation, Universidade Federal do Pará, p. 82',
				'https://repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
				'Vara de pano 200 réis'
			)
		]
	},
	{
		from: 'X-VAT',
		to: 'X-VAC',
		date: '1758',
		ratio: 120,
		tier: 'C',
		note: 'Tobacco and the Virginia pound were used side by side. A law of 1758 let debts in tobacco be paid in money at two pence a pound. Tobacco lost its place gradually, and no single date ended it. At that rate 120 lb of tobacco made a pound (derived); in the market tobacco was worth about twice as much.',
		cites: [
			wiki(
				"Parson's Cause",
				'The House of Burgesses responded by passing legislation allowing debts in tobacco to be paid in currency at a rate of two pennies per pound.'
			),
			read(
				'Gray, L. C. (1933). History of Agriculture in the Southern United States to 1860, vol. 1. Washington: Carnegie Institution, p. 262',
				'https://archive.org/details/historyagricult1gray',
				'tobacco served as the principal medium of exchange and standard of deferred payments'
			)
		]
	},
	{
		from: 'X-MBV',
		to: 'CAD',
		date: '1946',
		ratio: 3.001,
		tier: 'D',
		note: 'The change to dollars was gradual. Tokens of the Hudson’s Bay Company for Labrador still counted in made beaver in the early 1920s. By 1946 its tokens for the eastern Arctic were in cents. The ratio is their values in 1908 (derived).',
		cites: [
			wiki("Hudson's Bay tokens", [
				'Following the amalgamation of the Labrador and St. Lawrence Districts in 1922, these circular aluminum tokens were issued in denominations of one, five, ten, and twenty "Made Beavers".',
				'Uniface aluminum tokens were introduced in the Eastern Arctic District in 1946. Circular tokens were available in five, ten, twenty-five, fifty, and one hundred cent denominations.'
			])
		]
	},
	{
		from: 'X-USL',
		to: 'USD',
		date: '1821',
		ratio: 3.18,
		tier: 'C',
		note: 'The dollar took the place of skins after the United States took over in 1804. A silver dollar had been counted as $1.25 in peltry. Furs still served as money until nearly 1821, when Missouri became a state. The ratio is their values in 1805 (derived).',
		cites: [
			read(
				'Stoddard, A. (1812). Sketches, Historical and Descriptive, of Louisiana. Philadelphia: Mathew Carey, p. 282',
				'https://archive.org/details/sketcheshistoric00stod',
				'one silver dollar was always deemed equal to one dollar and twenty five cents in peltry'
			),
			read(
				'Houck, L. (1908). A History of Missouri, vol. 2. Chicago: Donnelley, pp. 259–260',
				'https://archive.org/details/historyofmissour02houc',
				'Furs were the principal currency of the pioneers, up almost to the time Missouri was admitted into the Union'
			)
		]
	},
	{
		from: 'X-TTB',
		to: 'GBP',
		date: '1825',
		ratio: 4.615,
		tier: 'C',
		note: 'In Tobago sterling followed the local money, not Trinidad’s pound. The governor’s proclamation of 6 August 1825 gave values in sterling in place of currency, and put the Spanish dollar at 4s. 4d. At 4s. 4d. a dollar, 4.6 dollars made a pound (derived).',
		cites: [
			book('chalmers-1893', 95, [
				'the Governor took the course of laying down not i( currency rates " but sterling denominations',
				'the Spanish dollar was rated at 4. v. 4d. sterling'
			]),
			wiki(
				'Tobagonian dollar',
				'In 1814, sterling was established as the official currency of the island.'
			)
		]
	},
	{
		from: 'X-XSE',
		to: 'X-XTY',
		date: '-0125',
		ratio: 3.156,
		tier: 'D',
		note: 'Until 126 BCE Tyre’s mint struck the Seleucid kings’ silver, and before 200 BCE the Ptolemies’. When the city became autonomous it struck this coin in its own name instead. No source gives a rate between the two: the ratio is their values in 126 BCE (derived).',
		cites: [
			doc('head-1911-phoenicia', [
				'The Ptolemaic coinage is succeeded from B.C. 201/200 by a Seleucid coinage of silver and bronze',
				'This Seleucid coinage ends in B.C. 126/125.',
				'The second era of the autonomy of Tyre began B.C. 126'
			])
		]
	},
	{
		from: 'X-EGB',
		to: 'X-EGD',
		date: '-0322',
		ratio: 2.3407,
		tier: 'D',
		regional: true,
		note: 'Between the two, Egyptians weighed silver in deben and kite, and from the fifth century BCE used Athenian tetradrachms and local copies of them. A text of 410 BCE has “five staters which equal one deben of silver”. The Ptolemies then struck Egypt’s own coins. A regional successor. The ratio compares the copper deben’s silver value at its last point (c. 1085 BCE) with the drachm’s at its first (c. 230 BCE) (derived).',
		cites: [
			read(
				'Meadows, A. Weighing up the coinage reform of Ptolemy Philadelphus (Oxford University Research Archive), pp. 6–7',
				'https://ora.ox.ac.uk/objects/uuid:f494000d-aff1-45c2-861a-d720f97301b1/files/m394c4dd38be04439a7eb62ecfea8af32',
				[
					'I will give you five staters which equal one deben of silver',
					'there was an established relationship in Egypt between coinage and the native unit of weight, the deben (made up of 10 kite).',
					'Throughout the 4th century the Athenian stater or tetradrachm will have been a common, no doubt the most common coin in Egypt.'
				]
			),
			read(
				'Haring, B. (2009). Economy. In E. Frood & W. Wendrich (Eds.), UCLA Encyclopedia of Egyptology. Los Angeles',
				'https://journalpub.escholarship.org/nelc_uee/article/3952/galley/2528/download',
				'The Ptolemies conducted their own massive production of coins'
			)
		]
	},
	{
		from: 'X-XBS',
		to: 'X-XPA',
		date: '-0060',
		ratio: 0.5,
		tier: 'C',
		note: 'Silver in Babylonia was weighed until Alexander. His coins and the Seleucid kings’ then came into use, and two drachmas counted as one shekel. The Parthians, who took Babylonia in 141 BCE, kept the same coin standard. The ratio is that half, for a Parthian drachm on the same standard.',
		cites: [
			read(
				'van der Spek, R. J. (2019). Review of J. Monerie, L’économie de la Babylonie à l’époque hellénistique. Bryn Mawr Classical Review 2019.04.15',
				'https://bmcr.brynmawr.edu/?p=44154',
				[
					'Until Alexander the Great payments were mainly made in pieces of silver bullion (Hacksilber).',
					'the shekel represented exactly two drachmas and that coins were not weighed, but counted',
					'the standard coin of the Seleucid and later the Parthian empire'
				]
			),
			wiki('Parthian coinage', 'first conquered by the Parthians in 141 BC')
		]
	},
	{
		from: 'X-XGA',
		to: 'X-XAL',
		date: '-0319',
		ratio: 0.35714,
		tier: 'D',
		regional: true,
		note: 'In 431 BCE Athens expelled the Aeginetans, and while it held the island “no coins with Aeginetan types appear to have been struck”. They returned in 404 and struck staters again until about 320. By then Macedon was master of Greece, and tetradrachms of Alexander’s kind seem to have been struck on the island soon after his time. A regional successor: no source gives a rate between the two. The ratio is the two coins’ silver in 320 BCE (derived).',
		cites: [
			doc('head-1911-aegina', [
				'the inhabitants were expelled en masse, and the island was occupied by Athenian kleruchs',
				'no coins with Aeginetan types appear to have been struck',
				'Lysander restored the remnant of the Aeginetan population to their old homes, when they seem to have begun again to strike money',
				'Shortly after Alexander’s time regal tetradrachms appear to have been struck in Aegina'
			]),
			read(
				'Milbank, S. R. (1925). The Coinage of Aegina. Numismatic Notes and Monographs 24. New York: American Numismatic Society, pp. 49–50',
				'https://archive.org/details/gri_33125008855955',
				'by 320 B.C. or a little later, the Aeginetans ceased from coining silver.'
			)
		]
	},
	{
		from: 'X-XTY',
		to: 'X-XRD',
		date: '0066',
		ratio: 0.25,
		tier: 'C',
		note: 'Jewish rebels struck shekels of their own during the war of 66–73 CE. Roman silver had already come into use in Judaea under Nero. The denarius had “about the same weight and the same value as the Tyrian dinar”, a quarter of the shekel.',
		cites: [
			book('ajdler-metrology-4', 8, 'These shekels were issued from 126 BCE until 65-66 CE.'),
			book('ajdler-metrology-4', 15, [
				'both gold coins and silver Roman issues circulated and were used in Judea',
				'of about the same weight and the same value as the Tyrian dinar'
			]),
			wiki('Tyrian shekel', 'They were replaced by the First Jewish Revolt coinage in 66 AD.'),
			wiki(
				'First Jewish Revolt coinage',
				'the series of coins minted by Jewish rebels during the First Jewish–Roman War (66–73 CE)'
			)
		]
	},
	{
		from: 'X-XLY',
		to: 'X-XPD',
		date: '-0499',
		ratio: 1,
		tier: 'D',
		note: 'Persia took Lydia under Cyrus, and Sardis went on striking Croesus’s coins until about 520 BCE. Under Darius I the daric replaced them, on the same weight of gold. There were none in the deposit buried at Persepolis between 519 and 510 BCE, and a clay tablet of 500–499 bears the coin’s type. So it began between about 515 and 500 BCE, and the year is not known. Their gold was nearly the same, so about one for one (derived).',
		cites: [
			wiki('Croeseid', [
				'Under Darius I, the minting of Croeseid in Sardis was then replaced by the minting of Darics and Sigloi, probably around 515 BC.',
				'followed the weight standard of the Croeseid'
			]),
			read(
				'Alram, M. “Daric”. Encyclopaedia Iranica; copy of the Università Cattolica, Milan, pp. 1–2',
				'https://monetaoro.unicatt.it/progetti-milan-darici.pdf',
				[
					'at the time when the deposit was made (between 519 and 510 B.C.E.) Darius had still not issued darics and sigloi',
					'The decisive evidence for a date in the last decade of the 6th century at the latest',
					'bearing a date in the twenty-second regnal year of Darius (500-499)'
				]
			)
		]
	},
	{
		from: 'X-XLS',
		to: 'X-XPS',
		date: '-0499',
		ratio: 0.501,
		tier: 'D',
		note: 'After Persia took Lydia, Sardis went on striking Croesus’s coins. Under Darius I the siglos replaced them and kept the half-stater’s weight. There were none in the deposit buried at Persepolis between 519 and 510 BCE, and a clay tablet of 500–499 bears the archer of the new coins. So it began between about 515 and 500 BCE, and the year is not known. A siglos was half a stater by its silver (derived).',
		cites: [
			wiki(
				'Croeseid',
				'Under Darius I, the minting of Croeseid in Sardis was then replaced by the minting of Darics and Sigloi, probably around 515 BC.'
			),
			wiki('Achaemenid coinage', 'which would become the weight standard for the later Sigloi'),
			read(
				'Alram, M. “Daric”. Encyclopaedia Iranica; copy of the Università Cattolica, Milan, pp. 1–2',
				'https://monetaoro.unicatt.it/progetti-milan-darici.pdf',
				[
					'at the time when the deposit was made (between 519 and 510 B.C.E.) Darius had still not issued darics and sigloi',
					'The decisive evidence for a date in the last decade of the 6th century at the latest',
					'bearing a date in the twenty-second regnal year of Darius (500-499)'
				]
			)
		]
	},
	{
		from: 'X-XOX',
		to: 'X-XAR',
		date: '-0593',
		ratio: 0.2,
		tier: 'D',
		note: 'Solon’s laws, about 594 BCE, already give prices in drachmas: five “was the price of an ox”. Those drachmas were probably silver by weight, since Athens began to strike coins only later, after Corinth.',
		cites: [
			read(
				'Plutarch, Solon 23, translated by B. Perrin (1914) (Perseus Digital Library)',
				'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:2008.01.0063:chapter=23',
				'the former sum, according to Demetrius the Phalerian, was the price of an ox'
			),
			read(
				'Sherratt, E. S. (2023). Greek silver before coinage: medium of exchange, means of wealth accumulation, or commodity? In T. Wilkinson & S. Sherratt (Eds.), Circuits of Metal Value. Oxbow, pp. 54–76, pp. 54–56',
				'https://eprints.whiterose.ac.uk/id/eprint/227912/1/Circuits%20of%20Metal%20Value_Chapter%203.pdf',
				'mention weights of silver as a medium of payment'
			),
			read(
				'Coupar, S.-A. (2000). The chronology and development of the coinage of Corinth to the Peloponnesian War (PhD thesis, University of Glasgow), pp. 40–41',
				'https://theses.gla.ac.uk/2557/1/2000couper1phd.pdf',
				'probably just before the coinage of Athens began'
			)
		]
	},
	{
		from: 'X-XMK',
		to: 'X-XAL',
		date: '-0334',
		ratio: 0.3035,
		tier: 'D',
		regional: true,
		note: 'Philip II’s gold and silver had been “the chief currency throughout Philip’s European dominions” for about twenty years. His son Alexander replaced the silver with coins on the Athenian weight. Philip’s gold went on circulating long after. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 336 BCE with the newer one’s in 335 BCE (derived).',
		cites: [
			read(
				'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 224',
				'https://snible.org/coins/hn/macedon.html',
				[
					'been the chief currency throughout Philip’s European dominions',
					'They continued to circulate in Europe long after his death'
				]
			),
			wiki(
				'Attic weight',
				'Alexander the Great also minted on the Attic standard during his reign.'
			)
		]
	},
	{
		from: 'X-XRB',
		to: 'X-XRD',
		date: '-0210',
		ratio: 0.01673,
		tier: 'E',
		regional: true,
		note: 'Fines in cattle were turned into bronze, an ox at a hundred pieces. Rome then used bronze by weight, heavy cast bronze coins, and silver coins on a Greek model, before the denarius, “at first tariffed at ten asses”. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 430 BCE with the newer one’s in 211 BCE (derived).',
		cites: [
			read(
				'Aulus Gellius, Attic Nights 11.1.2 (Loeb Classical Library, vol. II, 1927; LacusCurtius)',
				'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/11*.html',
				'the value of a sheep was fixed at ten pieces of brass, of the cattle at a hundred apiece'
			),
			wiki('Denarius', 'was at first tariffed at ten asses'),
			wiki('Roman Republican currency', 'aes rude'),
			wiki('Aes rude', 'the precursor of the first Roman true coinage, the aes grave')
		]
	},
	{
		from: 'X-XNB',
		to: 'X-XRD',
		date: '0106',
		ratio: 1.6,
		tier: 'D',
		regional: true,
		note: 'In 106 CE “the Roman emperor Trajan occupied Nabataea” and made it a province. Silver drachms with his head came between; at least one was struck over a Nabataean coin. Petra’s small bronzes were reckoned against the denarius. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 70 CE with the newer one’s in 106 CE (derived).',
		cites: [
			read(
				'CoinWeek, “CoinWeek Ancient Coin Series: Coins of the Nabataeans”',
				'https://coinweek.com/coinweek-ancient-coin-series-coins-of-the-nabataeans/',
				[
					'In 106 CE, the Roman emperor Trajan occupied Nabataea and established the province of Arabia Petraea.',
					'(it took 128 to equal a silver denarius)'
				]
			),
			read(
				'Roman Provincial Coinage online, coin 51886 (RPC III, 4076)',
				'https://rpc.ashmus.ox.ac.uk/coin/51886',
				'Overstruck on Nabataean coin'
			)
		]
	},
	{
		from: 'X-YES',
		to: 'X-YEH',
		date: '0001',
		ratio: 0.4012,
		tier: 'E',
		regional: true,
		note: 'Himyar arose in south-western Yemen in the second century BCE and “eventually absorbed the other states of the region”. Its small silver coins followed those of Saba and Qataban. The chronology of its rulers is uncertain. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 67 BCE with the newer one’s in 1 CE (derived).',
		cites: [
			read(
				'CoinWeek, “Ancient Coinage of Yemen”',
				'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
				[
					'The kingdom of Himyar emerged in the southwestern corner of Yemen in the second century BCE and eventually absorbed the other states of the region',
					'The most common Himyarite coins are small (two to three grams) silver pieces',
					'the chronology is uncertain'
				]
			)
		]
	},
	{
		from: 'X-XBR',
		to: 'X-ETA',
		date: '0270',
		ratio: 5.362,
		tier: 'E',
		regional: true,
		note: 'Aksum began to strike gold, silver and copper coins about 270. The gold was meant mainly for foreign trade. At home the copper and silver coins took the place of cut brass, and barter went on in the villages. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 269 CE with the newer one’s in 270 CE (derived).',
		cites: [
			wiki('Aksumite currency', [
				'The minting of coins began around 270, beginning with the reign of Endybis.',
				'gold coins seem to have been intended primarily for external trade, while copper and silver coins probably mainly circulated within the Aksumite empire'
			]),
			read(
				'The Periplus of the Erythraean Sea, ch. 6, translated by W. H. Schoff (1912)',
				'https://sourcebooks.fordham.edu/ancient/periplus.asp',
				'in cut pieces instead of coin'
			)
		]
	},
	{
		from: 'X-XRD',
		to: 'X-XRN',
		date: '0395',
		ratio: 5721,
		tier: 'D',
		regional: true,
		note: 'The antoninianus took the denarius’s place as Rome’s main coin from about 240, but people went on counting in denarii. Diocletian’s new bronze coin of about 294, the nummus, was set at 25 denarii in 301. Later nummi were far smaller. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 388 CE with the newer one’s in 395 CE (derived).',
		cites: [
			wiki('Denarius', [
				'until it was replaced by the antoninianus under Gordian III (AD 238–244)',
				'it continued to be used as a unit of account'
			]),
			wiki('Nummus', [
				'Circa AD 294, during the Tetrarchy, a new large bronze coin',
				'Its official name was apparently nummus'
			]),
			read(
				'American Numismatic Society. Rome: A Thousand Years of Monetary History',
				'https://numismatics.org/rome-a-thousand-years-of-monetary-history/',
				[
					'1 nummus = 25 denarii',
					'The billon nummus became lighter and lighter, while its proportion of silver diminished.'
				]
			)
		]
	},
	{
		from: 'X-XSK',
		to: 'X-CNW',
		date: '0907',
		ratio: 0.003333333,
		tier: 'C',
		note: 'Under the Tang, silk and bronze coins were both money: in 731–732 the rate for degummed silk was “300 coins per bolt”. From the late Tang silver took over silk’s part in large payments, and coins went on. The ratio is the rate of 731–732 (derived).',
		cites: [
			read(
				'Hansen, V., & Wang, H. (2013). Introduction. Journal of the Royal Asiatic Society, 23(2), pp. 155–163, p. 2nd page of the file',
				'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf',
				'this multicurrency system was in use throughout the entire empire during the'
			),
			read(
				'Hansen, V., & Wang, H. (2013). Introduction. Journal of the Royal Asiatic Society, 23(2), pp. 155–163, p. 7th page of the file',
				'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf',
				'the exchange rate was 300 coins per bolt'
			),
			read(
				'Financial Thought in the Tang and the Five Dynasties (abstract). World Scientific, via IDEAS/RePEc',
				'https://ideas.repec.org/h/wsi/wschap/9789811220005_0004.html',
				'Silver started to perform the monetary function by the late Tang Dynasty, which dealt a fatal blow to money in kind.'
			)
		]
	},
	{
		from: 'X-XSE',
		to: 'X-AFB',
		date: '-0246',
		ratio: 1,
		tier: 'D',
		note: 'Before its governor broke away, Bactria’s own mint struck gold, silver and bronze for the Seleucid kings. Diodotus went on striking those coins as governor, then put his own portrait and name on them. One for one, as the same mint struck both on one weight (derived).',
		cites: [
			wiki('Diodotus I', [
				'Before Diodotus came to power, there was already a mint in Bactria based at Ai-Khanoum or at Bactra, which minted royal coinage in the name of the Seleucid sovereign',
				'As satrap, Diodotus continued to issue these coins, in the name of Antiochus II.',
				'he opened a number of mints to produce coinage on the Attic weight standard'
			])
		]
	},
	{
		from: 'X-CNZ',
		to: 'X-CNW',
		date: '1355',
		ratio: 0.01,
		tier: 'C',
		note: 'By the mid-1350s the notes had “entirely fallen into disuse, and only coin is employed”: old copper cash of earlier dynasties. The official rate was 100 coins to the guan; markets gave 40 to 80.',
		cites: [
			book('von-glahn-1996', 68, [
				'have entirely fallen into disuse, and only coin is employed',
				'solely of old coins from earlier dynasties'
			]),
			book('von-glahn-1996', 69, 'The official rate is one hundred coins [per guan]')
		]
	},
	{
		from: 'X-UZB',
		to: 'X-SUC',
		date: '1923',
		ratio: 0.2286,
		tier: 'E',
		note: 'Bukhara’s tenga gave way to the People’s Republic’s own roubles, issued in 1920 and again in 1922. A conference in March 1923 abolished these, and the Soviet rouble took over that year. Its silver coins were tolerated until the end of 1925. No source gives a rate between the two: the ratio compares the older one’s value in 1918 with the newer one’s in 1923 (derived).',
		cites: [
			read(
				'Liganda. Monetary History: Uzbekistan (Bukhara)',
				'https://liganda.ch/ligmohi/UZBK_monhist.html',
				[
					'switch over to the Soviet Russian Ruble. The changeover took place during 1923',
					'Soviet Russia carried out a currency redenomination, where new "model 1922" paper money was issued',
					'the Bukharan silver coins remained tolerated in Soviet Uzbekistan and Turkmenistan until end 1925'
				]
			)
		]
	},
	{
		from: 'X-UZV',
		to: 'X-SUC',
		date: '1923',
		ratio: 3.845,
		tier: 'E',
		note: 'Khiva’s tenga gave way to the People’s Republic’s own roubles, issued in 1920 and again in 1922. A conference in March 1923 abolished these, and the Soviet rouble took over that year. Wikipedia has five tenga to the Soviet rouble, without a source; that is the silver tenga’s old value of about 20 kopeks. The ratio here compares the older money’s value in 1919 with the newer one’s in 1923 (derived).',
		cites: [
			read(
				'Liganda. Monetary History: Uzbekistan (Khorezm)',
				'https://liganda.ch/ligmohi/UZKV_monhist.html',
				[
					'switch over to the Soviet Russian Ruble. The changeover took place during 1923',
					'Soviet Russia carried out a currency redenomination, where new "model 1922" paper money was issued'
				]
			)
		]
	},
	{
		from: 'X-CNJ',
		to: 'X-CNU',
		date: '1945-11',
		ratio: 2.5,
		tier: 'C',
		note: 'Japan’s occupation ended in 1945. In November the Chinese government withdrew the occupation’s moneys, and took the Mengjiang yuan at 2.50 to one national yuan. In areas it did not hold, the notes went on for a time.',
		cites: [
			read(
				'Liganda. Monetary History: China (currency units)',
				'https://liganda.ch/ligmohi/CN_ccyunit.html',
				'Inner Mongolia: 1 Chinese Dollar (1935) = 2.50 Meng-Chiang Yuan'
			),
			wiki(
				'Mengjiang yuan',
				'After the liquidation of the Mongolian Autonomous Federation in 1945 and the proclamation of the People’s Republic of Inner Mongolia, the Mengjiang Banknotes continued to be used in circulation.'
			)
		]
	},
	{
		from: 'X-CNZ',
		to: 'X-CNP',
		date: '1375',
		ratio: 30,
		tier: 'D',
		regional: true,
		note: 'The Ming went back to paper in 1375 with new notes. The Yuan’s had been out of use since the 1350s, when people returned to old copper coins, so the two were never exchanged. A regional successor. The ratio compares the silver a guan of Yuan notes was worth at its last point (1346, 1.243 g) with a string of Ming notes at issue (37.3 g) (derived), thirty to one.',
		cites: [
			book(
				'von-glahn-1996',
				71,
				'to reviving paper currency. The new paper notes, known as the Da Ming tongxing baochao'
			),
			book('von-glahn-1996', 68, 'have entirely fallen into disuse, and only coin is employed')
		]
	},
	{
		from: 'X-CNP',
		to: 'X-CNW',
		date: '1505',
		ratio: 1,
		tier: 'C',
		note: 'By 1488 a one-string note, nominally 1,000 cash, was worth a single copper cash. After the Hongzhi reign, which ended in 1505, the notes no longer counted and people paid in silver and copper cash. The ratio is the one of 1488.',
		cites: [
			book('peng-1994-early', 577, [
				'Therefore a 1-string Certificate was equal to 1',
				'after the hongzhi period [1488-1506], Treasure Certificates no longer had any significance in the monetary economy'
			])
		]
	},
	{
		from: 'X-CNO',
		to: 'X-CNW',
		date: '-0117',
		ratio: 1.093,
		tier: 'E',
		regional: true,
		note: 'The Han government ordered the ban liang out of use in 119 BCE for a three-zhu coin. The five-zhu coin, the first of the later cash, replaced that in 118 BCE. The dates of the three-zhu coin are disputed. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 186 BCE with the newer one’s in 80 BCE (derived).',
		cites: [
			wiki(
				'Banliang',
				'In 119 BC Emperor Wu ordered the Ban Liang coins to be deprecated in favour of "San Zhu" cash coins (三銖), which in turn were superseded by the "Wu Zhu" (五銖) series of coins in 118 BC.'
			),
			book(
				'peng-1994-early',
				103,
				'The written sources are not consistent on the inaugural and terminal dates for the Three-grainer.'
			)
		]
	},
	{
		from: 'X-AFB',
		to: 'X-XYU',
		date: '-0126',
		ratio: 3.199,
		tier: 'D',
		regional: true,
		note: 'The Yuezhi took Bactria from its Greek kings in the later 2nd century BCE. They went on striking coins in the Greek kings’ style, with Greek writing and close to the old weight. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 200 BCE with the newer one’s in 1 CE (derived).',
		cites: [
			wiki(
				'Yuezhi',
				'some remaining coins, minted in the style of the Greco-Bactrian kings, with the text in Greek'
			),
			read(
				'Bracey, R. Kushan Dynasty iv. Coinage of the Kushans. Encyclopædia Iranica, p. 3 of the online text',
				'https://www.iranicaonline.org/articles/kushan-dynasty-04',
				'in size and weight come close to the 16 g tetradrachms of the late Bactrian Greek kings'
			)
		]
	},
	{
		from: 'X-XYU',
		to: 'X-INK',
		date: '0095',
		ratio: 6.237,
		tier: 'D',
		regional: true,
		note: 'Kujula Kadphises, a Yuezhi chief, founded the Kushan line. He and Wima Takto struck silver and copper of the older kinds; no gold. Wima Kadphises brought in the gold coin, regular only from the end of his reign. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 29 CE with the newer one’s in 95 CE (derived).',
		cites: [
			read(
				'Bracey, R. Kushan Dynasty iv. Coinage of the Kushans. Encyclopædia Iranica, p. 3 of the online text',
				'https://www.iranicaonline.org/articles/kushan-dynasty-04',
				[
					'Kujula was initially only one of the Yuezhi chiefs who ruled in Bactria',
					'under whom no gold was issued',
					'The denominations and types usually follow the denominations and types already in use in each region'
				]
			),
			read(
				'Bracey, R. Kushan Dynasty iv. Coinage of the Kushans. Encyclopædia Iranica, p. 4 of the online text',
				'https://www.iranicaonline.org/articles/kushan-dynasty-04',
				'Wima’s reign also marked the introduction of gold coinage'
			)
		]
	},
	{
		from: 'X-XGH',
		to: 'X-UAC',
		date: '1441',
		ratio: 0.4314,
		tier: 'D',
		regional: true,
		note: 'The Horde’s dirhams went on in Crimea after 1410, struck at Qrim and at Genoese Caffa, where they bore Genoa’s arms. Hajji Giray’s first silver akçes, of 1441–42, followed them as the khanate broke away. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1410 with the newer one’s in 1480 (derived).',
		cites: [
			book('album-2011', 224, 'mint of Kaffa, Latin legend and arms of Genoa'),
			book('album-2011', 225, [
				'The early coinage of the Giray Khans of the Crimea consisted of small silver akçes, probably following the Ottoman weight standard.',
				'AR akçe (about 0.75g)'
			])
		]
	},
	{
		from: 'X-XKS',
		to: 'X-RUE',
		date: '1837',
		ratio: 1.754,
		tier: 'C',
		note: 'The rouble came in through Russia’s border trade and its taxes. Herders first paid in livestock, a sheep or goat counting as 57 silver kopecks. From 1837 the Junior Zhuz paid a tax in money on each tent. At that valuation a rouble was 1¾ sheep (derived). In the market a sheep fetched more: 6.50 paper roubles in 1827.',
		cites: [
			read(
				'Pochekaev, R. Yu. (2013). Evolution of taxation in Kazakhstan of the 19th century (in Russian). Law. Journal of the Higher School of Economics, 4, 174–190, p. 180',
				'https://doi.org/10.17323/2072-8166.2013.4.174.190',
				['мелкого рогатого скота — в 57 коп.', '1 руб. 50 коп. в год серебром с каждой кибитки']
			),
			read(
				'Levshin, A. I. (1832; 1996 edition). Description of the Kirghiz-Cossack hordes and steppes (in Russian), vostlit text, p. 396',
				'https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm',
				'по средней цене минувшего 1827 года, именно по 6 руб. 50 коп.'
			)
		]
	},
	{
		from: 'X-XEK',
		to: 'X-XMD',
		date: '1271',
		ratio: 1.462,
		tier: 'E',
		regional: true,
		note: 'Base dirhams and, under the Mongols, gold by weight and silver-coated copper filled the time between. In 1271–72 Mas‘ud Beg banned the silver-coated copper, ended the gold dinars and had good silver struck in many cities. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1068 with the newer one’s in 1271 (derived).',
		cites: [
			read(
				'Davidovich, E. A., & Dani, A. H. Coinage and the monetary system. In History of Civilizations of Central Asia, vol. IV, part 1. UNESCO, p. 410',
				'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_coinage%20and%20the%20monetary%20system.pdf',
				[
					'For over two and a half centuries, there had been no regular minting there of high-standard silver coins',
					'put an end to the minting of gold dinars'
				]
			),
			read(
				'Davidovich, E. A., & Dani, A. H. Coinage and the monetary system. In History of Civilizations of Central Asia, vol. IV, part 1. UNESCO, p. 409',
				'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_coinage%20and%20the%20monetary%20system.pdf',
				'High-standard silver dirhams and copper ful¯us were regularly minted in Almalïk.'
			)
		]
	},
	{
		from: 'X-XKB',
		to: 'X-XTT',
		date: '1392',
		ratio: 0.775,
		tier: 'D',
		regional: true,
		note: 'The tanga grew out of the Chagatai dinar, called kebeki, which was struck until about 1364. Timur’s mints turned to the tanga from the 1380s. The kebeki dinar lived on as a unit of account. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1326 with the newer one’s in 1392 (derived).',
		cites: [
			book(
				'album-2011',
				242,
				'The silver tanka, derived from the Chaghatayid dinar kebeki, emerged as the principal silver denomination after 782'
			),
			book('album-2011', 7, 'used for the dinar of the Chaghatayids, struck until about 765/1364'),
			read(
				'Davidovich, E. A., & Dani, A. H. Coinage and the monetary system. In History of Civilizations of Central Asia, vol. IV, part 1. UNESCO, p. 412',
				'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_coinage%20and%20the%20monetary%20system.pdf',
				'in approximately 1390, in Transoxania and eastern Iran, Timur began minting tangas of about 6.0 g'
			)
		]
	},
	{
		from: 'X-XIK',
		to: 'X-XTT',
		date: '1393',
		ratio: 1.513,
		tier: 'D',
		regional: true,
		note: 'After the Ilkhans, rival dynasties kept striking their dinar at ever lower weights, down to about half a gram at Tabriz. In 1393 Timur abolished most of these local standards and brought in the tanga. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1346 with the newer one’s in 1392 (derived).',
		cites: [
			book(
				'album-2011',
				242,
				'In 796/1393, Timur (Tamerlane) abolished most of the local standards and introduced the tanka'
			),
			book(
				'album-2011',
				7,
				'though its weight gradually fell at Tabriz to about 0.54g by the end of the following century'
			),
			read(
				'Bates, M. L. (1995). Dirham ii. In the Islamic period. Encyclopædia Iranica, p. 4 of the online text',
				'https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/',
				'Timur’s conquest of Persia swept all this away and introduced a new silver coin called the tanka.'
			)
		]
	},
	{
		from: 'X-XTT',
		to: 'X-IRT',
		date: '1501',
		ratio: 416.1,
		tier: 'D',
		regional: true,
		note: 'In Iran the Safavids replaced the tanga with a silver coin called the shahi in 1501. It was worth 50 dinars of account, and 10,000 dinars made a tūmān, so 200 shahis did. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1507 with the newer one’s in 1552 (derived).',
		cites: [
			book(
				'album-2011',
				243,
				'when the term tanka was replaced by the shahi, then valued at 50 dinars'
			),
			book(
				'album-2011',
				9,
				'A Safavid term for a silver coin equal to 50 dinars of account, first coined in 907/1501.'
			),
			wiki('Iranian toman', 'Originally, the toman consisted of 10,000 dinars.')
		]
	},
	{
		from: 'X-XSH',
		to: 'X-UZB',
		date: '1785',
		ratio: 3.395,
		tier: 'D',
		regional: true,
		note: 'A reform at Bukhara in 1785 brought in good silver tangas. The old debased ones were not withdrawn. They stayed in use, renamed miri, a word for a coin worth a quarter of another. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1758 with the newer one’s in 1785 (derived).',
		cites: [
			read(
				'Davidovich, E. A., Rtveladze, E. V., & Moosvi, S. Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. UNESCO, p. 448',
				'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
				[
					'to refer to any coin that was equal in value to a quarter of another',
					'were not withdrawn from circulation'
				]
			)
		]
	},
	{
		from: 'X-XSH',
		to: 'X-UZQ',
		date: '1813',
		ratio: 0.504,
		tier: 'D',
		regional: true,
		note: 'Ferghana used the Bukharan khans’ tanga before Kokand broke away. Kokand’s first khans struck silver-plated copper dirhams from the late 18th century. Good silver tangas came only under Umar Khan, who ruled from 1810. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1758 with the newer one’s in 1813 (derived).',
		cites: [
			read(
				'Davidovich, E. A., Rtveladze, E. V., & Moosvi, S. Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. UNESCO, p. 450',
				'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
				[
					'silver-plated copper dirhams came into circulation',
					'was the minting undertaken of high-quality silver tangas'
				]
			)
		]
	},
	{
		from: 'X-CNQ',
		to: 'X-CNH',
		date: '1256',
		ratio: 2.674,
		tier: 'E',
		regional: true,
		note: 'In 1254 Sichuan’s vouchers were cut to a hundredth by new silver notes. In 1256 a reform replaced the last of the old notes, and the iron coins, with the huizi. A regional successor: no source gives a rate between the two. The ratio compares their values in 1210 (derived).',
		cites: [
			book('peng-1994-early', 422, 'with 1 equal to 100 of the old notes'),
			wiki(
				'Jiaozi (currency)',
				'In 1256, a currency reform replaced the leftover Jiaozi banknotes and remaining iron cash coins with the Huizi.'
			)
		]
	},
	{
		from: 'X-KRC',
		to: 'X-KRJ',
		date: '1633',
		ratio: 0.9942,
		tier: 'D',
		regional: true,
		note: 'Much came between. Goryeo cast coins from 996 and silver vases from 1101, and used Yuan paper notes until 1356. Under Joseon, cotton cloth and grain were the usual money until lasting coins; cloth was banned as money in 1651. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1391 with the newer one’s in 1894 (derived).',
		cites: [
			wiki('Goryeo coinage', [
				'In 996, Seongjong of Goryeo minted iron coins to trade with the Khitans, who used iron coins.',
				"Yuan paper money was abolished in 1356 with Goryeo's independence from the Yuan dynasty."
			]),
			wiki('Korean mun', [
				'During the early years of the Joseon period cloth and grains would remain the most common forms of currency among the Korean people',
				'it also prohibited the usage of cloth as a currency'
			])
		]
	},
	{
		from: 'X-JPK',
		to: 'X-JPC',
		date: '1336',
		ratio: 0.3823,
		tier: 'E',
		regional: true,
		note: 'After the last official coins, in the mid-10th century, rice, silk and hemp cloth served as money. Chinese coins came in from the mid-12th century, each counted as one mon, and took their place. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 722 CE with the newer one’s in 1336 (derived).',
		cites: [
			read(
				'Bank of Japan, Currency Museum. History of Japanese currency',
				'https://www.imes.boj.or.jp/cm/english/history/content/',
				[
					'began to be used as a substitute for the coins',
					'the Chinese coins began to be used as currency in Japan (with one coin given a value of one mon)'
				]
			)
		]
	},
	{
		from: 'X-JPS',
		to: 'JPY',
		date: '1875-09-07',
		ratio: 0.4375,
		tier: 'D',
		note: 'The ryō ran beside the rice and did not replace it. Samurai stipends outlived both the shogunate and the ryō. In September 1875 the government turned them into money, by then yen, and in 1876 into bonds. Each prefecture paid its own rice price, so there was no single rate. The ratio is the rice’s price in gold ryō in 1866, a yen being one ryō (derived).',
		cites: [
			read(
				'Wikipedia (Japanese), “秩禄処分”',
				'https://ja.wikipedia.org/wiki/%E7%A7%A9%E7%A6%84%E5%87%A6%E5%88%86',
				[
					'政府は1875年（明治8年）9月7日の太政官布告138号において禄高の金禄化の全国的な切り替えを実施した',
					'1875年の府県ごとの貢納石代相場に応じて換算金額（金禄元高）が定められ'
				]
			)
		]
	},
	{
		from: 'X-CNK',
		to: 'X-CNC',
		date: '1930-02-01',
		ratio: 0.6666666666666666,
		tier: 'B',
		note: 'On 1 February 1930 the customs gold unit replaced the Haikwan tael for import duties, at 150 units to 100 taels. From 16 March 1930 it was 175 units. That turned the tariff over; the two were not exchanged as money.',
		cites: [
			wiki('Chinese customs gold unit', [
				'The customs gold unit was adopted on 1 February 1930 to replace the Haikwan (Hǎiguān) or Customs tael',
				'The CGU replaced the Haikwan tael at CGU150 = HkT100.'
			])
		]
	},
	{
		from: 'X-XRS',
		to: 'X-XMS',
		date: '0575',
		ratio: 0.875,
		tier: 'C',
		note: 'The Franks in Gaul first used and copied the emperors’ gold solidus. The Merovingian kings went on striking in the emperors’ names, from Justin II to Heraclius, and in their own only after 613. Late in the 6th century their solidus was lightened from 24 siliquae to 21. At 21 siliquae to 24, it was seven-eighths of the emperors’ coin (derived).',
		cites: [
			book(
				'blet-lemarquand-2010',
				179,
				'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins Justin II, Tibère, Maurice, Phocas et Héraclius.'
			),
			read(
				'Prou, M. (1892). Introduction au catalogue des monnaies mérovingiennes de la Bibliothèque nationale. Rollin et Feuardent',
				'https://tpsalomonreinach.mom.fr/files/original/2d877e616a0f67884204e679f77b21d691d39ac0.pdf',
				'valait 24 siliques'
			),
			wiki(
				'Solidus_(coin)',
				'Germanic successor kingdoms such as the Ostrogothic Kingdom and the Franks continued to strike imitative solidi, with the portrait and title of the emperor in Constantinople.'
			)
		]
	},
	{
		from: 'X-XRS',
		to: 'X-XVT',
		date: '0584',
		ratio: 0.3333333333333333,
		tier: 'C',
		note: 'The Visigoths’ earlier money was the gold of the Roman and Byzantine emperors, which their own mints copied in the emperors’ names. Under King Liuvigild, about 580, the king’s name took the emperor’s place on the tremissis, a third of a solidus. The ratio is that third; the royal coins were of poorer gold.',
		cites: [
			book(
				'kurt-2019',
				168,
				'the point of departure for the Visigoths’ currency was the gold coinage of the Roman empire. Roman gold, at first closely imitated in the fifth century'
			),
			wiki('Visigothic_coinage', [
				'The first coins, commonly known as the pseudo-imperial series, imitate contemporary Roman and Byzantine coinage, with copied legends. After 580 coins were issued in the name of the Visigothic kings.',
				'The tremissis was worth a third of a solidus'
			])
		]
	},
	{
		from: 'X-XMS',
		to: 'X-XEE',
		date: '0620',
		ratio: 0.3333333333333333,
		tier: 'C',
		note: 'Before the English struck gold of their own, Merovingian gold was the main coin in England: “roughly four continental gold pieces of the period c. 575–675 have been found in England for every Anglo-Saxon one”. The first English shillings were modelled on the Frankish third of a solidus. The ratio is that third (derived from the two weights).',
		cites: [
			book(
				'naismith-2017',
				43,
				'Merovingian gold circulated in England throughout this period, initially as the dominant component of the currency: roughly four continental gold pieces of the period c. 575–675 have been found in England for every Anglo-Saxon one'
			),
			book(
				'naismith-2017',
				49,
				'The bulk of early Anglo-Saxon gold coins are small and thick in format, like the Frankish pieces on which they are modelled.'
			)
		]
	},
	{
		from: 'X-CZG',
		to: 'X-PLK',
		date: '1369',
		ratio: 0.4495,
		tier: 'D',
		regional: true,
		note: 'Prague groschen were the large silver coin of southern Poland, and the unit for bigger payments, with silver pennies (denars) for small ones, 16 to the groschen from 1334. Casimir III struck a Kraków grosz of his own about 1367; Prague groschen went on passing beside it. A regional successor: no source gives a rate between the two. The ratio is their values in 1369 (derived).',
		cites: [
			book('paszkiewicz-2008', 28, [
				'napływowy grosz praski, służący jako jednostka walutowa większych transakcji',
				'12:1, a w tymże roku został zmieniony na 16:1'
			]),
			book(
				'paszkiewicz-2008',
				27,
				'Mamy więc grosz praski, realnie bitą w Kutnej Horze dużą monetę czeską, powszechną zwłaszcza w południowej części Polski'
			),
			wiki('Kraków grosz', 'the coin was introduced in 1367')
		]
	},
	{
		from: 'X-XFD',
		to: 'X-ESB',
		date: '0801',
		ratio: 240,
		tier: 'B',
		note: 'The Franks took Barcelona from the Muslims in 801 and brought their silver penny, of which 240 made the lliura. Arab coin had been the money there, and stayed beside it: at times in the 11th century gold dinars were over 90 per cent of recorded payments.',
		cites: [
			read(
				'Crusafont, M., Balaguer, A. M., & Grierson, P. (2013). Medieval European Coinage 6: The Iberian Peninsula. Cambridge University Press (excerpt), p. 3',
				'https://assets.cambridge.org/97813165/06745/excerpt/9781316506745_excerpt.pdf',
				'which was captured by a Carolingian army'
			),
			read(
				'Crusafont, M., Balaguer, A. M., & Grierson, P. (2013). Medieval European Coinage 6: The Iberian Peninsula. Cambridge University Press (excerpt), p. 6',
				'https://assets.cambridge.org/97813165/06745/excerpt/9781316506745_excerpt.pdf',
				[
					'a system of coinage and accounting derived from the Carolingian system',
					'came to represent more than 90 per cent of the money recorded in documented transactions',
					'the solidus, reckoned as 12 deniers, and the libra (pound), reckoned as 20 solidi'
				]
			)
		]
	},
	{
		from: 'X-FRR',
		to: 'X-ITA',
		date: '1815',
		ratio: 1,
		tier: 'B',
		note: 'Parma had used the French franc since France annexed the duchy in 1802, in place of an older Parman lira. The new lira of 1815 was made equal to the franc.',
		cites: [
			wiki('Parman lira', ['was replaced by the French franc', 'was equal to the French franc'])
		]
	},
	{
		from: 'X-AHK',
		to: 'X-MEP',
		date: '1906-08-28',
		ratio: 1,
		tier: 'B',
		note: 'Montenegro used foreign money until 1906, in the later 19th century mainly Austrian: the gulden, and from 1 May 1901 the crown. The perper’s first coins came out on 28 August 1906 at one to the crown, and Austrian money was to be exchanged by 15 October.',
		cites: [
			book(
				'fabris-2015',
				8,
				'The Austrian money – Fiorin was the main currency in Montenegro in the second half of the 19th century. Fiorin was the official means of calculation until 1 May 1901 when Austrian Krone was introduced.'
			),
			book(
				'fabris-2015',
				9,
				'Nickel and bronze coins were put into circulation on 28 August 1906. Simultaneously, the value of Montenegrin and Austrian coins was equalised, being 100 Para = 100 Hellers, i.e. 1 Krone.'
			)
		]
	},
	{
		from: 'X-XVT',
		to: 'X-XUD',
		date: '0711',
		ratio: 3.9248,
		tier: 'D',
		regional: true,
		note: 'The Visigoths’ gold coins were struck up to and into the first years of the Muslim conquest of 711. The new governors struck gold solidi of their own in the peninsula from 711–12, and by 720–21 dinars of the caliphs’ reformed kind. A regional successor. The ratio compares the tremissis’s gold (c. 710) with the Umayyad dinar’s (from 697) (derived).',
		cites: [
			book(
				'jonson-2014-2',
				319,
				'also minted gold coinage at multiple mints up to, and during the first few years of the Muslim conquest'
			),
			read(
				'Jonson, T. (2014), thesis on the early Islamic coinage of North Africa and the Iberian Peninsula, University of Oxford',
				'https://ora.ox.ac.uk/objects/uuid:0106e465-930c-43f4-9174-28ae143c9609',
				['102/720-21 to 108/726-27 for the Iberian Peninsula', 'Indiction X (92-3/711-12)']
			)
		]
	},
	{
		from: 'X-XFD',
		to: 'X-XLT',
		date: '1203',
		ratio: 50.156,
		tier: 'D',
		regional: true,
		note: 'After the Carolingian kings lost control of the mints, lords and abbeys struck their own deniers. Those of the abbey of Saint-Martin at Tours became royal when Philip II took Touraine, soon after 1203, and the livre tournois was 240 of them. A regional successor. The ratio compares the denier’s silver (c. 870) with the livre’s (1258) (derived).',
		cites: [
			wiki('Livre tournois', 'These deniers were first minted by the abbey of Saint Martin'),
			read(
				'Dérens, J. “Parisis, monnaie”, Encyclopædia Universalis',
				'https://www.universalis.fr/encyclopedie/parisis-monnaie/',
				[
					'privilège royal usurpé par les féodaux',
					"Il transforma l'atelier de Tours en atelier royal"
				]
			)
		]
	},
	{
		from: 'X-XFF',
		to: 'X-XFL',
		date: '1533',
		ratio: 0.1321,
		tier: 'D',
		regional: true,
		note: 'Florence reckoned in both: florins for large sums, lire for wages and food. In 1533 a gold scudo replaced the florin as the city’s gold coin. The lira stayed as the unit that gold was rated in; about 1500 a florin stood at seven lire. A regional successor. The ratio is their values in 1533, about 7½ lire to the florin (derived).',
		cites: [
			book('locatelli-2025', 29, 'it was eventually replaced by the Florentine gold scudo in 1533'),
			wiki(
				'Florentine florin',
				'by 1500 the florin had appreciated; seven lire amounted to one florin'
			)
		]
	},
	{
		from: 'X-XVD',
		to: 'X-XVL',
		date: '1797',
		ratio: 0.044167,
		tier: 'D',
		regional: true,
		note: 'Napoleon ended the Republic of Venice in 1797, and the ducat’s coinage with it. Venice had always rated its gold in lire; the provisional government’s new silver coin of 1797 was marked at 10 lire, and the lira lasted beside Italian and Austrian money until 1848. A regional successor. The ratio is their values in 1797, about 22.6 lire to the ducat (derived).',
		cites: [
			wiki(
				'Venetian ducat',
				'Venice struck ducats without them until Napoleon ended the Venetian Republic in 1797'
			),
			wiki(
				'Venetian lira',
				'The provisional government issued silver tolleros worth 10 lire piccole in 1797.'
			)
		]
	},
	{
		from: 'X-BEG',
		to: 'NLG',
		date: '1434',
		ratio: 0.16666666666666666,
		tier: 'B',
		note: 'In 1434 Philip the Good gave his Low Countries one coinage. Its guilder was 20 stuivers of two Flemish groats each, so six guilders made the Flemish pound of 240 groats.',
		cites: [
			wiki('Dutch guilder', [
				'equal to 2 Flemish grote or 3 Brabant grote',
				'The gulden, equal to 20 stuiver',
				'The gulden emerged as the official currency of the Burgundian Netherlands after the 1434 monetary reform done under Philip the Good.'
			])
		]
	},
	{
		from: 'X-BEB',
		to: 'NLG',
		date: '1434',
		ratio: 60,
		tier: 'B',
		note: 'In 1434 Philip the Good gave his Low Countries one coinage. Its guilder was 20 stuivers of three Brabant groats each, 60 groats in all.',
		cites: [
			wiki('Dutch guilder', [
				'equal to 2 Flemish grote or 3 Brabant grote',
				'The gulden, equal to 20 stuiver'
			])
		]
	},
	{
		from: 'X-CZG',
		to: 'X-DEI',
		date: '1566',
		ratio: 20.622,
		tier: 'D',
		regional: true,
		note: 'Ferdinand I stopped the Prague groschen in 1547 and put the silver tolar in its place, at 30 groschen. The Reichsthaler was the Empire’s standard form of that coin from 1566. Old groschen passed in Bohemia until a patent of 1644. A regional successor. The ratio compares the groschen’s silver at its last point (1485–1526) with the Reichsthaler’s (derived).',
		cites: [
			read(
				'Wikipedia (Czech), “Pražský groš”',
				'https://cs.wikipedia.org/wiki/Pra%C5%BEsk%C3%BD_gro%C5%A1',
				[
					'Ražbu groše ukončil roku 1547 Ferdinand I., kdy ji vystřídal stříbrný tolar',
					'1 tolar = 30 grošů',
					'teprve patent Ferdinanda III. roku 1644 definitivně ukončil jeho oběh'
				]
			)
		]
	},
	{
		from: 'X-XRG',
		to: 'X-DEI',
		date: '1566',
		ratio: 0.9067,
		tier: 'D',
		note: 'The Empire’s law of 1566 made the silver Reichsthaler its standard coin, at 68 kreuzer. It took the gold gulden’s place as the Empire’s large coin, though gold gulden were still struck into the 17th century. The ratio sets 68 kreuzer against the gold gulden’s 75 in the ordinance of 1559 (derived).',
		cites: [
			wiki('Reichsthaler', [
				'introduced by the Holy Roman Empire in 1566 for use in all German states',
				'fixed at 68 kreuzer'
			])
		]
	},
	{
		from: 'X-DEA',
		to: 'X-DET',
		date: '1815',
		ratio: 90.59504132231406,
		tier: 'D',
		regional: true,
		note: 'France took Cologne in 1794 and annexed the left bank of the Rhine in 1801. The albus still served for local accounts until the Congress of Vienna gave the city to Prussia in 1815, and Prussia’s thaler became its money. A regional successor. The ratio is the two units’ silver in 1815 (derived): the thaler’s 16.704 g over the albus’s 0.184 g, about 91 albus.',
		cites: [
			wiki('Cologne', [
				'In 1815, at the Congress of Vienna, Cologne was made part of the Kingdom of Prussia',
				'were officially incorporated into the French Republic'
			])
		]
	},
	{
		from: 'X-ESM',
		to: 'X-ESR',
		date: '1497',
		ratio: 34,
		tier: 'B',
		note: 'The ordinance of 1497 swept away Castile’s other silver coins and kept the real, worth 34 maravedís. The maravedí did not end: it became the small change of the real, and a unit for accounts until 1847.',
		cites: [
			wiki('Spanish real', [
				'a 1497 ordinance eliminated all other coins and retained the real',
				'subdivided into 34 maravedíes'
			]),
			wiki('Maravedí', 'The maravedí remained a money of account in Spain until 1847.')
		]
	},
	{
		from: 'MXP',
		to: 'MOP',
		date: '1906-01-27',
		ratio: 1,
		tier: 'C',
		note: 'Macau’s money was the silver dollar, mostly Mexican, which the Portuguese called the “pataca mexicana”. The pataca took its name and value in 1894, rated at 450 Portuguese réis. Notes in patacas came out on 27 January 1906, and foreign coin was outlawed. One for one, as the coin and the unit named after it.',
		cites: [
			wiki('Macanese pataca', [
				'It was known to the Portuguese as the pataca mexicana.',
				'at a rate of 1 pataca = 450 réis, equivalent to the Mexican peso',
				'On 27 January 1906, pataca notes in denominations of 1, 5, 50 and 100 were introduced and all foreign coinage was outlawed'
			])
		]
	},
	{
		from: 'X-XFD',
		to: 'X-DEO',
		date: '0962',
		ratio: 0.8586,
		tier: 'D',
		regional: true,
		note: 'Charlemagne’s single penny was the money of the German lands until about 950. In the 10th century mints with rights of their own began to strike pennies for their own regions; the earliest, such as the Otto-Adelheid pfennigs, still kept the Carolingian standard. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 877 CE with the newer one’s in 983 CE (derived).',
		cites: [
			wiki('Regional pfennig', [
				'began to appear in the 10th century after the period of the supra-regional pfennigs (mid-8th to mid-10th centuries)',
				'the earliest mintings of which still followed the Carolingian standard'
			])
		]
	},
	{
		from: 'X-DEO',
		to: 'X-DEF',
		date: '1400',
		ratio: 0.1571,
		tier: 'D',
		regional: true,
		note: 'There was never one German penny to replace. Once mints had their own rights, each region had its pfennig, and one region’s was “no longer necessarily worth a pfennig in another”. Frankfurt’s is one of these, not a later coin. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1050 with the newer one’s in 1349 (derived).',
		cites: [
			wiki('Regional pfennig', [
				'A pfennig or denarius from one region was no longer necessarily worth a pfennig in another region.',
				'different types of pfennig emerged'
			])
		]
	},
	{
		from: 'X-HUA',
		to: 'X-HUD',
		date: '1325',
		ratio: 135.6,
		tier: 'D',
		regional: true,
		note: 'King Charles Robert gave Hungary gold and large silver coins after years of war with its lords. From 1325 he struck a gold florin equal to that of Florence. Silver denars went on being struck beside it, and a large silver groat on the Prague pattern joined them. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1116 with the newer one’s in 1325 (derived).',
		cites: [
			read(
				'Markowitz, M., “Coins of Medieval Hungary: Part 2”, CoinWeek',
				'https://coinweek.com/world-coins/coins-of-medieval-hungary-part-2/',
				[
					'His gold florin, first struck in 1325, is identical in weight, fineness, and type',
					'modeled on the “Prague Groschen”',
					'The designs of the little silver denar, and the larger groschen'
				]
			),
			read(
				'Národná banka Slovenska, “700th anniversary of the introduction of gold coinage – the florin – in the Kingdom of Hungary”',
				'https://nbs.sk/en/banknotes-and-coins/euro-coins/collector-coins/700th-anniversary-of-the-introduction-ofgold-coinage-the-florin-in-the-kingdom-of-hungary/',
				'began with the introduction of the florin in 1325'
			)
		]
	},
	{
		from: 'X-NOP',
		to: 'X-DKM',
		date: '1387',
		ratio: 112.6,
		tier: 'D',
		regional: true,
		note: 'Norway’s own coinage stopped with King Olaf’s death in 1387, when it came under the Danish crown. Foreign coins filled the need, and the penny lived on only in accounts. In 1513 Norway took over the Lübeck way of counting in marks, which Denmark also used at times. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1066 with the newer one’s in 1424 (derived).',
		cites: [
			wiki('Norwegian penning', 'it remained as a unit of account in the kingdom until 1513'),
			doc('dewiki-luebische-mark', '1513 übernahm Norwegen die lübische Münzrechnung'),
			doc(
				'norges-bank-history',
				'For long periods no coins were minted in Norway, and monetary needs were then satisfied through import of foreign coins.'
			)
		]
	},
	{
		from: 'X-RSM',
		to: 'X-OTA',
		date: '1459',
		ratio: 0.8925,
		tier: 'D',
		regional: true,
		note: 'The Ottomans took Serbia’s silver mines one by one and struck akçes at them: at Skopje from 1422 and at Novo Brdo, a rich Serbian mine, from 1430. When the last Serbian state fell in 1459 its dinars ended, and Ottoman and other foreign coins remained. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1345 with the newer one’s in 1459 (derived).',
		cites: [
			book('pamuk-2000', 36, 'Novo Brdo (Novar on Ottoman coins) in 834 H/1430'),
			read(
				'National Bank of Serbia, “History of money in Serbia”',
				'https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/',
				[
					'During Ottoman rule, several mints of Ottoman currency operated in Novo Brdo, Kučajna and Belgrade.',
					'Until the fall of the Serbian Despotate under Ottoman rule in 1459, almost all Serbian medieval rulers minted coins'
				]
			)
		]
	},
	{
		from: 'X-XRP',
		to: 'X-FRR',
		date: '1808',
		ratio: 2.598,
		tier: 'C',
		note: 'France abolished the Republic of Ragusa in 1808 and its coins were no longer struck. Ragusa became part of France’s lands on the Adriatic, where French coins and paper money came into use. Austrian troops entered in January 1814, and Austrian money followed. No source gives a rate between the two: the ratio is their values in 1808 (derived).',
		cites: [
			book('hnb-money-croatia', 58, [
				'This territory came under French rule and the French coinage and paper money entered in circulation.',
				'The Dubrovnik currency was no longer minted.'
			]),
			wiki(
				'Republic of Ragusa',
				'On the afternoon of 28 January 1814, the Austrian and British troops made their way into the city'
			)
		]
	},
	{
		from: 'X-UAC',
		to: 'X-RUE',
		date: '1783',
		ratio: 385.7,
		tier: 'E',
		regional: true,
		note: 'The last khan, Şahin Giray, struck copper coins matched in weight to Russia’s from 1780 to 1783. Russia annexed Crimea in 1783 and turned his mint at Caffa into its own, which struck Russian kopecks at Feodosia in 1787 and 1788. A regional successor: no source gives a rate between the two. The ratio is the two coins’ silver in 1783 (derived), and the akçe’s is very uncertain.',
		cites: [
			read(
				'Wikipedia (Russian), “Таврический монетный двор”',
				'https://ru.wikipedia.org/wiki/%D0%A2%D0%B0%D0%B2%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%BD%D1%8B%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80',
				[
					'чеканившего в 1780—1783 годах под фактическим протекторатом Российской империи медные монеты европейского качества, ориентированные массой на монеты Екатерины II',
					'В 1787—1788 годах на переоснащенном монетном дворе чеканили 5 и 2 копеечные монеты ТМ.'
				]
			),
			wiki(
				'Crimean Khanate',
				'Catherine II intervened in the civil war, de facto annexing the whole peninsula'
			)
		]
	},
	{
		from: 'X-XCO',
		to: 'X-XAM',
		date: '1096',
		ratio: 22.64,
		tier: 'E',
		regional: true,
		note: 'When the caliphate of Córdoba broke up, over 20 small kingdoms, the taifas, struck coins of their own. Their silver sank until it was nearly pure copper. The Almoravids then took these kingdoms over, and struck their gold dinars at Seville from about 1096. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1013 with the newer one’s in 1058 (derived).',
		cites: [
			book('album-2011', 66, [
				'More than 20 small states produced coinage',
				'by the end of the 5th/11th century, most are nearly pure copper'
			]),
			book('album-2011', 79, [
				'Coins were struck at mints both in North Africa and in Spain',
				'after the first Spanish conquests in the 480s/1090s'
			]),
			wiki(
				'Almoravid dinar',
				'From around 1096, Almoravid dinars were struck in al-Andalus, starting in Seville.'
			)
		]
	},
	{
		from: 'X-INM',
		to: 'X-INO',
		date: '1854',
		ratio: 1.217,
		tier: 'E',
		note: 'Hyderabad’s rupees bore the Mughal emperor’s name until 1858. By 1853 private mints had debased them into several kinds. The Halli Sicca rupee of the 1850s replaced these, at the Delhi standard of fineness. No source gives a rate between the two: the ratio compares the older one’s value in 1823 with the newer one’s in 1854 (derived).',
		cites: [
			read(
				'Modern Hyderabad (Deccan) (1914), p. 140',
				'https://en.wikisource.org/wiki/Page:Modern_Hyderabad_(Deccan).djvu/152',
				[
					'the name of the King of Delhi was on Hyderabad coins until 1858 (the year after the Mutiny)',
					'No less than 26 mints coined money at that time'
				]
			),
			read(
				'Modern Hyderabad (Deccan) (1914), p. 141',
				'https://en.wikisource.org/wiki/Page:Modern_Hyderabad_(Deccan).djvu/153',
				'this currency, like that of the Delhi rulers, contained nine of silver and two of alloy'
			)
		]
	},
	{
		from: 'MXP',
		to: 'X-PHF',
		date: '1857',
		ratio: 1,
		tier: 'C',
		note: 'Spanish, Mexican and South American silver pesos were the coins of the Philippines. A mint was authorised for Manila in 1857 and opened in 1861. Mexican pesos went on beside its coins. One for one, as both were counted in pesos; no source gives a rate between the two.',
		cites: [
			read(
				'Kemmerer, E. W. (1916). Modern Currency Reforms. Macmillan, p. 246',
				'https://archive.org/details/cu31924013734508',
				'Twenty years later a royal decree authorized for Manila the first and only mint ever established in the Philippines. 2 It began operations in 1861'
			),
			read(
				'Kemmerer, E. W. (1916). Modern Currency Reforms. Macmillan, p. 247',
				'https://archive.org/details/cu31924013734508',
				'the Mexican silver money, which from very early times had circulated freely in the country'
			)
		]
	},
	{
		from: 'MXP',
		to: 'X-SKD',
		date: '1858',
		ratio: 1,
		tier: 'C',
		note: 'Mexican silver dollars were the main large coin in Sarawak. Its own dollar was set equal to one Mexican dollar in 1880, and was convertible into it. The ratio is the one of 1880.',
		cites: [
			read(
				'Zou, J., & Kim, G. (2022). Analyzing the monetary system of Sarawak, 1927–1941. Studies in Applied Economics 225. Johns Hopkins University, pp. 5–6',
				'https://sites.krieger.jhu.edu/iae/files/2022/12/Sarawak-Working-Paper.pdf',
				['September 1880 Sarawak $1 = 1 Mexican dollar', 'Mexican silver pesos (Mexican dollars)']
			)
		]
	},
	{
		from: 'X-ING',
		to: 'X-INV',
		date: '0750',
		ratio: 0.03038,
		tier: 'D',
		regional: true,
		note: 'Gupta silver was followed in the north by similar coins of the Maukharis and of Harsha, and by coins of Sasanian type. The Pratiharas’ dramma belongs to the Sasanian type. A regional successor. The ratio compares the Gupta dinar’s gold (461) with the dramma’s silver (c. 790), at a gold–silver ratio of about 8.45 to 1 around 750 (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 49',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'Far more important are the coins struck by Isanavarman, the Maukhari, and his successors, whose kingdom was in Bihar.'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 52',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'must have served as currency for the early Rajput states there for centuries'
			)
		]
	},
	{
		from: 'X-INV',
		to: 'X-IND',
		date: '1100',
		ratio: 0.625,
		tier: 'D',
		regional: true,
		note: 'The Tomaras, who seem at first to have held both Kanauj and Delhi, struck the bull-and-horseman coins of Delhi. Kanauj had been the Pratiharas’ capital. A regional successor. The ratio compares the two coins’ silver at the dramma’s last point (c. 956) and the Delhi coin’s first (c. 1145) (derived).',
		cites: [
			read(
				'Rapson, E. J. (1898). Indian Coins. Trübner, p. 31',
				'https://archive.org/details/indiancoins00raps',
				'to have held both Kanauj and Dehli'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 53',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'were also struck by the Tomara and Chauhan dynasties of Dehli'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 52',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'These have been attributed to the powerful Bhoja-deva of Kanauj (840-890)'
			)
		]
	},
	{
		from: 'X-INC',
		to: 'X-INT',
		date: '1299',
		ratio: 8,
		tier: 'C',
		note: 'Delhi’s generals took Gujarat in 1299. In 1318 Thakkura Pheru, who had worked at Delhi’s mint, priced Gujarat’s coins in tankas: one of the 1260s or 1270s went at eight to the tanka. The ratio is Pheru’s price.',
		cites: [
			read(
				'Sarma, S. R. (trans.). The Dravyaparīkṣā of Ṭhakkura Pherū (written 1318), p. 63',
				'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
				'wrested the whole of Gujarat from Karṇa'
			),
			read(
				'Sarma, S. R. (trans.). The Dravyaparīkṣā of Ṭhakkura Pherū (written 1318), p. 77',
				'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
				'price is eight [per Ṭaṃka]'
			),
			read(
				'Sarma, S. R. (trans.). The Dravyaparīkṣā of Ṭhakkura Pherū (written 1318)',
				'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
				'Arjunapurī of Arjunadeva Vāghela (r. 1264-1273).'
			)
		]
	},
	{
		from: 'X-VNQ',
		to: 'X-ICP',
		date: '1945',
		ratio: 6.5,
		tier: 'C',
		note: 'French piastres passed beside the strings of cash. A royal ordinance of 21 February 1934 fixed the piastre at six and a half strings. Cash was still used in Annam in 1942. The ratio is the official one of 1934; no rate is given for 1945.',
		cites: [
			read(
				'Sapèques et ligatures (press extracts). Entreprises coloniales, L’Éveil économique de l’Indochine, 1 April 1934, p. 4',
				'https://www.entreprises-coloniales.fr/inde-indochine/Sapeques_et_ligatures.pdf',
				'le taux de change des sapèques par rapport à la piastre indochinoise est fixé à six ligatures et demie'
			),
			read(
				'Sapèques et ligatures (press extracts). Entreprises coloniales, press report of 12 March 1942',
				'https://www.entreprises-coloniales.fr/inde-indochine/Sapeques_et_ligatures.pdf',
				"bien que n'ayant plus cours au Tonkin, sont toujours en circulation en Annam"
			)
		]
	},
	{
		from: 'X-MYJ',
		to: 'X-MYD',
		date: '1945',
		ratio: 52.725,
		tier: 'D',
		regional: true,
		note: 'Japan’s wartime notes were declared worthless in 1945 and were not exchanged. The Malayan dollar, used before the occupation, came back. A regional successor. The ratio is their values in 1945 (derived).',
		cites: [
			book('huff-2020', 110, [
				'The Philippines and Malaya both demonetized Japanese currency.',
				'Japanese scrip was declared worthless'
			])
		]
	},
	{
		from: 'X-BDT',
		to: 'X-INM',
		date: '1576',
		ratio: 1.0772,
		tier: 'D',
		regional: true,
		note: 'Bengal became a province of Akbar’s empire in 1576. Its sultans’ silver tanka gave way to the Mughal rupee. A regional successor. The ratio is the two coins’ silver for 1576 (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 85',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'till 1576, when Bengal became a province of Akbar’s empire'
			),
			read(
				'Karim, Md. R. Coins. Banglapedia',
				'https://en.banglapedia.org/index.php/Coins',
				'Bengal again came to be ruled by the Mughals as a province of the Delhi Emperor'
			),
			read(
				'Islam, S. Currency System. Banglapedia',
				'https://en.banglapedia.org/index.php/Currency_System',
				'The Mughal currency was named Rupee'
			)
		]
	},
	{
		from: 'X-XIG',
		to: 'X-XIS',
		date: '-0057',
		ratio: 3.918,
		tier: 'D',
		regional: true,
		note: 'The Indo-Scythian king Azes I ended the last Indo-Greek line in the eastern Punjab some time after 40 BCE. His people had already copied Greek coins. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 78 BCE with the newer one’s in 51 BCE (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 24',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				[
					'in the person of Hippostratos, in the Eastern Panjab, some time after 40',
					'are imitated from a round copper coin of'
				]
			)
		]
	},
	{
		from: 'X-XIS',
		to: 'X-INK',
		date: '0095',
		ratio: 8.381,
		tier: 'D',
		regional: true,
		note: 'Indo-Parthian kings ruled Taxila between the two, with coins of debased silver. The Kushans removed them between 45 and 64 CE, and later struck gold. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 35 BCE with the newer one’s in 95 CE (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 33',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'The deposition of Pacores, successor of Gondopharnes to the Pahlava kingdom of Taxila, must have taken place between the years A.D. 45 and A.D. 64, and was effected by Vima Kadphises'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 34',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				[
					'striking didrachms in debased silver',
					'This accounts for the disappearance of silver and the important place of gold in the Kushana coinage'
				]
			)
		]
	},
	{
		from: 'X-INA',
		to: 'X-XIG',
		date: '-0125',
		ratio: 0.7424,
		tier: 'D',
		regional: true,
		note: 'In the north-west, Greek settlers changed India’s punch-marked coinage greatly early in the second century BCE. Elsewhere the old coins went on for centuries. A regional successor: no source gives a rate between the two. The ratio compares their values in 126 BCE (derived).',
		cites: [
			read(
				'Rapson, E. J. (1898). Indian Coins. Trübner, pp. 2–3',
				'https://archive.org/details/indiancoins00raps',
				'In the N.W. the influence of the Greek settlers in the early part of the 2nd cent. b.c. greatly modified this coinage; but, in other parts of India, this primitive coinage continued for some centuries longer'
			)
		]
	},
	{
		from: 'X-INA',
		to: 'X-XWS',
		date: '0043',
		ratio: 0.58,
		tier: 'D',
		regional: true,
		note: 'The Satraps’ silver took over the old name: inscriptions call it kārṣāpaṇa, though it weighed only 34 to 36 grains, not 58. Small Greek silver coins passed there between the two. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1 BCE with the newer one’s in 43 CE (derived).',
		cites: [
			read(
				'Rapson, E. J. (1908). Catalogue of the Coins of the Andhra Dynasty, the Western Kṣatrapas, the Traikūṭaka Dynasty and the “Bodhi” Dynasty. British Museum, clxxxv',
				'https://archive.org/details/catalogueofcoins00brit',
				[
					'only weigh from 34 to 36 grains, instead of about 58 grains as would be theoretically required, is instructive',
					'Apollodotus and Menander which previously circulated in the same region'
				]
			)
		]
	},
	{
		from: 'X-XWS',
		to: 'X-ING',
		date: '0409',
		ratio: 16,
		tier: 'D',
		note: 'Chandragupta II overthrew the Western Satraps, and the Guptas then struck silver of the same type. A grant of 447–448 implies 16 silver rūpakas to the gold dināra. The ratio is that rate, for Gupta silver on the Satraps’ model. By their metal alone the gold coin was worth about 54 of the silver ones (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, pp. 46–47',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				[
					'His issues follow those of the conquered nation very closely',
					'Satraps by Chandragupta II. His issues follow those of the conquered nation very closely'
				]
			),
			read(
				'Rapson, E. J. (1898). Indian Coins. Trübner, p. 25',
				'https://archive.org/details/indiancoins00raps',
				'After the annexation of the kingdom of the Ksatrapas, the Guptas continued in this region the issue of a dated silver coinage'
			),
			read(
				'Basak, R. Baigram copper-plate inscription of the Gupta-year 128. Epigraphia Indica XXI, p. 80',
				'https://jainqq.org/pagetext/Epigraphia_Indica_Vol_21/032575/103',
				'Hence 1 full dināra will be equal to 16 rūpakas.'
			)
		]
	},
	{
		from: 'X-XWS',
		to: 'X-INZ',
		date: '0550',
		ratio: 0.9818,
		tier: 'E',
		regional: true,
		note: 'The Traikutakas and the Guptas kept up the Western Satraps’ silver coin in western India after them. Krishnaraja’s copied the last Gupta coins current around Nasik. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 409 CE with the newer one’s in 550 CE (derived).',
		cites: [
			read(
				'Rapson, E. J. (1908). Catalogue of the Coins of the Andhra Dynasty, the Western Kṣatrapas, the Traikūṭaka Dynasty and the “Bodhi” Dynasty. British Museum, clxxxv–clxxxvi',
				'https://archive.org/details/catalogueofcoins00brit',
				'a continuation of that of the Western Ksatrapas'
			),
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 31',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'The Guptas in their turn struck silver of the same type'
			),
			read(
				'Rapson, E. J. (1898). Indian Coins. Trübner, p. 27',
				'https://archive.org/details/indiancoins00raps',
				'which are imitated from the latest Gupta coins current in this locality'
			)
		]
	},
	{
		from: 'X-AFS',
		to: 'X-PKJ',
		date: '1031',
		ratio: 0.2969,
		tier: 'E',
		regional: true,
		note: 'Mahmud of Ghazni annexed the Punjab in 1021. His successors at Lahore struck small billon coins that kept the Shahis’ bull. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1001 with the newer one’s in 1031 (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 69',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'In 1021 the Panjab was annexed as a province of his dominions'
			),
			read(
				'Cunningham, A. (1894). Coins of Mediaeval India, pp. 65–66',
				'https://archive.org/details/india.history.resource.110895',
				'the Bull and Horseman types were continued by the Ghaznivide conquerors'
			)
		]
	},
	{
		from: 'X-PKJ',
		to: 'X-IND',
		date: '1186',
		ratio: 5.729,
		tier: 'E',
		regional: true,
		note: 'Muhammad of Ghor deposed the last Ghaznavid ruler of Lahore in 1186 or 1187, and then took Delhi. He went on striking bull-and-horseman coins there. A regional successor: no source gives a rate between the two. The ratio compares their values in 1186 (derived).',
		cites: [
			read(
				'Brown, C. J. (1922). The Coins of India. Association Press, p. 69',
				'https://archive.org/details/in.ernet.dli.2015.106920',
				'The last of these Ghaznavid princes of Lahor, Khusru Malik, was deposed in 1187 by Muhammad bin Sam of Ghor'
			),
			read(
				'Sarma, S. R. (trans.). The Dravyaparīkṣā of Ṭhakkura Pherū (written 1318), p. 6',
				'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
				'they adapted the fabric of existing Chauhan coinage'
			)
		]
	},
	{
		from: 'X-INU',
		to: 'X-INY',
		date: '1351',
		ratio: 0.9214,
		tier: 'D',
		regional: true,
		note: 'Vijayanagara took over the gold coin of the Chalukyas, with its boar, and so the coin was called varaha, “boar”. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1351 with the newer one’s in 1510 (derived).',
		cites: [
			read(
				'Elliot, W. (1886). Coins of Southern India. Trübner',
				'https://archive.org/details/in.ernet.dli.2015.189148',
				'its adoption by the succeeding dynasty of Vijayanagar, the name of the pieces in most of tho vernacular dialects has come to be that of varaha or boar piece'
			)
		]
	},
	{
		from: 'X-XGZ',
		to: 'X-MMS',
		date: '1752',
		ratio: 0.664,
		tier: 'E',
		regional: true,
		note: 'Silver by weight already passed beside ganza in Pegu in about 1512. By the nineteenth century small payments were in lead and large ones in silver. When ganza stopped is not known. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1569 with the newer one’s in 1752 (derived).',
		cites: [
			read(
				'Pires, T. (1944). The Suma Oriental of Tomé Pires (A. Cortesão, ed. and trans.). Hakluyt Society, p. 100',
				'https://archive.org/details/McGillLibrary-136385-182',
				'in Pegu one quarto is worth four vigas and a half'
			),
			read(
				'Phayre, A. P. (1882). Coins of Arakan, of Pegu, and of Burma. International Numismata Orientalia. Trübner, p. 38',
				'https://archive.org/details/internationalnu01marsgoog',
				'the circulating medium for small payments was generally uncoined lead, and for larger ones gold'
			)
		]
	},
	{
		from: 'X-MMA',
		to: 'X-MMS',
		date: '1784',
		ratio: 1.438,
		tier: 'D',
		regional: true,
		note: 'The Burmese governor struck the last Arakan coin in 1784, when Burma conquered the country. In Burma itself larger payments were in silver by weight. A regional successor: no source gives a rate between the two. The ratio compares their values in 1784 (derived).',
		cites: [
			read(
				'Phayre, A. P. (1882). Coins of Arakan, of Pegu, and of Burma. International Numismata Orientalia. Trübner, Coin No. 28',
				'https://archive.org/details/internationalnu01marsgoog',
				'This coin was issued by the Burmese governor in the name of his master. The date is equivalent to a.d. 1784, when the conquest of Arakan was effected.'
			),
			read(
				'Phayre, A. P. (1882). Coins of Arakan, of Pegu, and of Burma. International Numismata Orientalia. Trübner, p. 38',
				'https://archive.org/details/internationalnu01marsgoog',
				'the circulating medium for small payments was generally uncoined lead, and for larger ones gold'
			)
		]
	},
	{
		from: 'X-KHM',
		to: 'X-KHT',
		date: '1847',
		ratio: 7.306,
		tier: 'D',
		regional: true,
		note: 'King Ang Duong’s coins of the 1840s were the last made by Cambodians before the French protectorate. Older local silver, foreign coins and strings of cash had passed there until then. No rate between the silver coins is known. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 1720 with the newer one’s in 1847 (derived).',
		cites: [
			read(
				'Groslier, G. (1921). Recherches sur les Cambodgiens. Challamel, p. 30',
				'https://archive.org/details/recherchessurles01gros_0',
				'qui fut la dernière exécutée par les Cambodgiens avant l’établissement du Protectorat français'
			),
			read(
				'Moura, J. (1883). Le royaume du Cambodge, vol. 1. Leroux, p. 323',
				'https://archive.org/details/leroyaumeducamb00mourgoog',
				"est une pièce d'argent dont la valeur est de quatre ligatures"
			)
		]
	},
	{
		from: 'X-IDS',
		to: 'X-IDM',
		date: '1524',
		ratio: 1,
		tier: 'E',
		regional: true,
		note: 'Aceh struck its gold mas on Pasai’s model and conquered Pasai in 1524. The link is a model and a conquest; no rate between the two coins is known. A regional successor. The ratio is nominal.',
		cites: [
			read(
				'Leyten, J. (2004). Gold coins of Samudra-Pasai and Acheh. Jaarboek voor Munt- en Penningkunde 91, Summary',
				'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf',
				[
					'In 1524 Acheh conquered the area of Samudra-Pasai.',
					'to the popular model of Samudra-Pasai'
				]
			)
		]
	},
	{
		from: 'X-XMA',
		to: 'X-CNW',
		date: '1350',
		ratio: 0.0155,
		tier: 'E',
		regional: true,
		note: 'Chinese copper cash displaced Java’s small silver coins. By the mid-fourteenth century the court accepted it for taxes. In the 1510s all trade there was done in it. A regional successor: no source gives a rate between the two. The ratio compares the older one’s value in 849 CE with the newer one’s in 1368 (derived).',
		cites: [
			wiki(
				'Early Nusantara coins',
				'By the mid-14th century, there were so many pisis in circulation, that the Javanese court recognized them as official currency for tax purposes.'
			),
			read(
				'Groeneveldt, W. P. (1880). Notes on the Malay Archipelago and Malacca',
				'https://archive.org/details/notes-on-the-malay-archipelago',
				'Chinese copper coins of different dynasties are current here.'
			),
			read(
				'Pires, T. (1944). The Suma Oriental of Tomé Pires (A. Cortesão, ed. and trans.). Hakluyt Society, p. 181',
				'https://archive.org/details/McGillLibrary-136385-182',
				'and all the trade is done with these [coins]. Java has no coinage of gold or silver.'
			)
		]
	},
	{
		from: 'X-IDC',
		to: 'X-IDG',
		date: '1669',
		// Mas per guilder: 60 mas were 90 guilders, a mas 1½ (R-208).
		ratio: 2 / 3,
		tier: 'C',
		note: 'The Bongaya treaty of 1667 made Batavia’s Dutch money current at Makassar. In 1669 the Dutch counted 60 mas as 90 guilders, a guilder and a half each, and still did in 1691 (derived). The gold mas went on passing beside Dutch money; when it went out of use is not known.',
		cites: [
			read(
				'Netscher, E., & Chijs, J. A. van der (1864). De munten van Nederlandsch Indië, p. 187, quoting Cornelis Speelman’s memoir of 1669 (read on the page image)',
				'https://archive.org/details/verhandelingenv311864bata',
				'is nog pro reste schuldig 60 maas of 90 gulden.'
			),
			read(
				'Boxer, C. R. (1967). Francisco Vieira de Figueiredo: A Portuguese Merchant-Adventurer in South East Asia, 1624–1667. Nijhoff, p. 108 (read on the page image)',
				'https://library.oapen.org/handle/20.500.12657/32172',
				'The Uytrekening of 1691 values the Macassar maes at ½ rixdollar or 30 stuivers'
			),
			read(
				'Heeres, J. E., & Stapel, F. W. (eds.) (1931). Corpus Diplomaticum Neerlando-Indicum, vol. 2. Nijhoff, treaty of Bongaya, article 12, pp. 374–375 (read on the page images)',
				'https://archive.org/details/corpus-diplomaticum-neerlando-indicum-complete-vols-1-6',
				'De Hollantse munte, sodanigh als die op Batavia in rijcxdaelders, schellingen, dubbele stuijvers en pitjes gangbaar is, sal hier op Maccassar in eijgener waarde mede cours hebben'
			)
		]
	}
];
