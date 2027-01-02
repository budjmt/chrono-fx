/**
 * Citations for hand-curated data (curation.ts, overrides.ts): every entry names its source and
 * quotes the passage that supports it, and `checkCitations` confirms each quote appears in the
 * cited text. Nothing curated rests on unstated knowledge.
 *
 * Wikipedia articles are cached as API extracts under .cache/sources/wiki/ (`pnpm
 * data:citations` fetches missing ones); the check runs against that cache.
 *
 * Books and papers we have as PDFs (`BOOKS`, cited with `book`) are checked against their text,
 * page by page: each PDF's pages are read once into .cache/books/ (pdf_text.py, with OCR for
 * scanned pages). The PDFs themselves stay out of the repository: most are under copyright.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const WIKI_CACHE = resolve(root, '.cache/sources/wiki');

const USER_AGENT = 'chrono-fx (citation check)';

export interface Citation {
	/** Human-readable reference, e.g. Wikipedia, “Sri Lanka”. */
	citation: string;
	url: string;
	/** Verbatim passage(s) from the source that support the entry. */
	quote: string | string[];
	/** Wikipedia article title, when the source is Wikipedia (checked against the cache). */
	article?: string;
	/** A plain-text document in DOCS, when the source is one (checked against the cache). */
	doc?: DocId;
	/** A book or paper in BOOKS, when the source is one (checked against its PDF's text). */
	book?: BookId;
	/** With `book`: the page cited, as printed. The quote may run on to the next page. */
	page?: number;
	/** What a reader needs to know of the passage, in the app's words: shown under it where it is quoted, only. */
	context?: string;
	/** BCP 47 language of the passage, where its list (OLDER_HISTORIES) has others in another. */
	lang?: string;
}

/**
 * Documents cited for curated data, cached as text under .cache/sources/texts/. `url` is the page
 * cited; `text` the file fetched: plain text (a Project Gutenberg mirror), or a web page (`html`),
 * kept as its text without markup (`pageText`), for short quotes of pages under copyright.
 */
export const DOCS: Record<
	string,
	{ citation: string; url: string; text: string; html?: true; workbook?: string }
> = {
	// R-203. The Internet Archive's own text of its scan.
	'rennell-1948-africa': {
		citation:
			'Rennell of Rodd, Lord (1948). British Military Administration of Occupied Territories in Africa during the Years 1941–1947. London: HMSO',
		url: 'https://archive.org/details/brit-mil-admin-africa',
		text: 'https://archive.org/download/brit-mil-admin-africa/BritMilAdminAfrica_djvu.txt'
	},
	// R-194: one page of an open book whose reader needs a browser: save the page's own text from
	// one as .cache/sources/texts/<id>.txt. Quoted only.
	'bates-metcalf-1989-p424': {
		citation:
			'Bates, M. L., & Metcalf, D. M. (1989). Crusader coinage with Arabic inscriptions. In H. W. Hazard & N. P. Zacour (Eds.), A History of the Crusades, vol. VI (p. 424). Madison: University of Wisconsin Press',
		url: 'https://search.library.wisc.edu/digital/AXM6SCNSNSQBQB85/text/AWKEKYP2RGGJK29D',
		text: 'https://search.library.wisc.edu/digital/AXM6SCNSNSQBQB85/text/AWKEKYP2RGGJK29D'
	},
	// R-192: Venezuela's basket of prices (sources/cendas-basket.ts).
	'lapatilla-2014-10-28': {
		citation: 'La Patilla, “La canasta básica subió a 25.385,96 bolívares”, 2014-10-28',
		url: 'https://lapatilla.com/2014/10/28/canasta-basica-subio-a-25-38596-bolivares/',
		text: 'https://lapatilla.com/2014/10/28/canasta-basica-subio-a-25-38596-bolivares/',
		html: true
	},
	'lapatilla-2015-01-26': {
		citation: 'La Patilla, “La canasta básica familiar subió a 30.176,82 bolívares”, 2015-01-26',
		url: 'https://lapatilla.com/2015/01/26/la-canasta-basica-familiar-subio-a-30-17682-bolivares/',
		text: 'https://lapatilla.com/2015/01/26/la-canasta-basica-familiar-subio-a-30-17682-bolivares/',
		html: true
	},
	'lapatilla-2015-11-25': {
		citation:
			'La Patilla, “Canasta básica familiar subió a 110.116,47 bolívares en octubre”, 2015-11-25',
		url: 'https://lapatilla.com/2015/11/25/canasta-basica-familiar-subio-a-110-11647-bolivares-en-octubre/',
		text: 'https://lapatilla.com/2015/11/25/canasta-basica-familiar-subio-a-110-11647-bolivares-en-octubre/',
		html: true
	},
	'lapatilla-2016-01-25': {
		citation: 'La Patilla, “Canasta básica familiar subió a 139.273,68 bolívares”, 2016-01-25',
		url: 'https://lapatilla.com/2016/01/25/canasta-basica-familiar-subio-a-139-27368-bolivares/',
		text: 'https://lapatilla.com/2016/01/25/canasta-basica-familiar-subio-a-139-27368-bolivares/',
		html: true
	},
	'lapatilla-2016-08-22': {
		citation: 'La Patilla, “Canasta alimentaria familiar subió a 363.866,73 bolívares”, 2016-08-22',
		url: 'https://lapatilla.com/2016/08/22/canasta-alimentaria-familiar-subio-a-363-86673-bolivares/',
		text: 'https://lapatilla.com/2016/08/22/canasta-alimentaria-familiar-subio-a-363-86673-bolivares/',
		html: true
	},
	'lapatilla-2017-03-06': {
		citation:
			'La Patilla, “Alimentos y servicios cuestan 104 veces más que hace cinco años”, 2017-03-06',
		url: 'https://lapatilla.com/2017/03/06/alimentos-y-servicios-cuestan-104-veces-mas-que-hace-cinco-anos/',
		text: 'https://lapatilla.com/2017/03/06/alimentos-y-servicios-cuestan-104-veces-mas-que-hace-cinco-anos/',
		html: true
	},
	'lapatilla-2017-05-29': {
		citation:
			'La Patilla, “Durante gobierno de Maduro familias han pagado 123 veces más por alimentos”, 2017-05-29',
		url: 'https://lapatilla.com/2017/05/29/durante-gobierno-de-maduro-familias-han-pagado-123-veces-mas-por-alimentos/',
		text: 'https://lapatilla.com/2017/05/29/durante-gobierno-de-maduro-familias-han-pagado-123-veces-mas-por-alimentos/',
		html: true
	},
	'lapatilla-2017-11-20': {
		citation:
			'La Patilla, “Canasta Básica Familiar rozó los 6 millones de bolívares en octubre”, 2017-11-20',
		url: 'https://lapatilla.com/2017/11/20/canasta-basica-familiar-rozo-los-bs-6-millones-en-octubre/',
		text: 'https://lapatilla.com/2017/11/20/canasta-basica-familiar-rozo-los-bs-6-millones-en-octubre/',
		html: true
	},
	'lapatilla-2018-02-28': {
		citation:
			'La Patilla, “Al menos 1.179.756,87 bolívares diarios son necesarios para cubrir Canasta Básica Familiar”, 2018-02-28',
		url: 'https://lapatilla.com/2018/02/28/al-menos-1-179-75687-bolivares-diarios-son-necesarios-para-cubrir-canasta-basica-familiar/',
		text: 'https://lapatilla.com/2018/02/28/al-menos-1-179-75687-bolivares-diarios-son-necesarios-para-cubrir-canasta-basica-familiar/',
		html: true
	},
	// The digital assets' own documents, for their pages (sources/asset-facts.ts).
	'irwin-korea-2025': {
		citation:
			'Irwin, D. (2025). “From Hermit Kingdom to Miracle on the Han: Sources of Policy Change in Korea’s Trade Transformation”, KDI Journal of Economic Policy 47 (2)',
		url: 'https://kdijep.org/v.47/2/1/From+Hermit+Kingdom+to+Miracle+on+the+Han:+Sources+of+Policy+Change+in+Korea%E2%80%99s+Trade+Transformation',
		text: 'https://kdijep.org/v.47/2/1/From+Hermit+Kingdom+to+Miracle+on+the+Han:+Sources+of+Policy+Change+in+Korea%E2%80%99s+Trade+Transformation',
		html: true
	},
	'bitcoin-faq': {
		citation: 'Bitcoin.org, “Frequently Asked Questions”',
		url: 'https://bitcoin.org/en/faq',
		text: 'https://bitcoin.org/en/faq',
		html: true
	},
	'ethereum-eth': {
		citation: 'Ethereum.org, “What is ether (ETH)?”',
		url: 'https://ethereum.org/eth/',
		text: 'https://ethereum.org/eth/',
		html: true
	},
	'ethereum-ether': {
		citation: 'Ethereum.org, “Technical intro to ether”',
		url: 'https://ethereum.org/en/developers/docs/intro-to-ether/',
		text: 'https://ethereum.org/en/developers/docs/intro-to-ether/',
		html: true
	},
	'dogecoin-faq': {
		citation: 'Dogecoin Core, FAQ',
		url: 'https://github.com/dogecoin/dogecoin/blob/master/doc/FAQ.md',
		text: 'https://raw.githubusercontent.com/dogecoin/dogecoin/master/doc/FAQ.md'
	},
	'dogecoin-amount': {
		citation: 'Dogecoin Core’s source code, amount.h',
		url: 'https://github.com/dogecoin/dogecoin/blob/master/src/amount.h',
		text: 'https://raw.githubusercontent.com/dogecoin/dogecoin/master/src/amount.h'
	},
	'litecoin-amount': {
		citation: 'Litecoin Core’s source code, consensus/amount.h',
		url: 'https://github.com/litecoin-project/litecoin/blob/master/src/consensus/amount.h',
		text: 'https://raw.githubusercontent.com/litecoin-project/litecoin/master/src/consensus/amount.h'
	},
	'xrpl-what-is-xrp': {
		citation: 'XRP Ledger, “What is XRP?”',
		url: 'https://xrpl.org/docs/introduction/what-is-xrp',
		text: 'https://xrpl.org/docs/introduction/what-is-xrp',
		html: true
	},
	'xrpl-formats': {
		citation: 'XRP Ledger, “Currency Formats”',
		url: 'https://xrpl.org/docs/references/protocol/data-types/currency-formats',
		text: 'https://xrpl.org/docs/references/protocol/data-types/currency-formats',
		html: true
	},
	'solana-native-token': {
		citation: 'Solana’s source code, native-token/src/lib.rs',
		url: 'https://github.com/anza-xyz/solana-sdk/blob/master/native-token/src/lib.rs',
		text: 'https://raw.githubusercontent.com/anza-xyz/solana-sdk/master/native-token/src/lib.rs'
	},
	'circle-usdc-terms': {
		citation: 'Circle, “USDC Terms”',
		url: 'https://www.circle.com/legal/usdc-terms',
		text: 'https://www.circle.com/legal/usdc-terms',
		html: true
	},
	'tether-terms': {
		citation: 'Tether, “Terms of Sale and Service”',
		url: 'https://tether.to/en/legal/',
		text: 'https://tether.to/en/legal/',
		html: true
	},
	// R-051: rice in Suzhou, and the check of its grade. Quoted only.
	'wang-1992': {
		citation:
			'Wang, Y. (1992). Secular Trends of Rice Prices in the Yangzi Delta, 1638–1935. In T. G. Rawski & L. M. Li (eds.), Chinese History in Economic Perspective. Berkeley: University of California Press, Table 1.1, pp. 40–47',
		url: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft6489p0n6&chunk.id=d0e2119&doc.view=content',
		text: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft6489p0n6&chunk.id=d0e2119&doc.view=content',
		html: true
	},
	'luo-yang-2020': {
		citation:
			'罗畅, 杨建庭 (2020). 清乾隆朝初期（1736—1753年）长江流域粮价波动研究 (Grain prices in the Yangzi valley, 1736–1753). 重庆大学学报（社会科学版） 26(1), 236–247, table 1',
		url: 'https://web.archive.org/web/20200924154044/http://qks.cqu.edu.cn/html/cqdxskcn/2020/1/20200118.htm',
		text: 'http://qks.cqu.edu.cn/html/cqdxskcn/2020/1/20200118.htm',
		html: true
	},
	// R-127: issuers' pages on the coins and notes in circulation. Quoted only.
	// R-156: retail prices from 1850.
	// R-159: what the index for Sydney before 1901 covers. Table 28.4 of the Year Book 2003 points to it.
	'abs-yearbook-1995': {
		citation:
			'Australian Bureau of Statistics, Year Book Australia 1995, feature article on the Consumer Price Index (Internet Archive copy, 2015-12-26)',
		url: 'https://web.archive.org/web/20151226120521/http://www.abs.gov.au/Ausstats/abs@.nsf/Previousproducts/1301.0Feature%20Article111995?opendocument&tabname=Summary&prodno=1301.0&issue=1995&num=&view=',
		text: 'https://web.archive.org/web/20151226120521/http://www.abs.gov.au/Ausstats/abs@.nsf/Previousproducts/1301.0Feature%20Article111995?opendocument&tabname=Summary&prodno=1301.0&issue=1995&num=&view=',
		html: true
	},
	'abs-yearbook-2003': {
		citation:
			'Australian Bureau of Statistics, Year Book Australia 2003, table 28.4 (Internet Archive copy, 2025-04-30)',
		url: 'https://web.archive.org/web/20250430044627/https://www.abs.gov.au/ausstats/abs@.nsf/Previousproducts/09BFC87C87DC317FCA256CAE00166AB4',
		text: 'https://web.archive.org/web/20250430044627id_/https://www.abs.gov.au/ausstats/abs@.nsf/Previousproducts/09BFC87C87DC317FCA256CAE00166AB4',
		html: true
	},
	'snb-notes': {
		citation: 'Swiss National Bank, The current banknote series',
		url: 'https://www.snb.ch/en/the-snb/mandates-goals/cash/series-9',
		text: 'https://www.snb.ch/en/the-snb/mandates-goals/cash/series-9',
		html: true
	},
	'snb-coins': {
		citation: 'Swiss National Bank, Coins',
		url: 'https://www.snb.ch/en/the-snb/mandates-goals/cash/coins',
		text: 'https://www.snb.ch/en/the-snb/mandates-goals/cash/coins',
		html: true
	},
	'swissmint-circulation': {
		citation: 'Federal Mint Swissmint, Circulation coins',
		url: 'https://www.swissmint.ch/en/circulation-coins',
		text: 'https://www.swissmint.ch/en/circulation-coins',
		html: true
	},
	'bcc-billets': {
		citation: 'Banque Centrale du Congo, Connaître le franc congolais',
		url: 'https://www.bcc.cd/la-banque/billets-et-monnaie/connaitre-le-franc-congolais',
		text: 'https://www.bcc.cd/la-banque/billets-et-monnaie/connaitre-le-franc-congolais',
		html: true
	},
	'bon-notes': {
		citation: 'Bank of Namibia, Namibian notes',
		url: 'https://www.bon.com.na/Currency/Namibian-notes.aspx',
		text: 'https://www.bon.com.na/Currency/Namibian-notes.aspx',
		html: true
	},
	'cbn-legal-tender': {
		citation: 'Central Bank of Nigeria, Legal Tender',
		url: 'https://www.cbn.gov.ng/currency/legaltender.html',
		text: 'https://www.cbn.gov.ng/currency/legaltender.html',
		html: true
	},
	'cbn-1991-issue': {
		citation: 'Central Bank of Nigeria, 1991 Currency Issue',
		url: 'https://www.cbn.gov.ng/currency/Oldnotes/1991.html',
		text: 'https://www.cbn.gov.ng/currency/Oldnotes/1991.html',
		html: true
	},
	'lakdiva-2000r': {
		citation: 'Lakdiva, Sri Lanka 2025: Rs 2000, 75th anniversary of the Central Bank',
		url: 'https://www.notes.lakdiva.org.lk/commemorative/2025_cbsl75_2000r.html',
		text: 'https://www.notes.lakdiva.org.lk/commemorative/2025_cbsl75_2000r.html',
		html: true
	},
	'sundaytimes-lk-rs20': {
		citation: 'The Sunday Times (Sri Lanka), “New Rs. 20 coin to replace Rs.20 note”, 7 March 2021',
		url: 'https://www.sundaytimes.lk/210307/business-times/new-rs-20-coin-to-replace-rs-20-note-434302.html',
		text: 'https://www.sundaytimes.lk/210307/business-times/new-rs-20-coin-to-replace-rs-20-note-434302.html',
		html: true
	},
	'bon-n30': {
		citation: 'Bank of Namibia, N$30 note',
		url: 'https://www.bon.com.na/Currency/Namibian-notes/30-Dollar-Note.aspx',
		text: 'https://www.bon.com.na/Currency/Namibian-notes/30-Dollar-Note.aspx',
		html: true
	},
	'bon-coins': {
		citation: 'Bank of Namibia, Namibian coins',
		url: 'https://www.bon.com.na/Currency/Namibian-coins.aspx',
		text: 'https://www.bon.com.na/Currency/Namibian-coins.aspx',
		html: true
	},
	'cbs-notes-coins': {
		citation: 'Central Bank of Seychelles, Notes and coins',
		url: 'https://web.archive.org/web/20261214000000/https://www.cbs.sc/Currency/NotesAndCoins.html',
		text: 'https://web.archive.org/web/20261214000000id_/https://www.cbs.sc/Currency/NotesAndCoins.html',
		html: true
	},
	'nation-sc-old-notes': {
		citation: 'Seychelles Nation, 8 February 2018',
		url: 'https://www.nation.sc/article.html?id=257591',
		text: 'https://www.nation.sc/article.html?id=257591',
		html: true
	},
	'mri-sudan-notes': {
		citation: 'MRI Bankers’ Guide, Sudan – Low value notes demonetized, 17 August 2026',
		url: 'https://mriguide.com/sudan-low-value-notes-demonetized/',
		text: 'https://mriguide.com/sudan-low-value-notes-demonetized/',
		html: true
	},
	'cbe-currency': {
		citation: 'Central Bank of Eswatini, Currency',
		url: 'https://www.centralbank.org.sz/currency/',
		text: 'https://www.centralbank.org.sz/currency/',
		html: true
	},
	'cbj-coins': {
		citation: 'Central Bank of Jordan, Coins (المسكوكات)',
		url: 'https://www.cbj.gov.jo/AR/List/%D8%A7%D9%84%D9%85%D8%B3%D9%83%D9%88%D9%83%D8%A7%D8%AA',
		text: 'https://www.cbj.gov.jo/AR/List/%D8%A7%D9%84%D9%85%D8%B3%D9%83%D9%88%D9%83%D8%A7%D8%AA',
		html: true
	},
	'bok-notes': {
		citation: 'Bank of Korea, Introduction to banknotes',
		url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400053',
		text: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400053',
		html: true
	},
	'bok-commemorative': {
		citation: 'Bank of Korea, Commemorative currency',
		url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400358',
		text: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400358',
		html: true
	},
	// The bank's site has a bot check, and the page has since been rewritten without this passage (R-127).
	'thenational-png-2012': {
		citation:
			'The National (Papua New Guinea), “Central Bank withdrawing paper notes” (2012-11-23)',
		url: 'https://www.thenational.com.pg/central-bank-withdrawing-paper-notes/',
		text: 'https://www.thenational.com.pg/central-bank-withdrawing-paper-notes/',
		html: true
	},
	'rnz-png-toea-2007': {
		citation: 'RNZ, “Bank PNG clears air over coins, old bank notes mayhem” (2007-04-23)',
		url: 'https://www.rnz.co.nz/news/pacific/169368/bank-png-clears-air-over-coins,-old-bank-notes-mayhem',
		text: 'https://www.rnz.co.nz/news/pacific/169368/bank-png-clears-air-over-coins,-old-bank-notes-mayhem',
		html: true
	},
	'mediaguinee-bcrg-2024': {
		citation:
			'Central Bank of the Republic of Guinea, notice on the 25 and 50 franc notes of 1985, in Mediaguinee (2024-11-29)',
		url: 'https://mediaguinee.com/2024/11/retrait-de-la-circulation-des-billets-de-50-et-25-francs-guineens-de-la-serie-1985',
		text: 'https://mediaguinee.com/2024/11/retrait-de-la-circulation-des-billets-de-50-et-25-francs-guineens-de-la-serie-1985',
		html: true
	},
	'cbk-currency-services': {
		citation: 'Central Bank of Kenya, Currency Services (Internet Archive copy, 2025-11-11)',
		url: 'https://web.archive.org/web/20251111084549/https://www.centralbank.go.ke/currency-services/',
		text: 'https://web.archive.org/web/20251111084549id_/https://www.centralbank.go.ke/currency-services/',
		html: true
	},
	'cbi-coins': {
		citation: 'Central Bank of Iceland, Valid coins in circulation',
		url: 'https://cb.is/payments/banknotes-and-coin/valid-coins-in-circulation/',
		text: 'https://web.archive.org/web/20260412164152id_/https://cb.is/payments/banknotes-and-coin/valid-coins-in-circulation/',
		html: true
	},
	'cbtt-coins': {
		citation: 'Central Bank of Trinidad and Tobago, Current coins',
		url: 'https://www.central-bank.org.tt/currency/current-coins',
		text: 'https://web.archive.org/web/20250326213456id_/https://www.central-bank.org.tt/currency/current-coins',
		html: true
	},
	'cbi-notes': {
		citation: 'Central Bank of Iceland, Valid banknotes in circulation',
		url: 'https://cb.is/payments/banknotes-and-coin/valid-banknotes-in-circulation/',
		text: 'https://web.archive.org/web/20260811143945id_/https://cb.is/payments/banknotes-and-coin/valid-banknotes-in-circulation/',
		html: true
	},
	// R-117 regional DOCS: documents on single changes of rate. Quoted only.
	'bank-of-botswana-chronology': {
		citation: 'Bank of Botswana, Exchange Rate Chronology',
		url: 'https://bankofbotswana.bw/content/exchange-rate-chronology',
		text: 'https://bankofbotswana.bw/content/exchange-rate-chronology',
		html: true
	},
	'banque-de-france-africa': {
		citation: 'Banque de France, Africa–France partnership',
		url: 'https://www.banque-france.fr/en/banque-de-france/strong-transparent-governance/international-ecosystem/africa-France-partnership',
		text: 'https://www.banque-france.fr/en/banque-de-france/strong-transparent-governance/international-ecosystem/africa-France-partnership',
		html: true
	},
	'bcb-politica-cambial-1999': {
		citation:
			'Banco Central do Brasil, Análise do Mercado de Câmbio, first quarter 1999, Política cambial',
		url: 'https://www.bcb.gov.br/rex/MerCambio/Port/cambio991/1999-1Pol%C3%ADticaCambial.asp?frame=1',
		text: 'https://www.bcb.gov.br/rex/MerCambio/Port/cambio991/1999-1Pol%C3%ADticaCambial.asp?frame=1',
		html: true
	},
	'bceao-cfa-history': {
		citation: 'Central Bank of West African States (BCEAO), History of the CFA franc',
		url: 'https://www.bceao.int/en/content/history-cfa-franc',
		text: 'https://www.bceao.int/en/content/history-cfa-franc',
		html: true
	},
	'bcra-bandas': {
		citation: 'Banco Central de la República Argentina, Régimen de bandas cambiarias',
		url: 'https://www.bcra.gob.ar/regimen-de-bandas-cambiarias/',
		text: 'https://www.bcra.gob.ar/regimen-de-bandas-cambiarias/',
		html: true
	},
	'boi-2005-06-09': {
		citation: 'Bank of Israel, Press Release, 9 June 2005',
		url: 'https://boi.org.il/en/communication-and-publications/press-releases/press-release-the-prime-minister-the-minister-of-finance-and-the-governor-of-the-bank-of-israel-the-exchange-rate-band-vis-a-vis-the-currency-basket-is-abolished-with-immediate-effect/',
		text: 'https://boi.org.il/en/communication-and-publications/press-releases/press-release-the-prime-minister-the-minister-of-finance-and-the-governor-of-the-bank-of-israel-the-exchange-rate-band-vis-a-vis-the-currency-basket-is-abolished-with-immediate-effect/',
		html: true
	},
	'carnegie-sudan-2018': {
		citation:
			'Brendan Meighan, “What Sudan Can Learn From Egypt on Exchange Rate Policy”, Sada, Carnegie Endowment, 13 February 2018',
		url: 'https://carnegieendowment.org/sada/75529',
		text: 'https://carnegieendowment.org/sada/75529',
		html: true
	},
	'cbi-2023-02-07': {
		citation: 'Central Bank of Iraq, press release, 7 February 2023 (in Arabic)',
		url: 'https://cbi.iq/news/print_news/2229',
		text: 'https://cbi.iq/news/print_news/2229',
		html: true
	},
	'cbk-exchange-rate-policy': {
		citation: 'Central Bank of Kuwait, Exchange Rate Policy',
		url: 'https://www.cbk.gov.kw/en/monetary-policy/exchange-rate-policy',
		text: 'https://www.cbk.gov.kw/en/monetary-policy/exchange-rate-policy',
		html: true
	},
	'cbl-exchange-rate-history': {
		citation: 'Central Bank of Libya, exchange rate history',
		url: 'https://cbl.gov.ly/en/?p=8833',
		text: 'https://cbl.gov.ly/en/?p=8833',
		html: true
	},
	'cbr-fx-policy-history': {
		citation: 'Bank of Russia, The History of the Bank of Russia FX policy',
		url: 'https://www.cbr.ru/eng/dkp/about_inflation/history/',
		text: 'https://www.cbr.ru/eng/dkp/about_inflation/history/',
		html: true
	},
	'cbu-2017-09-04': {
		citation:
			'Central Bank of the Republic of Uzbekistan, press release, 4 September 2017 (in Russian)',
		url: 'https://cbu.uz/ru/press_center/news/38073/',
		text: 'https://cbu.uz/ru/press_center/news/38073/',
		html: true
	},
	'cnb-2017-04-06': {
		citation: 'Czech National Bank, Press Release, 6 April 2017',
		url: 'https://www.cnb.cz/en/cnb-news/press-releases/5d36fae9-3a7c-11e8-a804-5254004e4603/',
		text: 'https://www.cnb.cz/en/cnb-news/press-releases/5d36fae9-3a7c-11e8-a804-5254004e4603/',
		html: true
	},
	'cnb-faq-commitment': {
		citation: 'Czech National Bank, What was the exchange rate commitment?',
		url: 'https://www.cnb.cz/en/faq/What-was-the-exchange-rate-commitment',
		text: 'https://www.cnb.cz/en/faq/What-was-the-exchange-rate-commitment',
		html: true
	},
	// R-136: Nicaragua's córdoba in 1930–45, from La Gaceta as Justia transcribes it.
	'nic-aduanas-1932': {
		citation:
			'Nicaragua, Valor en córdobas de monedas extranjeras, No. 174, La Gaceta No. 22, 28 January 1932',
		url: 'https://nicaragua.justia.com/nacionales/resoluciones/valor-en-cordobas-de-monedas-extranjeras-5-jan-28-1932/gdoc/',
		text: 'https://nicaragua.justia.com/nacionales/resoluciones/valor-en-cordobas-de-monedas-extranjeras-5-jan-28-1932/gdoc/',
		html: true
	},
	'nic-decreto-15-1936': {
		citation:
			'Nicaragua, Decreto No. 15 sobre las divisas extranjeras provenientes de la exportación, La Gaceta No. 227, 16 October 1936',
		url: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/decreto-sobre-las-divisas-extranjeras-provenientes-de-la-exportacion-de-productos-nacionales-oct-16-1936/gdoc/',
		text: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/decreto-sobre-las-divisas-extranjeras-provenientes-de-la-exportacion-de-productos-nacionales-oct-16-1936/gdoc/',
		html: true
	},
	'nic-cambio-1937': {
		citation:
			'Nicaragua, Comisión de Control de Operaciones de Cambio, resolution of 16 March 1937, La Gaceta No. 60, 17 March 1937',
		url: 'https://nicaragua.justia.com/nacionales/resoluciones/reformase-el-decreto-ejecutivo-de-15-octubre-de-1936-sobre-tipo-de-cambio-mar-17-1937/gdoc/',
		text: 'https://nicaragua.justia.com/nacionales/resoluciones/reformase-el-decreto-ejecutivo-de-15-octubre-de-1936-sobre-tipo-de-cambio-mar-17-1937/gdoc/',
		html: true
	},
	'nic-divisas-1945': {
		citation:
			'Nicaragua, Decreto Ejecutivo No. 16 fixing the buying and selling rates of the dollar, La Gaceta No. 50, 6 March 1945',
		url: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/fijase-tipos-de-compras-y-venta-de-divisas-dolares-mar-6-1945/gdoc/',
		text: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/fijase-tipos-de-compras-y-venta-de-divisas-dolares-mar-6-1945/gdoc/',
		html: true
	},
	'convenio-cambiario-2-2003': {
		citation: 'Venezuela, Convenio Cambiario N° 2, Gaceta Oficial 37.625, 5 February 2003',
		url: 'https://venezuela.justia.com/federales/convenios-cambiarios/convenio-cambiario-n-2/gdoc/',
		text: 'https://venezuela.justia.com/federales/convenios-cambiarios/convenio-cambiario-n-2/gdoc/',
		html: true
	},
	'decreto-260-2002': {
		citation: 'Argentina, Decreto 260/2002, 8 February 2002',
		url: 'https://www.argentina.gob.ar/normativa/nacional/norma-72193/texto',
		text: 'https://www.argentina.gob.ar/normativa/nacional/norma-72193/texto',
		html: true
	},
	'decreto-71-2002': {
		citation: 'Argentina, Decreto 71/2002, 9 January 2002',
		url: 'https://www.argentina.gob.ar/normativa/nacional/norma-71543/texto',
		text: 'https://www.argentina.gob.ar/normativa/nacional/norma-71543/texto',
		html: true
	},
	'ecb-2020-07-10-bulgaria': {
		citation: 'European Central Bank, Communiqué on Bulgaria, 10 July 2020',
		url: 'https://www.ecb.europa.eu/press/pr/date/2020/html/ecb.pr200710~4aa5e3565a.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2020/html/ecb.pr200710~4aa5e3565a.en.html',
		html: true
	},
	'ecb-2020-07-10-croatia': {
		citation: 'European Central Bank, Communiqué on Croatia, 10 July 2020',
		url: 'https://www.ecb.europa.eu/press/pr/date/2020/html/ecb.pr200710_1~88c0f764e7.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2020/html/ecb.pr200710_1~88c0f764e7.en.html',
		html: true
	},
	'ecb-pr000117': {
		citation:
			'European Central Bank, Euro central rates and intervention rates in ERM II, 17 January 2000',
		url: 'https://www.ecb.europa.eu/press/pr/date/2000/html/pr000117.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2000/html/pr000117.en.html',
		html: true
	},
	'ecb-pr040628': {
		citation:
			'European Central Bank, Euro central rates and compulsory intervention rates in ERM II, 28 June 2004',
		url: 'https://www.ecb.europa.eu/press/pr/date/2004/html/pr040628.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2004/html/pr040628.en.html',
		html: true
	},
	'ecb-pr050502': {
		citation:
			'European Central Bank, Euro central rates and compulsory intervention rates in ERM II, 2 May 2005',
		url: 'https://www.ecb.europa.eu/press/pr/date/2005/html/pr050502.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2005/html/pr050502.en.html',
		html: true
	},
	'ecb-pr070319': {
		citation:
			'European Central Bank, Euro central rates and compulsory intervention rates in ERM II, 19 March 2007',
		url: 'https://www.ecb.europa.eu/press/pr/date/2007/html/pr070319.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2007/html/pr070319.en.html',
		html: true
	},
	'ecb-pr080529': {
		citation:
			'European Central Bank, Euro central rates and compulsory intervention rates in ERM II, 29 May 2008',
		url: 'https://www.ecb.europa.eu/press/pr/date/2008/html/pr080529_1.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/2008/html/pr080529_1.en.html',
		html: true
	},
	'ecb-pr981231-3': {
		citation:
			'European Central Bank, Euro central rates and intervention rates in ERM II, 31 December 1998',
		url: 'https://www.ecb.europa.eu/press/pr/date/1998/html/pr981231_3.en.html',
		text: 'https://www.ecb.europa.eu/press/pr/date/1998/html/pr981231_3.en.html',
		html: true
	},
	'elcano-balza-2010': {
		citation:
			'Ronald Balza Guanipa, "Hugo Chávez’s Third Devaluation", Elcano Royal Institute, 8 March 2010',
		url: 'https://realinstitutoelcano.org/en/analyses/hugo-chavezs-third-devaluation-ari',
		text: 'https://realinstitutoelcano.org/en/analyses/hugo-chavezs-third-devaluation-ari',
		html: true
	},
	'frb-h10-venezuela': {
		citation:
			'Board of Governors of the Federal Reserve System, H.10 Foreign Exchange Rates, historical rates for the Venezuelan bolívar',
		url: 'https://www.federalreserve.gov/releases/h10/hist/dat00_ve.htm',
		text: 'https://www.federalreserve.gov/releases/h10/hist/dat00_ve.htm',
		html: true
	},
	'gonzalez-corzo-2006': {
		citation: 'Mario A. González-Corzo, Delaware Review of Latin American Studies 7(2), 2006',
		url: 'https://www1.udel.edu/LAS/Vol7-2GonzalezCorzo.html',
		text: 'https://www1.udel.edu/LAS/Vol7-2GonzalezCorzo.html',
		html: true
	},
	'mnb-exchange-rate-regime': {
		citation: 'Magyar Nemzeti Bank, Exchange rate regime',
		url: 'https://www.mnb.hu/en/monetary-policy/monetary-policy-framework/exchange-rate-regime',
		text: 'https://www.mnb.hu/en/monetary-policy/monetary-policy-framework/exchange-rate-regime',
		html: true
	},
	'mnb-forint-devaluations': {
		citation: 'Magyar Nemzeti Bank, Official devaluations of the forint, 1990-2003',
		url: 'https://www.mnb.hu/en/statistics/statistical-data-and-information/statistical-time-series/exchange-rates/official-devaluations-of-the-forint-1990-2003',
		text: 'https://www.mnb.hu/en/statistics/statistical-data-and-information/statistical-time-series/exchange-rates/official-devaluations-of-the-forint-1990-2003',
		html: true
	},
	'monetary-frameworks-eritrea': {
		citation: 'Monetary Frameworks project (D. Cobham), Eritrea',
		url: 'https://monetaryframeworks.org/eritrea/',
		text: 'https://monetaryframeworks.org/eritrea/',
		html: true
	},
	'monetaryframeworks-turkmenistan': {
		citation: 'Monetary Frameworks, Turkmenistan',
		url: 'https://monetaryframeworks.org/countries/turkmenistan',
		text: 'https://monetaryframeworks.org/countries/turkmenistan',
		html: true
	},
	'nbrm-bis-2015': {
		citation:
			'National Bank of the Republic of Macedonia, speech on reserve management, 19 October 2015 (BIS)',
		url: 'https://www.bis.org/speeches/20151019-macedonia-s-central-bank-reserve-management-strategy',
		text: 'https://www.bis.org/speeches/20151019-macedonia-s-central-bank-reserve-management-strategy',
		html: true
	},
	'nbs-historical-rates': {
		citation: 'Národná banka Slovenska, Historical exchange rates',
		url: 'https://nbs.sk/en/news/historical-exchange-rates/',
		text: 'https://nbs.sk/en/news/historical-exchange-rates/',
		html: true
	},
	'nbs-history-1993-1999': {
		citation: 'Národná banka Slovenska, History of NBS monetary policy, 1993–1999',
		url: 'https://nbs.sk/en/monetary-policy/history-of-nbs-monetary-policy/1993-1999-independent-mp-of-the-nbs/',
		text: 'https://nbs.sk/en/monetary-policy/history-of-nbs-monetary-policy/1993-1999-independent-mp-of-the-nbs/',
		html: true
	},
	'nbu-2022-07-21': {
		citation: 'National Bank of Ukraine, Press Release, 21 July 2022',
		url: 'https://bank.gov.ua/en/news/all/nbu-zafiksuvav-ofitsiyniy-kurs-grivni-do-dolara-ssha-na-novomu-rivni-ta-vjiv-nizku-dodatkovih-zahodiv-dlya-zbalansuvannya-valyutnogo-rinku-ta-pidtrimannya-stiykosti-ekonomiki-v-umovah-viyni',
		text: 'https://bank.gov.ua/en/news/all/nbu-zafiksuvav-ofitsiyniy-kurs-grivni-do-dolara-ssha-na-novomu-rivni-ta-vjiv-nizku-dodatkovih-zahodiv-dlya-zbalansuvannya-valyutnogo-rinku-ta-pidtrimannya-stiykosti-ekonomiki-v-umovah-viyni',
		html: true
	},
	'nbu-2023-10-02': {
		citation: 'National Bank of Ukraine, Press Release, 2 October 2023',
		url: 'https://bank.gov.ua/en/news/all/nbu-vprovadjuye-kerovanu-gnuchkist-obminnogo-kursu-scho-posilit-stiykist-valyutnogo-rinku-ta-ekonomiki',
		text: 'https://bank.gov.ua/en/news/all/nbu-vprovadjuye-kerovanu-gnuchkist-obminnogo-kursu-scho-posilit-stiykist-valyutnogo-rinku-ta-ekonomiki',
		html: true
	},
	'rbf-press-2009-16': {
		citation: 'Reserve Bank of Fiji, Press Release No. 16, 15 April 2009',
		url: 'https://www.rbf.gov.fj/press-release-no-16-reserve-bank-announces-the-following-monetary-policy-changes/',
		text: 'https://www.rbf.gov.fj/press-release-no-16-reserve-bank-announces-the-following-monetary-policy-changes/',
		html: true
	},
	'safe-2010-07-30': {
		citation: 'State Administration of Foreign Exchange, 30 July 2010',
		url: 'https://www.safe.gov.cn/en/2010/0730/943.html',
		text: 'https://www.safe.gov.cn/en/2010/0730/943.html',
		html: true
	},
	// R-008: what a dollar cost in Turkmenistan. Free to use with a link.
	'hronikatm-2026-11': {
		citation:
			'Хроника Туркменистана (Chronicles of Turkmenistan), Курс доллара на черном рынке стабилизировался на отметке 18 манатов, 26 November 2026',
		url: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/',
		text: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/',
		html: true
	},
	// R-008: a report by the UN Development Programme whose own page can't be read by programs.
	'capital-eth-2026-12': {
		citation:
			'Capital (Addis Ababa), Ethiopia’s parallel market premium drops from 60.6% to 10%, edges up to 20% in late 2026, 23 December 2026',
		url: 'https://capitalethiopia.com/2026/12/23/ethiopias-parallel-market-premium-drops-from-60-6-to-10-edges-up-to-20-in-late-2026/',
		text: 'https://capitalethiopia.com/2026/12/23/ethiopias-parallel-market-premium-drops-from-60-6-to-10-edges-up-to-20-in-late-2026/',
		html: true
	},
	'sanaa-center-4740': {
		citation: "Sana'a Center for Strategic Studies, 2017",
		url: 'https://sanaacenter.org/publications/analysis/4740',
		text: 'https://sanaacenter.org/publications/analysis/4740',
		html: true
	},
	'tilleke-2022': {
		citation: 'Tilleke & Gibbins, Myanmar Increases Official Exchange Rates, 2022',
		url: 'https://www.tilleke.com/insights/myanmar-increases-official-exchange-rates-and-clarifies-currency-conversion-rules-for-exporters/',
		text: 'https://www.tilleke.com/insights/myanmar-increases-official-exchange-rates-and-clarifies-currency-conversion-rules-for-exporters/',
		html: true
	},
	'wb-uga-1995': {
		citation: 'World Bank, Uganda: The challenge of growth and poverty reduction, 1995',
		url: 'https://documents.worldbank.org/curated/en/262601468760239747/text/multi0page.txt',
		text: 'https://documents.worldbank.org/curated/en/262601468760239747/text/multi0page.txt'
	},
	'wb-iran-monitor-2018': {
		citation: 'World Bank, Iran Economic Monitor, Fall 2018',
		url: 'https://documents.worldbank.org/curated/en/676781543436287317/text/Iran-Economic-Monitor-Weathering-Economic-Challenges.txt',
		text: 'https://documents.worldbank.org/curated/en/676781543436287317/text/Iran-Economic-Monitor-Weathering-Economic-Challenges.txt'
	},
	'wb-myanmar-2023': {
		citation: 'World Bank, Myanmar Economic Monitor, January 2023',
		url: 'https://documents.worldbank.org/curated/en/099134001292342538/text/P1791060704c4d0720a7ac0c3c23f1b5b90.txt',
		text: 'https://documents.worldbank.org/curated/en/099134001292342538/text/P1791060704c4d0720a7ac0c3c23f1b5b90.txt'
	},
	'wb-sri-lanka-2022': {
		citation: 'World Bank, Sri Lanka Development Update, October 2022',
		url: 'https://documents.worldbank.org/curated/en/099052823154036369/text/P179559078517c0bd0bcc20748bed66c540.txt',
		text: 'https://documents.worldbank.org/curated/en/099052823154036369/text/P179559078517c0bd0bcc20748bed66c540.txt'
	},
	'wikipedia-mop': {
		citation: 'Wikipedia, "Macanese pataca"',
		url: 'https://en.wikipedia.org/wiki/Macanese_pataca',
		text: 'https://en.wikipedia.org/wiki/Macanese_pataca',
		html: true
	},
	'wikipedia-zwd': {
		citation: 'Wikipedia, “Zimbabwean dollar (1980–2009)”',
		url: 'https://en.wikipedia.org/wiki/Zimbabwean_dollar_(1980%E2%80%932009)',
		text: 'https://en.wikipedia.org/wiki/Zimbabwean_dollar_(1980%E2%80%932009)',
		html: true
	},
	'world-bank-zimbabwe-2021': {
		citation:
			'World Bank, Zimbabwe Economic Update: Overcoming Economic Challenges, Natural Disasters, and the Pandemic, 2021',
		url: 'https://documents.worldbank.org/curated/en/563161623257944434/text/Overcoming-Economic-Challenges-Natural-Disasters-and-the-Pandemic-Social-and-Economic-Impacts.txt',
		text: 'https://documents.worldbank.org/curated/en/563161623257944434/text/Overcoming-Economic-Challenges-Natural-Disasters-and-the-Pandemic-Social-and-Economic-Impacts.txt'
	},
	// End of R-117 DOCS.
	// R-115: inflation in Poland, Ethiopia and Zaire. Quoted only.
	'gus-cpi': {
		citation: 'Statistics Poland, Roczne wskaźniki cen towarów i usług konsumpcyjnych od 1950 r.',
		url: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/roczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych/',
		text: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/roczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych/',
		html: true
	},
	// The office's site was down on 2027-01-01. Its data file, archived 2025-06-11 and 2026-04-05, has the same figures.
	'gus-cpi-months': {
		citation:
			'Statistics Poland, Miesięczne wskaźniki cen towarów i usług konsumpcyjnych od 1982 r. (Internet Archive copy, 2017-05-15)',
		url: 'https://web.archive.org/web/20170515221127/http://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/miesieczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych-od-1982-roku',
		text: 'https://web.archive.org/web/20170515221127id_/http://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/miesieczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych-od-1982-roku',
		html: true
	},
	'cso-lc': {
		citation:
			'Central Statistical Office of Saint Lucia, Inflation Rates (Revised), 2020 to 2026 Q2',
		url: 'https://stats.gov.lc/subjects/economy/prices-and-price-indices/inflation-rates-revised-2020-to-2026-q2/',
		text: 'https://stats.gov.lc/subjects/economy/prices-and-price-indices/inflation-rates-revised-2020-to-2026-q2/',
		html: true
	},
	'wb-ethiopia-1999': {
		citation: 'World Bank, Ethiopia: Structural Adjustment Credit Project, 16 March 1999',
		url: 'https://documents.worldbank.org/curated/en/216421506445632798/text/multi-page.txt',
		text: 'https://documents.worldbank.org/curated/en/216421506445632798/text/multi-page.txt'
	},
	'wb-zaire-1987': {
		citation: 'World Bank, Zaire: Structural Adjustment Program Project, 29 May 1987',
		url: 'https://documents.worldbank.org/curated/en/773791468244562892/text/multi0page.txt',
		text: 'https://documents.worldbank.org/curated/en/773791468244562892/text/multi0page.txt'
	},
	'wb-zaire-1990': {
		citation: 'World Bank, Zaire: Industrial Sector Adjustment Project, 28 June 1990',
		url: 'https://documents.worldbank.org/curated/en/358971468914964095/text/multi-page.txt',
		text: 'https://documents.worldbank.org/curated/en/358971468914964095/text/multi-page.txt'
	},
	'wb-zaire-1993': {
		citation:
			'World Bank, Zaire: Seventh and Eighth Société Financière de Développement projects, 1 April 1993',
		url: 'https://documents.worldbank.org/curated/en/367461468027260443/text/multi-page.txt',
		text: 'https://documents.worldbank.org/curated/en/367461468027260443/text/multi-page.txt'
	},
	// R-006: laws and central banks' accounts behind changeovers. Quoted only.
	'cz-60-1993': {
		citation: 'Czech Republic, Act No. 60/1993 Coll., on the separation of the currency',
		url: 'https://www.zakonyprolidi.cz/cs/1993-60',
		text: 'https://www.zakonyprolidi.cz/cs/1993-60',
		html: true
	},
	'cz-61-1993': {
		citation: 'Czech Republic, Government Regulation No. 61/1993 Coll.',
		url: 'https://www.zakonyprolidi.cz/cs/1993-61',
		text: 'https://www.zakonyprolidi.cz/cs/1993-61',
		html: true
	},
	'cs-41-1953': {
		citation: 'Czechoslovakia, Act No. 41/1953 Coll., on the currency reform',
		url: 'https://www.zakonyprolidi.cz/cs/1953-41',
		text: 'https://www.zakonyprolidi.cz/cs/1953-41',
		html: true
	},
	'ar-2128-1991': {
		citation: 'Argentina, Decreto 2128/91',
		url: 'https://www.argentina.gob.ar/normativa/nacional/decreto-2128-1991-7384/texto',
		text: 'https://www.argentina.gob.ar/normativa/nacional/decreto-2128-1991-7384/texto',
		html: true
	},
	'ar-22707-1983': {
		citation: 'Argentina, Decree-Law 22.707 (1983)',
		url: 'https://www.argentina.gob.ar/normativa/nacional/norma-266066/texto',
		text: 'https://www.argentina.gob.ar/normativa/nacional/norma-266066/texto',
		html: true
	},
	'bcra-emisiones': {
		citation: 'Banco Central de la República Argentina, “Emisiones anteriores”',
		url: 'https://www.bcra.gob.ar/billetes-y-monedas-emisiones-anteriores/',
		text: 'https://www.bcra.gob.ar/billetes-y-monedas-emisiones-anteriores/',
		html: true
	},
	'cl-1123-1975': {
		citation: 'Chile, Decreto Ley 1.123 (1975)',
		url: 'https://www.bcn.cl/leychile/navegar?idNorma=6492',
		text: 'https://www.bcn.cl/leychile/navegar?idNorma=6492',
		html: true
	},
	'uy-636-1992': {
		citation: 'Uruguay, Decreto 636/992',
		url: 'https://www.impo.com.uy/bases/decretos/636-1992',
		text: 'https://www.impo.com.uy/bases/decretos/636-1992',
		html: true
	},
	'uy-530-1975': {
		citation: 'Uruguay, Decreto 530/975',
		url: 'https://impo.com.uy/bases/decretos/530-1975',
		text: 'https://impo.com.uy/bases/decretos/530-1975',
		html: true
	},
	'bo-6161-1962': {
		citation: 'Bolivia, Decreto Supremo 6161 of 13 July 1962 (republication)',
		url: 'https://www.pixilegal.com/normativa/decreto-6161-1962-07-13',
		text: 'https://www.pixilegal.com/normativa/decreto-6161-1962-07-13',
		html: true
	},
	'bo-901-1986': {
		citation: 'Bolivia, Ley 901 of 1986 (republication)',
		url: 'https://www.lexivox.org/norms/BO-L-901.xhtml',
		text: 'https://www.lexivox.org/norms/BO-L-901.xhtml',
		html: true
	},
	've-3548-2018': {
		citation: 'Venezuela, Decreto 3.548 of 2018 (republication of the Gaceta Oficial)',
		url: 'https://vlexvenezuela.com/vid/decreto-n-3-548-735551953',
		text: 'https://vlexvenezuela.com/vid/decreto-n-3-548-735551953',
		html: true
	},
	've-4553-2021': {
		citation: 'Venezuela, Decreto 4.553 of 2021 (republication of the Gaceta Oficial)',
		url: 'https://accesoalajusticia.org/decreto-que-establece-la-nueva-expresion-monetaria-a-partir-del-01-10-2021/',
		text: 'https://accesoalajusticia.org/decreto-que-establece-la-nueva-expresion-monetaria-a-partir-del-01-10-2021/',
		html: true
	},
	'hr-nn-37-1994-685': {
		citation: 'National Bank of Croatia, decision of 10 May 1994, Narodne novine 37/1994, item 685',
		url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/1994_05_37_685.html',
		text: 'https://narodne-novine.nn.hr/clanci/sluzbeni/1994_05_37_685.html',
		html: true
	},
	'ua-762-1996': {
		citation: 'Ukraine, Decree of the President No. 762/96, on the currency reform',
		url: 'https://zakon.rada.gov.ua/laws/show/762/96',
		text: 'https://zakon.rada.gov.ua/laws/show/762/96',
		html: true
	},
	'au-currency-act-1965': {
		citation: 'Australia, Currency Act 1965 (No. 95)',
		url: 'https://www.legislation.gov.au/C1965A00095/asmade/1965-12-10/text/original/epub/OEBPS/document_1/document_1.html',
		text: 'https://www.legislation.gov.au/C1965A00095/asmade/1965-12-10/text/original/epub/OEBPS/document_1/document_1.html',
		html: true
	},
	'boi-new-sheqel': {
		citation: 'Bank of Israel, “First Series of the New Sheqel”',
		url: 'https://boi.org.il/en/economic-roles/banknotes-and-coins/first-series-of-the-new-sheqel/',
		text: 'https://boi.org.il/en/economic-roles/banknotes-and-coins/first-series-of-the-new-sheqel/',
		html: true
	},
	'bcb-reforms': {
		citation: 'Banco Central do Brasil, “Brazilian Monetary System Reforms”',
		url: 'https://www.bcb.gov.br/ingles/museu-espacos/refmone-i.asp?frame=1',
		text: 'https://www.bcb.gov.br/ingles/museu-espacos/refmone-i.asp?frame=1',
		html: true
	},
	'br-9069-1995': {
		citation: 'Brazil, Lei 9.069 of 29 June 1995',
		url: 'https://www2.camara.leg.br/legin/fed/lei/1995/lei-9069-29-junho-1995-372117-normaatualizada-pl.html',
		text: 'https://www2.camara.leg.br/legin/fed/lei/1995/lei-9069-29-junho-1995-372117-normaatualizada-pl.html',
		html: true
	},
	'lv-transition': {
		citation: 'Bank of Latvia, “Transition from Latvian ruble to lats”',
		url: 'https://www.bank.lv/en/component/content/article/550-publications/3143-transition-from-latvian-ruble-to-lats',
		text: 'https://www.bank.lv/en/component/content/article/550-publications/3143-transition-from-latvian-ruble-to-lats',
		html: true
	},
	'bok-1953': {
		citation: 'Bank of Korea, history of the currency, 1953',
		url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400117',
		text: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400117',
		html: true
	},
	'bok-1962': {
		citation: 'Bank of Korea, history of the currency, 1962',
		url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400118',
		text: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400118',
		html: true
	},
	'bi-museum': {
		citation: 'Bank Indonesia, museum: money of the government and Bank Indonesia',
		url: 'https://www.bi.go.id/id/layanan/museum-bi/uang-pemerintahan-dan-bank-indonesia.aspx',
		text: 'https://www.bi.go.id/id/layanan/museum-bi/uang-pemerintahan-dan-bank-indonesia.aspx',
		html: true
	},
	'sarb-banknotes': {
		citation: 'South African Reserve Bank, “History of banknotes and coin”',
		url: 'https://www.resbank.co.za/en/home/what-we-do/banknotes-and-coin/history-of-banknotes-and-coin',
		text: 'https://www.resbank.co.za/en/home/what-we-do/banknotes-and-coin/history-of-banknotes-and-coin',
		html: true
	},
	'sarb-history': {
		citation: 'South African Reserve Bank, “History”',
		url: 'https://www.resbank.co.za/en/home/about-us/history',
		text: 'https://www.resbank.co.za/en/home/about-us/history',
		html: true
	},
	'norges-bank-history': {
		citation: 'Norges Bank, History of Norges Bank',
		url: 'https://www.norges-bank.no/en/topics/about/History/history-of-norges-bank/',
		text: 'https://www.norges-bank.no/en/topics/about/History/history-of-norges-bank/',
		html: true
	},
	'sarb-speech-1996': {
		citation: 'South African Reserve Bank, governor’s speech on the Bank’s history (1996)',
		url: 'https://www.resbank.co.za/en/home/publications/publication-detail-pages/speeches/speeches-by-governors/1996/290',
		text: 'https://www.resbank.co.za/en/home/publications/publication-detail-pages/speeches/speeches-by-governors/1996/290',
		html: true
	},
	'mg-pula-2005': {
		citation: '“Botswana devalues currency”, Mail & Guardian, 30 May 2005',
		url: 'https://mg.co.za/article/2005-05-30-botswana-devalues-currency',
		text: 'https://mg.co.za/article/2005-05-30-botswana-devalues-currency',
		html: true
	},
	'cnnturk-1958': {
		citation: 'CNN Türk, “Tarihte bugün: 4 Ağustos”',
		url: 'https://www.cnnturk.com/yasam/tarihte-bugun-4-agustos-240295',
		text: 'https://www.cnnturk.com/yasam/tarihte-bugun-4-agustos-240295',
		html: true
	},
	// R-113, R-100 (2026-12-24): laws and central banks' own accounts of changeovers and of single changes.
	'bnb-dates': {
		citation: 'Bulgarian National Bank, Важни дати (Important dates)',
		url: 'https://www.bnb.bg/AboutUs/AUHistory/AUHImportantDates/index.htm',
		text: 'https://www.bnb.bg/AboutUs/AUHistory/AUHImportantDates/index.htm',
		html: true
	},
	'ua-378-1991': {
		citation:
			'Ukraine, Cabinet of Ministers and National Bank, Resolution no. 378 of 28 December 1991 on reusable coupons',
		url: 'https://kodeksy.com.ua/print/norm_akt/source-%D0%9A%D0%9C%D0%A3/type-%D0%9F%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0/378-91-%D0%BF-28.12.1991.htm',
		text: 'https://kodeksy.com.ua/print/norm_akt/source-%D0%9A%D0%9C%D0%A3/type-%D0%9F%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0/378-91-%D0%BF-28.12.1991.htm',
		html: true
	},
	'uy-14316-1974': {
		citation: 'Uruguay, Decreto-Ley no. 14.316 of 16 December 1974, on the nuevo peso',
		url: 'https://www.impo.com.uy/bases/decretos-ley/14316-1974',
		text: 'https://www.impo.com.uy/bases/decretos-ley/14316-1974',
		html: true
	},
	'bb-cbb-book-42': {
		citation:
			'Central Bank of Barbados (2020). Both Sides of the Coin: The Story of the Central Bank of Barbados 1972–2017, p. 42',
		url: 'https://millerpublishing.net/publications/2020/HistoryoftheBank/42',
		text: 'https://millerpublishing.net/publications/2020/HistoryoftheBank/42',
		html: true
	},
	'bb-cbb-book-43': {
		citation:
			'Central Bank of Barbados (2020). Both Sides of the Coin: The Story of the Central Bank of Barbados 1972–2017, p. 43',
		url: 'https://millerpublishing.net/publications/2020/HistoryoftheBank/43',
		text: 'https://millerpublishing.net/publications/2020/HistoryoftheBank/43',
		html: true
	},
	'bm-bma-50': {
		citation:
			'Bermuda Monetary Authority, statement for its 50th anniversary, printed by Bernews, 20 February 2019',
		url: 'https://bernews.com/2019/02/bermuda-monetary-authority-celebrates-50-years/',
		text: 'https://bernews.com/2019/02/bermuda-monetary-authority-celebrates-50-years/',
		html: true
	},
	'cbe-about': {
		citation: 'Central Bank of Eswatini, History of the Bank',
		url: 'https://www.centralbank.org.sz/about/',
		text: 'https://www.centralbank.org.sz/about/',
		html: true
	},
	'cn-order-1955-02-21': {
		citation:
			'State Council of the People’s Republic of China, order of 21 February 1955 on issuing the new renminbi, People’s Daily, 21 February 1955 (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E4%BA%BA%E6%B0%91%E6%97%A5%E5%A0%B1/1955/02/21',
		text: 'https://zh.wikisource.org/wiki/%E4%BA%BA%E6%B0%91%E6%97%A5%E5%A0%B1/1955/02/21',
		html: true
	},
	'cn-order-1948-08-20': {
		citation:
			'President of the Republic of China, Emergency Decree on Finance and the Economy, Presidential Gazette no. 80, 20 August 1948 (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E7%B8%BD%E7%B5%B1%E5%91%BD%E4%BB%A4_(%E6%B0%91%E5%9C%8B37%E5%B9%B48%E6%9C%8820%E6%97%A5)',
		text: 'https://zh.wikisource.org/wiki/%E7%B8%BD%E7%B5%B1%E5%91%BD%E4%BB%A4_(%E6%B0%91%E5%9C%8B37%E5%B9%B48%E6%9C%8820%E6%97%A5)',
		html: true
	},
	'cn-order-1948-08-26': {
		citation:
			'President of the Republic of China, order of 26 August 1948 on putting public finance in order, Presidential Gazette no. 85, 26 August 1948 (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E7%B8%BD%E7%B5%B1%E4%BB%A4_(%E6%B0%91%E5%9C%8B37%E5%B9%B48%E6%9C%8826%E6%97%A5%E7%B7%8A%E6%80%A5%E8%99%95%E5%88%86)',
		text: 'https://zh.wikisource.org/wiki/%E7%B8%BD%E7%B5%B1%E4%BB%A4_(%E6%B0%91%E5%9C%8B37%E5%B9%B48%E6%9C%8826%E6%97%A5%E7%B7%8A%E6%80%A5%E8%99%95%E5%88%86)',
		html: true
	},
	'tw-court-39-364': {
		citation:
			'Supreme Court (Taiwan), judgment 39 Tai-Shang 364 (1950), citing art. 5(1) of the gold yuan measures (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E6%9C%80%E9%AB%98%E6%B3%95%E9%99%A239%E5%B9%B4%E5%8F%B0%E4%B8%8A%E5%AD%97%E7%AC%AC364%E8%99%9F%E6%B0%91%E4%BA%8B%E5%88%A4%E4%BE%8B',
		text: 'https://zh.wikisource.org/wiki/%E6%9C%80%E9%AB%98%E6%B3%95%E9%99%A239%E5%B9%B4%E5%8F%B0%E4%B8%8A%E5%AD%97%E7%AC%AC364%E8%99%9F%E6%B0%91%E4%BA%8B%E5%88%A4%E4%BE%8B',
		html: true
	},
	'cn-tael-motion-1933': {
		citation:
			'Central Political Council (China), motion abolishing the tael, 5 April 1933 (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E4%B8%AD%E6%94%BF%E6%9C%83%E9%80%9A%E9%81%8E%E5%BB%A2%E5%85%A9%E6%94%B9%E5%85%83',
		text: 'https://zh.wikisource.org/wiki/%E4%B8%AD%E6%94%BF%E6%9C%83%E9%80%9A%E9%81%8E%E5%BB%A2%E5%85%A9%E6%94%B9%E5%85%83',
		html: true
	},
	'cn-tael-notice-1933': {
		citation:
			'Shanghai Native Bankers’ Association, notice of 4 March 1933, quoting the Ministry of Finance’s order (Wikisource)',
		url: 'https://zh.wikisource.org/wiki/%E9%8C%A2%E6%A5%AD%E5%90%8C%E6%A5%AD%E5%85%AC%E6%9C%83%E9%80%9A%E5%91%8A_(%E6%B0%91%E5%9C%8B%E4%BA%8C%E5%8D%81%E4%BA%8C%E5%B9%B4%E4%B8%89%E6%9C%88%E5%9B%9B%E6%97%A5)',
		text: 'https://zh.wikisource.org/wiki/%E9%8C%A2%E6%A5%AD%E5%90%8C%E6%A5%AD%E5%85%AC%E6%9C%83%E9%80%9A%E5%91%8A_(%E6%B0%91%E5%9C%8B%E4%BA%8C%E5%8D%81%E4%BA%8C%E5%B9%B4%E4%B8%89%E6%9C%88%E5%9B%9B%E6%97%A5)',
		html: true
	},
	'tw-cbc-1949': {
		citation:
			'Central Bank of the Republic of China (Taiwan), 四萬舊台幣，一元新臺幣 (40,000 old Taiwan dollars, one new)',
		url: 'https://www.cbc.gov.tw/tw/cp-731-24678-8C2D6-1.html',
		text: 'https://www.cbc.gov.tw/tw/cp-731-24678-8C2D6-1.html',
		html: true
	},
	'ly-law-63-1971': {
		citation: 'Libyan Arab Republic, Law no. 63 of 1971, amending the Banks Law',
		url: 'https://lawsociety.ly/legislation/%d8%a7%d9%84%d9%82%d8%a7%d9%86%d9%88%d9%86-%d8%b1%d9%82%d9%85-63-%d9%84%d8%b3%d9%86%d8%a9-1971-%d9%85-%d8%a8%d8%b4%d8%a3%d9%86-%d8%aa%d8%b9%d8%af%d9%8a%d9%84-%d8%a8%d8%b9%d8%b6-%d8%a3%d8%ad%d9%83/',
		text: 'https://lawsociety.ly/legislation/%d8%a7%d9%84%d9%82%d8%a7%d9%86%d9%88%d9%86-%d8%b1%d9%82%d9%85-63-%d9%84%d8%b3%d9%86%d8%a9-1971-%d9%85-%d8%a8%d8%b4%d8%a3%d9%86-%d8%aa%d8%b9%d8%af%d9%8a%d9%84-%d8%a8%d8%b9%d8%b6-%d8%a3%d8%ad%d9%83/',
		html: true
	},
	'ly-law-4-1951': {
		citation: 'Libya, Law no. 4 of 1951 on Libyan currency, 24 October 1951',
		url: 'https://lawsociety.ly/?p=43068',
		text: 'https://lawsociety.ly/?p=43068',
		html: true
	},
	'ly-circular-15-1952': {
		citation: 'Libyan Currency Commission, Circular no. 15 of 1952, 11 March 1952',
		url: 'https://lawsociety.ly/?p=246068',
		text: 'https://lawsociety.ly/?p=246068',
		html: true
	},
	// R-097: the Biafran pound.
	'symes-biafra': {
		citation:
			'Symes, P. (1997). The Bank Notes of Biafra. International Bank Note Society Journal 36(4), updated edition',
		url: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/biafra.htm',
		text: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/biafra.htm',
		html: true
	},
	'liganda-cdkg': {
		citation: 'Liganda, “Monetary History: Katanga (Congo-Kinshasa)”, 1960–1963',
		url: 'https://liganda.ch/ligmohi/CDKG_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/CDKG_ccyunit.html',
		html: true
	},
	'fk-archives-treasury': {
		citation: 'Jane Cameron National Archives (Falkland Islands), Treasury',
		url: 'https://web.archive.org/web/2024/https://www.nationalarchives.gov.fk/online-collections/government/treasury',
		text: 'https://web.archive.org/web/2024/https://www.nationalarchives.gov.fk/online-collections/government/treasury',
		html: true
	},
	'rba-statements-1975': {
		citation:
			'Reserve Bank of Australia, Report and Financial Statements 1975, Main Public Statements',
		url: 'https://www.rba.gov.au/publications/annual-reports/rba/1975/main-public-statements.html',
		text: 'https://www.rba.gov.au/publications/annual-reports/rba/1975/main-public-statements.html',
		html: true
	},
	'us-proclamation-2072': {
		citation:
			'United States, Proclamation 2072, Fixing the Weight of the Gold Dollar, 31 January 1934',
		url: 'https://www.presidency.ucsb.edu/documents/proclamation-2072-fixing-the-weight-the-gold-dollar',
		text: 'https://www.presidency.ucsb.edu/documents/proclamation-2072-fixing-the-weight-the-gold-dollar',
		html: true
	},
	'hansard-gold-1925': {
		citation:
			'House of Commons Debates, 28 April 1925, vol. 183, cc. 52–58, Return to Gold Standard',
		url: 'https://api.parliament.uk/historic-hansard/commons/1925/apr/28/return-to-gold-standard',
		text: 'https://api.parliament.uk/historic-hansard/commons/1925/apr/28/return-to-gold-standard',
		html: true
	},
	'hk-yearbook-2000': {
		citation: 'Hong Kong Yearbook 2000, Appendix 18, Exchange Value of the Hong Kong Dollar',
		url: 'https://www.yearbook.gov.hk/2000/eng/appendices/app-18_content.htm',
		text: 'https://www.yearbook.gov.hk/2000/eng/appendices/app-18_content.htm',
		html: true
	},
	'vn-vgp-2009-11-25': {
		citation: 'Government of Viet Nam, Online Newspaper, 25 November 2009',
		url: 'https://en.baochinhphu.vn/vietnamese-central-bank-adjusts-interest-rate-1115420.htm',
		text: 'https://en.baochinhphu.vn/vietnamese-central-bank-adjusts-interest-rate-1115420.htm',
		html: true
	},
	'nacion-bandas-2006': {
		citation: 'La Nación (Costa Rica), 15 October 2006, quoting the Banco Central de Costa Rica',
		url: 'https://www.nacion.com/economia/costa-rica-modificara-sistema-cambiario-a-partir-del-martes/YZBLO4TMBFEGHBJKLJSZXVWOY4/story/',
		text: 'https://www.nacion.com/economia/costa-rica-modificara-sistema-cambiario-a-partir-del-martes/YZBLO4TMBFEGHBJKLJSZXVWOY4/story/',
		html: true
	},
	'aacb-madagascar': {
		citation: 'Association of African Central Banks, Banky Foiben’i Madagasikara',
		url: 'https://aacb.org/fr/book/export/html/327',
		text: 'https://aacb.org/fr/book/export/html/327',
		html: true
	},
	'su-decree-1947': {
		citation:
			'USSR, decree of 14 December 1947 on the currency reform, in translation (Seventeen Moments in Soviet History)',
		url: 'https://soviethistory.msu.edu/1947/end-of-rationing/end-of-rationing-texts/currency-reform-and-the-end-of-rationing/',
		text: 'https://soviethistory.msu.edu/1947/end-of-rationing/end-of-rationing-texts/currency-reform-and-the-end-of-rationing/',
		html: true
	},
	'hu-9000-1946': {
		citation: 'Hungary, Decree 9.000/1946 M.E.',
		url: 'https://net.jogtar.hu/jogszabaly?docid=94609000.MEC',
		text: 'https://net.jogtar.hu/jogszabaly?docid=94609000.MEC',
		html: true
	},
	'uz-up-870-1994': {
		citation: 'Uzbekistan, Presidential Decree No. UP-870 of 16 June 1994, items 1, 4 and 8',
		url: 'https://lex.uz/docs/292074',
		text: 'https://lex.uz/docs/292074',
		html: true
	},
	'uz-550-1993': {
		citation: 'Uzbekistan, Cabinet of Ministers Resolution No. 550 of 12 November 1993, item 1',
		url: 'https://lex.uz/docs/894866',
		text: 'https://lex.uz/docs/894866',
		html: true
	},
	// The decree in Azerbaijani is on the Central Bank's site (uploads.cbar.az), in a PDF whose letters the
	// reader mistakes for a garbled text layer; its items 1 and 3 say the same.
	'az-48-1992': {
		citation:
			'Azerbaijan, Presidential Decree No. 48 of 15 July 1992, items 1 and 3 (unofficial translation, LegalActs)',
		url: 'https://legalacts.az/ru/document/478/144346',
		text: 'https://legalacts.az/ru/document/478/144346',
		html: true
	},
	'hr-odluka-71-1991': {
		citation:
			'Croatia, Decision introducing the Croatian dinar, Narodne novine 71/1991, no. 1851, items VII and XII',
		url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/1991_12_71_1851.html',
		text: 'https://narodne-novine.nn.hr/clanci/sluzbeni/1991_12_71_1851.html',
		html: true
	},
	'ro-348-2004': {
		citation: 'Romania, Law No. 348 of 14 July 2004, art. 1',
		url: 'https://lege5.ro/Gratuit/gu3dmmrq/art-1-lege-348-2004?dp=ge2diobvgayti',
		text: 'https://lege5.ro/Gratuit/gu3dmmrq/art-1-lege-348-2004?dp=ge2diobvgayti',
		html: true
	},
	'si-gov-1991': {
		citation:
			'Government of Slovenia, Communication Office (2021), “8. 10. 1991: … uvedba tolarja”',
		url: 'https://www.gov.si/novice/2021-10-08-8-10-1991-moratorij-se-je-iztekel-uvedba-tolarja-in-nastop-slovenske-carine',
		text: 'https://www.gov.si/novice/2021-10-08-8-10-1991-moratorij-se-je-iztekel-uvedba-tolarja-in-nastop-slovenske-carine',
		html: true
	},
	'bw-bob-currency': {
		citation: 'Bank of Botswana, “History of Botswana Currency”',
		url: 'https://bankofbotswana.bw/content/history-botswana-currency',
		text: 'https://bankofbotswana.bw/content/history-botswana-currency',
		html: true
	},
	'bw-bob-rate-policy': {
		citation: 'Bank of Botswana, “History of Exchange Rate Policy in Botswana”',
		url: 'https://bankofbotswana.bw/content/history-exchange-rate-policy-botswana',
		text: 'https://bankofbotswana.bw/content/history-exchange-rate-policy-botswana',
		html: true
	},
	'rba-ar-1975-png': {
		citation: 'Reserve Bank of Australia, Annual Report 1975, “Papua New Guinea”',
		url: 'https://www.rba.gov.au/publications/annual-reports/rba/1975/papua-new-guinea.html',
		text: 'https://www.rba.gov.au/publications/annual-reports/rba/1975/papua-new-guinea.html',
		html: true
	},
	'kw-cbk-first-issue': {
		citation: 'Central Bank of Kuwait, “First Issue”',
		url: 'https://www.cbk.gov.kw/en/banknotes-and-coins/banknotes/first-issue',
		text: 'https://www.cbk.gov.kw/en/banknotes-and-coins/banknotes/first-issue',
		html: true
	},
	'bb-cbb-notes': {
		citation: 'Central Bank of Barbados, timeline of coins and notes',
		url: 'https://www.centralbank.org.bb/news/general-coins-notes',
		text: 'https://www.centralbank.org.bb/news/general-coins-notes',
		html: true
	},
	'zw-si-199-2006': {
		citation: 'Zimbabwe, Statutory Instrument 199 of 2006, Currency Revaluation Regulations, s. 3',
		url: 'https://hrlibrary.umn.edu/research/zimbabwe-currencyrevaluation.html',
		text: 'https://hrlibrary.umn.edu/research/zimbabwe-currencyrevaluation.html',
		html: true
	},
	'zw-si-109-2008': {
		citation:
			'Zimbabwe, Statutory Instrument 109 of 2008, Currency Revaluation and Issue of New Currency Regulations',
		url: 'https://www.law.co.zw/download/presidential-powers-temporary-measures-currency-revaluation-and-issue-of-new-currency-regulations-2008/',
		text: 'https://www.law.co.zw/download/presidential-powers-temporary-measures-currency-revaluation-and-issue-of-new-currency-regulations-2008/',
		html: true
	},
	'fj-rbf-50-years': {
		citation: 'Reserve Bank of Fiji, “50 years of Our Currency”',
		url: 'https://www.rbf.gov.fj/core-functions/currency-management/50-years-of-fijis-currency/',
		text: 'https://www.rbf.gov.fj/core-functions/currency-management/50-years-of-fijis-currency/',
		html: true
	},
	'ss-boss-notes': {
		citation: 'Bank of South Sudan, “South Sudan Bank Notes”',
		url: 'https://boss.gov.ss/bank-notes/',
		text: 'https://boss.gov.ss/bank-notes/',
		html: true
	},
	'ge-nbg-lari-30': {
		citation: 'National Bank of Georgia (2025), “30th Anniversary of the Lari”',
		url: 'https://nbg.gov.ge/en/media/news/natia-turnava-i-congratulate-the-entire-nation-on-the-30th-anniversary-of-the-lari-our',
		text: 'https://nbg.gov.ge/en/media/news/natia-turnava-i-congratulate-the-entire-nation-on-the-30th-anniversary-of-the-lari-our',
		html: true
	},
	'no-norges-bank-history': {
		citation: 'Norges Bank, “History of Norges Bank”',
		url: 'https://www.norges-bank.no/en/topics/about/history/history-of-norges-bank/',
		text: 'https://www.norges-bank.no/en/topics/about/history/history-of-norges-bank/',
		html: true
	},
	'no-norges-bank-1842': {
		citation: 'Norges Bank, “Sølvinnløsning til pari kurs først i 1842”',
		url: 'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e2-artikkel2/1842-/',
		text: 'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e2-artikkel2/1842-/',
		html: true
	},
	'mises-1922-austria': {
		citation:
			'Mises, L. von, “Austrian Empire: finance and banking”, Encyclopædia Britannica, 12th ed. (1922), in the Library of Economics and Liberty',
		url: 'https://www.econlib.org/library/Mises/msEnc.html?chapter_num=1',
		text: 'https://www.econlib.org/library/Mises/msEnc.html?chapter_num=1',
		html: true
	},
	'sudskivestak-devalvacije': {
		citation: 'Sudskivestak.rs (2016), “Denominacije i devalvacije dinara”',
		url: 'https://web.archive.org/web/20220707170259/http://blog.sudskivestak.rs/denominacije-i-devalvacije-dinara/',
		text: 'https://web.archive.org/web/20220707170259id_/http://blog.sudskivestak.rs/denominacije-i-devalvacije-dinara/',
		html: true
	},
	'kunalipa-srj': {
		citation: 'Kunalipa.com, “Povijesne tečajne liste: Dinar SR Jugoslavije 1991.–1997.”',
		url: 'https://www.kunalipa.com/katalog/tecaj/srj-dinar-1991-1997.php',
		text: 'https://www.kunalipa.com/katalog/tecaj/srj-dinar-1991-1997.php',
		html: true
	},
	'geldscheine-slowakei': {
		citation:
			'Bronnert, U., “Die Slowakische Republik – ein Staat von Hitlers Gnaden”, Geldscheine-Online',
		url: 'https://www.geldscheine-online.com/post/die-slowakische-republik-ein-staat-von-hitlers-gnaden',
		text: 'https://www.geldscheine-online.com/post/die-slowakische-republik-ein-staat-von-hitlers-gnaden',
		html: true
	},
	'geldscheine-serbien': {
		citation:
			'“Das Geldwesen Serbiens während der deutschen Militärverwaltung 1941–1944”, Geldscheine-Online',
		url: 'https://www.geldscheine-online.com/post/das-geldwesen-serbiens-w%C3%A4hrend-der-deutschen-milit%C3%A4rverwaltung-1941-1944',
		text: 'https://www.geldscheine-online.com/post/das-geldwesen-serbiens-w%C3%A4hrend-der-deutschen-milit%C3%A4rverwaltung-1941-1944',
		html: true
	},
	'geldscheine-ukraine': {
		citation:
			'Bronnert, U., “Zum Geldwesen der von der Wehrmacht besetzten sowjetischen Gebiete, Teil 3”, Geldscheine-Online',
		url: 'https://www.geldscheine-online.com/post/zum-geldwesen-der-von-der-wehrmacht-besetzten-sowjetischen-gebiete-teil-3',
		text: 'https://www.geldscheine-online.com/post/zum-geldwesen-der-von-der-wehrmacht-besetzten-sowjetischen-gebiete-teil-3',
		html: true
	},
	'chigi-diario-1848': {
		citation:
			'Chigi Albani, A., Diario del principe Agostino Chigi, vol. 2, p. 26 (1848), in Wikisource',
		url: 'https://it.wikisource.org/wiki/Pagina:Diario_del_principe_Agostino_Chigi_Albani_II.djvu/26',
		text: 'https://it.wikisource.org/wiki/Pagina:Diario_del_principe_Agostino_Chigi_Albani_II.djvu/26',
		html: true
	},
	'moscow-times-1990-rate': {
		citation: 'The Moscow Times, “Today in History, Nov. 1” (2013)',
		url: 'https://www.themoscowtimes.com/2013/11/01/today-in-history-nov-1-a29159',
		text: 'https://www.themoscowtimes.com/2013/11/01/today-in-history-nov-1-a29159',
		html: true
	},
	'ru-prlib-1961': {
		citation: 'Presidential Library (Russia), “Денежная реформа 1961 г.”',
		url: 'https://www.prlib.ru/history/618911',
		text: 'https://www.prlib.ru/history/618911',
		html: true
	},
	'iq-cbi-history': {
		citation: 'Central Bank of Iraq, “تاريخ البنك المركزي العراقي” (history of the bank)',
		url: 'https://cbi.iq/page/39',
		text: 'https://cbi.iq/page/39',
		html: true
	},
	'il-boi-currency-system': {
		citation: 'Bank of Israel, “The Israeli Currency System”',
		url: 'https://boi.org.il/en/economic-roles/coins/currency-system/',
		text: 'https://boi.org.il/en/economic-roles/coins/currency-system/',
		html: true
	},
	'sz-cbe-50': {
		citation: 'Central Bank of Eswatini, “Central Bank of Eswatini’s 50th Anniversary” (BIS, 2024)',
		url: 'https://www.bis.org/review/r240813l.htm',
		text: 'https://www.bis.org/review/r240813l.htm',
		html: true
	},
	'gm-cbg-currency': {
		citation: 'Central Bank of The Gambia, “Evolution of Currency in The Gambia”',
		url: 'https://www.cbg.gm/evolution-of-currency-in-the-gambia',
		text: 'https://www.cbg.gm/evolution-of-currency-in-the-gambia',
		html: true
	},
	'bundesbank-historical-amounts': {
		citation: 'Deutsche Bundesbank, “Purchasing power comparisons of historical monetary amounts”',
		url: 'https://www.bundesbank.de/en/statistics/economic-activity-and-prices/producer-and-consumer-prices/purchasing-power-comparisons-of-historical-monetary-amounts-795290',
		text: 'https://www.bundesbank.de/en/statistics/economic-activity-and-prices/producer-and-consumer-prices/purchasing-power-comparisons-of-historical-monetary-amounts-795290',
		html: true
	},
	'ua-nbu-uah-history': {
		citation: 'National Bank of Ukraine, “History of Hryvnia”',
		url: 'https://bank.gov.ua/en/uah/uah-history',
		text: 'https://bank.gov.ua/en/uah/uah-history',
		html: true
	},
	'kz-komissiya-1993': {
		citation:
			'Kazakhstan, State Commission for the Introduction of the National Currency, Resolution No. 1 of 12 November 1993, items 1–2',
		url: 'https://prg.kz/document?doc_id=30051633',
		text: 'https://prg.kz/document?doc_id=30051633',
		html: true
	},
	'sy-293-2025': {
		citation: 'Syria, Decree No. 293 of 24 December 2025, arts. 1 and 3, as published by SANA',
		url: 'https://sana.sy/presidency/2364708/',
		text: 'https://sana.sy/presidency/2364708/',
		html: true
	},
	'hu-1925-xxxv': {
		citation: 'Hungary, Act XXXV of 1925, § 17',
		url: 'https://net.jogtar.hu/ezer-ev-torveny?docid=92500035.TV',
		text: 'https://net.jogtar.hu/ezer-ev-torveny?docid=92500035.TV',
		html: true
	},
	'cs-91-1945': {
		citation: 'Czechoslovakia, Presidential Decree No. 91/1945 Coll., § 1',
		url: 'https://www.zakonyprolidi.cz/cs/1945-91',
		text: 'https://www.zakonyprolidi.cz/cs/1945-91',
		html: true
	},
	'cs-187-1919': {
		citation: 'Czechoslovakia, Act No. 187/1919 Coll., §§ 5–6',
		url: 'https://www.zakonyprolidi.cz/cs/1919-187',
		text: 'https://www.zakonyprolidi.cz/cs/1919-187',
		html: true
	},
	'de-staatsvertrag-1990': {
		citation:
			'Vertrag über die Schaffung einer Währungs-, Wirtschafts- und Sozialunion, 18 May 1990, art. 10(5)',
		url: 'https://www.gesetze-im-internet.de/wwsuvtr/BJNR205370990.html',
		text: 'https://www.gesetze-im-internet.de/wwsuvtr/BJNR205370990.html',
		html: true
	},
	'at-krone-1892': {
		citation:
			'Austria, Gesetz vom 2. August 1892, womit die Kronenwährung festgestellt wird, RGBl. No. 126/1892',
		url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003735&FassungVom=2000-01-01',
		text: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003735&FassungVom=2000-01-01',
		html: true
	},
	'at-krone-1892-ris': {
		citation:
			'Austria, Rechtsinformationssystem des Bundes, entry for RGBl. No. 126/1892 (Kronenwährung)',
		url: 'https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR11003768/NOR11003768.html',
		text: 'https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR11003768/NOR11003768.html',
		html: true
	},
	'at-schilling-1924': {
		citation: 'Austria, Schillingrechnungsgesetz of 20 December 1924, BGBl. No. 461/1924',
		url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003748&FassungVom=2004-12-31',
		text: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003748&FassungVom=2004-12-31',
		html: true
	},
	'de-muenzgesetz-1873': {
		citation:
			'German Empire, Münzgesetz of 9 July 1873, Reichs-Gesetzblatt 1873, p. 233, as transcribed by Wikisource',
		url: 'https://de.wikisource.org/wiki/M%C3%BCnzgesetz',
		text: 'https://de.wikisource.org/wiki/M%C3%BCnzgesetz',
		html: true
	},
	'de-reichswaehrung-1875': {
		citation:
			'German Empire, Verordnung, betreffend die Einführung der Reichswährung (22 September 1875), as transcribed by Wikisource',
		url: 'https://de.wikisource.org/wiki/Verordnung,_betreffend_die_Einf%C3%BChrung_der_Reichsw%C3%A4hrung',
		text: 'https://de.wikisource.org/wiki/Verordnung,_betreffend_die_Einf%C3%BChrung_der_Reichsw%C3%A4hrung',
		html: true
	},
	'no-nb-smu': {
		citation: 'Norges Bank, “Utdyping om den skandinaviske myntunion”',
		url: 'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e3-artikkel2/1873-/1875-utdyping-om-smu/',
		text: 'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e3-artikkel2/1873-/1875-utdyping-om-smu/',
		html: true
	},
	'bo-ley-1863': {
		citation: 'Bolivia, Ley de 29 de junio de 1863 (moneda nacional), in Lexivox',
		url: 'https://www.lexivox.org/norms/BO-L-18630629-6.xhtml',
		text: 'https://www.lexivox.org/norms/BO-L-18630629-6.xhtml',
		html: true
	},
	'hu-1892-xvii': {
		citation: 'Hungary, Act XVII of 1892 on the korona, §§ 10 and 22, in Ezer év törvényei',
		url: 'https://net.jogtar.hu/ezer-ev-torveny?docid=89200017.TV',
		text: 'https://net.jogtar.hu/ezer-ev-torveny?docid=89200017.TV',
		html: true
	},
	'rs-bsi-rsd': {
		citation:
			'“BSI changes alpha and numeric currency codes for the Republic of Serbia”, Global Custodian (3 November 2006)',
		url: 'https://www.globalcustodian.com/bsi-changes-alpha-and-numeric-currency-codes-for-the-republic-of-serbia/',
		text: 'https://www.globalcustodian.com/bsi-changes-alpha-and-numeric-currency-codes-for-the-republic-of-serbia/',
		html: true
	},
	'um-muniti-1972': {
		citation:
			'University of Malta, OAR@UM library record of A. Bonniċi, “Il-muniti l-ġodda u l-istorja ta’ Malta”, Leħen is-Sewwa (22 April 1972), abstract',
		url: 'https://www.um.edu.mt/library/oar/handle/123456789/48064',
		text: 'https://www.um.edu.mt/library/oar/handle/123456789/48064',
		html: true
	},
	'at-bka-1925': {
		citation: 'Austria, Federal Chancellery, “Jahr 1925”',
		url: 'https://www.bundeskanzleramt.gv.at/bundeskanzleramt/besuchen-sie-uns/gang-der-geschichte/1925.html',
		text: 'https://www.bundeskanzleramt.gv.at/bundeskanzleramt/besuchen-sie-uns/gang-der-geschichte/1925.html',
		html: true
	},
	'waley-170-poems': {
		citation:
			'Bai Juyi, “The Charcoal-Seller”, in Waley, A. (1918). A Hundred and Seventy Chinese Poems. London: Constable (Project Gutenberg)',
		url: 'https://www.gutenberg.org/ebooks/42290',
		text: 'https://www.gutenberg.org/cache/epub/42290/pg42290.txt'
	},
	// Papadopoli, Le monete di Venezia, vol. 1 (1893), Project Gutenberg #30164: the appendix's table of the
	// ducat's value in lire (R-077).
	// R-153: the zecchino in Venetian lire at dated points, 1472–1797.
	'lazari-1851': {
		citation:
			'Lazari, V. (1851). Le monete dei possedimenti veneziani di oltremare e di terraferma. Venice',
		url: 'https://www.gutenberg.org/ebooks/26866',
		text: 'https://www.gutenberg.org/cache/epub/26866/pg26866.txt'
	},
	// R-166: what a piece of guinée cloth was worth on the upper Senegal in 1863–64.
	'mage-1868': {
		citation:
			'Mage, E. (1868). Voyage dans le Soudan occidental (Sénégambie-Niger). Paris: Hachette (Project Gutenberg ebook 76506)',
		url: 'https://www.gutenberg.org/ebooks/76506',
		text: 'https://www.gutenberg.org/cache/epub/76506/pg76506.txt'
	},
	'papadopoli-1893': {
		citation:
			'Papadopoli Aldobrandini, N. (1893). Le monete di Venezia, vol. 1, appendix: the gold ducat’s value',
		url: 'https://www.gutenberg.org/ebooks/30164',
		text: 'https://mirrors.xmission.com/gutenberg/3/0/1/6/30164/30164-0.txt'
	},
	// Cicero, Against Verres, Yonge's translation (1851, public domain), Internet Archive's text.
	// R-104: Manila's highest and lowest sight rates on London, p. 647 (checked against a scan of the page).
	'foreman-1906': {
		citation:
			'Foreman, J. (1906). The Philippine Islands (3rd ed.). London: T. Fisher Unwin (Project Gutenberg ebook 22815)',
		url: 'https://www.gutenberg.org/ebooks/22815',
		text: 'https://www.gutenberg.org/cache/epub/22815/pg22815.txt'
	},
	'cia-factbook-1990': {
		citation: 'Central Intelligence Agency, The World Factbook 1990',
		url: 'https://www.gutenberg.org/ebooks/14',
		text: 'https://mirrors.xmission.com/gutenberg/1/14/14-0.txt'
	},
	'cia-factbook-1991': {
		citation: 'Central Intelligence Agency, The World Factbook 1991',
		url: 'https://www.gutenberg.org/ebooks/25',
		text: 'https://www.gutenberg.org/cache/epub/25/pg25.txt'
	},
	'cia-factbook-1995': {
		citation: 'Central Intelligence Agency, The World Factbook 1995',
		url: 'https://www.gutenberg.org/ebooks/571',
		text: 'https://mirrors.xmission.com/gutenberg/5/7/571/571-0.txt'
	},
	'cia-factbook-1999': {
		citation: 'Central Intelligence Agency, The World Factbook 1999',
		url: 'https://www.gutenberg.org/ebooks/27676',
		text: 'https://mirrors.xmission.com/gutenberg/2/7/6/7/27676/27676-0.txt'
	},
	// R-007: the Canadian Trade Commissioner in Havana, on what Cuba imported and paid.
	'cij-1934-1': {
		citation:
			'Department of Trade and Commerce, Canada (1934). Commercial Intelligence Journal, no. 1581, 19 May 1934, p. 833',
		url: 'https://archive.org/details/commercialinte1934p1cana',
		text: 'https://archive.org/download/commercialinte1934p1cana/commercialinte1934p1cana_djvu.txt'
	},
	'cij-1933-2': {
		citation:
			'Department of Trade and Commerce, Canada (1933). Commercial Intelligence Journal, no. 1545, 9 September 1933, p. 428',
		url: 'https://archive.org/details/commercialinte1933p2cana',
		text: 'https://archive.org/download/commercialinte1933p2cana/commercialinte1933p2cana_djvu.txt'
	},
	// The Irish money's rate against sterling, 1460–1695. Public domain (1810). Pages checked against the scan.
	// R-200: standards before 1800. All four are archive.org's or the site's own text.
	'botet-1908': {
		citation: 'Botet i Sisó, J. (1908). Les monedes catalanes, vol. 1. Institut d’Estudis Catalans',
		url: 'https://archive.org/details/lesmonedescatala01boteuoft',
		text: 'https://archive.org/download/lesmonedescatala01boteuoft/lesmonedescatala01boteuoft_djvu.txt'
	},
	'campaner-1879': {
		citation: 'Campaner y Fuertes, A. (1879). Numismática balear. Palma',
		url: 'https://archive.org/details/numismticbalear00fuergoog',
		text: 'https://archive.org/download/numismticbalear00fuergoog/numismticbalear00fuergoog_djvu.txt'
	},
	'schrotter-1910': {
		citation:
			'Schrötter, F. Frhr. von (1910). Das preußische Münzwesen im 18. Jahrhundert: Münzgeschichtlicher Teil, vol. 3, Das Geld des siebenjährigen Krieges (Acta Borussica)',
		url: 'https://archive.org/details/Krieges',
		text: 'https://archive.org/download/Krieges/Krieges_djvu.txt'
	},
	'almeida-1954-44': {
		citation:
			'Almeida, The History of High Ethiopia, in Beckingham & Huntingford (eds.), Some Records of Ethiopia 1593–1646 (1954)',
		url: 'https://archive.org/details/30081001257033',
		text: 'https://archive.org/download/30081001257033/00000154.txt'
	},
	'moreland-1923': {
		citation: 'Moreland, From Akbar to Aurangzeb (1923), Appendix D',
		url: 'https://archive.org/details/in.ernet.dli.2015.178889',
		text: 'https://archive.org/download/in.ernet.dli.2015.178889/2015.178889.From-Akbar-To-Aurangzeb_djvu.txt'
	},
	'ganesh-2009': {
		citation: 'Ganesh, Studies in Vijayanagar Coins (2009)',
		url: 'https://archive.org/details/studies-in-vijayanagar-coins',
		text: 'https://archive.org/download/studies-in-vijayanagar-coins/Studies%20in%20Vijayanagar%20Coins_djvu.txt'
	},
	'elliot-1886': {
		citation: 'Elliot, Coins of Southern India (1886)',
		url: 'https://archive.org/details/in.ernet.dli.2015.33608',
		text: 'https://archive.org/download/in.ernet.dli.2015.33608/2015.33608.Coins-Of-Southern-India_djvu.txt'
	},
	'ons-is-22': {
		citation:
			'Oriental Numismatic Society, Information Sheet 22 (1980), on the Hafsid coins of Tunisia',
		url: 'https://esnible.github.io/jons/IS_022.html',
		text: 'https://esnible.github.io/jons/IS_022.html',
		html: true
	},
	'luschin-1876': {
		citation: 'Luschin von Ebengreuth, Die Wiener Pfenninge, Numismatische Zeitschrift 8 (1876)',
		url: 'https://archive.org/details/numismatische-zeitschrift_1876_8',
		text: 'https://archive.org/download/numismatische-zeitschrift_1876_8/numismatische-zeitschrift_1876_8_djvu.txt'
	},
	'homan-1916': {
		citation: 'Hóman, Magyar pénztörténet 1000–1325 (1916)',
		url: 'https://archive.org/details/magyarpnztrt00hm',
		text: 'https://archive.org/download/magyarpnztrt00hm/magyarpnztrt00hm_djvu.txt'
	},

	'kruse-1808': {
		citation: 'Kruse, J. E. (1808). Allgemeiner und besonders Hamburgischer Contorist. Hamburg',
		url: 'https://archive.org/details/10227426bsb',
		text: 'https://archive.org/download/10227426bsb/10227426bsb_djvu.txt'
	},
	'plwiki-poniatowski-coins': {
		citation: 'Polish Wikipedia, “Monety Stanisława Augusta Poniatowskiego”',
		url: 'https://pl.wikipedia.org/wiki/Monety_Stanis%C5%82awa_Augusta_Poniatowskiego',
		text: 'https://pl.wikipedia.org/wiki/Monety_Stanis%C5%82awa_Augusta_Poniatowskiego',
		html: true
	},
	// The figures were read on the page images: the text layer garbles some of them.
	'sylhet-records': {
		citation: 'Sylhet District Records, letters of 1770–1785',
		url: 'https://archive.org/details/in.ernet.dli.2015.135622',
		text: 'https://archive.org/download/in.ernet.dli.2015.135622/2015.135622.Sylhet-District-Records_djvu.txt'
	},
	'colebrooke-1817': {
		citation:
			'Colebrooke, H. T., tr. (1817). Algebra, with Arithmetic and Mensuration, from the Sanscrit of Brahmegupta and Bháscara. London: John Murray',
		url: 'https://archive.org/details/algebrawitharith00brahuoft',
		text: 'https://archive.org/download/algebrawitharith00brahuoft/algebrawitharith00brahuoft_djvu.txt'
	},
	'alvares-1881': {
		citation:
			'Alvares, Narrative of the Portuguese Embassy to Abyssinia 1520–1527 (tr. Stanley, 1881)',
		url: 'https://archive.org/details/narrativeofportu00alvarich',
		text: 'https://archive.org/download/narrativeofportu00alvarich/narrativeofportu00alvarich_djvu.txt'
	},
	'leo-africanus-1896-3': {
		citation:
			'Leo Africanus, The History and Description of Africa (tr. Pory, 1600; ed. Brown, 1896), III',
		url: 'https://archive.org/details/historyanddescr04porygoog',
		text: 'https://archive.org/download/historyanddescr04porygoog/historyanddescr04porygoog_djvu.txt'
	},
	'major-1857': {
		citation: 'Major (ed.), India in the Fifteenth Century (1857), Abd-er-Razzak',
		url: 'https://archive.org/details/in.ernet.dli.2015.11543',
		text: 'https://archive.org/download/in.ernet.dli.2015.11543/2015.11543.India-In-The-Fifteenth-Century-Being-A-Collection-Of-Narratives-Of-Voyages-To-India-1857_djvu.txt'
	},
	'poncet-1709': {
		citation: 'Poncet, A Voyage to Æthiopia 1698–1700 (1709)',
		url: 'https://archive.org/details/bim_eighteenth-century_a-voyage-to-thiopia-ma_poncet-charles-jacques_1709',
		text: 'https://archive.org/download/bim_eighteenth-century_a-voyage-to-thiopia-ma_poncet-charles-jacques_1709/bim_eighteenth-century_a-voyage-to-thiopia-ma_poncet-charles-jacques_1709_djvu.txt'
	},
	'ma-huan-1451': {
		citation: '馬歡 (Ma Huan), 瀛涯勝覽, 蘇門答剌國 (Chinese Wikisource)',
		url: 'https://zh.wikisource.org/wiki/瀛涯勝覽',
		text: 'https://zh.wikisource.org/w/index.php?title=瀛涯勝覽&action=raw'
	},
	'mangi-yoram-4': {
		citation: '萬機要覽 (Man’gi yoram, 1808), 財用編四 (Chinese Wikisource)',
		url: 'https://zh.wikisource.org/wiki/萬機要覽/財用編四',
		text: 'https://zh.wikisource.org/w/index.php?title=萬機要覽/財用編四&action=raw'
	},
	'mangi-yoram-5': {
		citation: '萬機要覽 (Man’gi yoram, 1808), 財用編五 (Chinese Wikisource)',
		url: 'https://zh.wikisource.org/wiki/萬機要覽/財用編五',
		text: 'https://zh.wikisource.org/w/index.php?title=萬機要覽/財用編五&action=raw'
	},
	'sillokwiki-sangpyeong': {
		citation: 'Academy of Korean Studies, Sillokwiki, “상평통보” (Sangpyeong Tongbo)',
		url: 'https://dh.aks.ac.kr/sillokwiki/index.php/상평통보(常平通寶)',
		text: 'https://dh.aks.ac.kr/sillokwiki/index.php/상평통보(常平通寶)',
		html: true
	},
	'simon-1810': {
		citation:
			'Simon, J. (1810). Essay on Irish coins, and of the currency of foreign monies in Ireland (with Snelling’s supplement). Dublin: printed for the editors',
		url: 'https://archive.org/details/simonsessayonir01snelgoog',
		text: 'https://archive.org/download/simonsessayonir01snelgoog/simonsessayonir01snelgoog_djvu.txt'
	},
	// R-174: what Persia's silver coins weighed, 1629–1750, from Hanway's tables and the coins. Public domain (1887).
	'poole-1887': {
		citation:
			'Poole, R. S. (1887). The coins of the Shahs of Persia, Safavis, Afgháns, Efsháris, Zands, and Kájárs. British Museum',
		url: 'https://archive.org/details/coinsofshahsofp00brit',
		text: 'https://archive.org/download/coinsofshahsofp00brit/coinsofshahsofp00brit_djvu.txt'
	},
	// R-174: the tūmān in English money in the 1670s. Public domain (1698); the text layer keeps the long s as f.
	'fryer-1698': {
		citation:
			'Fryer, J. (1698). A new account of East-India and Persia, in eight letters, being nine years travels, begun 1672 and finished 1681. London: R. Chiswell',
		url: 'https://archive.org/details/ldpd_6420749_000',
		text: 'https://archive.org/download/ldpd_6420749_000/ldpd_6420749_000_djvu.txt'
	},
	// R-174: the standards of the Durrani rupee, 1747–1842. Short quotes only.
	'whitehead-1934': {
		citation:
			'Whitehead, R. B. (1934). Catalogue of coins in the Panjab Museum, Lahore, vol. III: Coins of Nādir Shāh and the Durrānī dynasty. Oxford: Clarendon Press',
		url: 'https://archive.org/details/in.ernet.dli.2015.502242',
		text: 'https://archive.org/download/in.ernet.dli.2015.502242/2015.502242.Catalogue-Of_djvu.txt'
	},
	'brooke-1916': {
		citation:
			'Brooke, G. C. (1916). A catalogue of English coins in the British Museum: The Norman kings (Vol. 1). British Museum',
		url: 'https://archive.org/details/catalogueofengli01brituoft',
		text: 'https://archive.org/download/catalogueofengli01brituoft/catalogueofengli01brituoft_djvu.txt'
	},
	// R-081: what the Goa gazette gives in rupees for sums in escudos. The quotes keep the text layer's spaces.
	'goa-gazette-1962': {
		citation: 'Boletim Oficial / Government Gazette (Goa), series III, no. 6, 8 February 1962',
		url: 'https://archive.org/details/in.goa.egaz.6162-6.SIII',
		text: 'https://archive.org/download/in.goa.egaz.6162-6.SIII/6162-6-SIII-OG_djvu.txt'
	},
	// R-079: the first groats of Brabant, under John I. Public domain (1891).
	'engel-serrure-1891-3': {
		citation:
			'Engel, A., and Serrure, R. (1891). Traité de numismatique du moyen âge, vol. 3. Paris: Leroux, pp. 1097–1098',
		url: 'https://archive.org/details/traitdenumisma03enge',
		text: 'https://archive.org/download/traitdenumisma03enge/traitdenumisma03enge_djvu.txt'
	},
	// R-175: money in Wadai, from two travellers. Public domain; the quotes keep the text layer's letters.
	'nachtigal-1889-3': {
		citation:
			'Nachtigal, G. (1889). Saharâ und Sûdân, vol. 3. Leipzig: Brockhaus, pp. 121, 162 and 269',
		url: 'https://archive.org/details/saharaundsudaner03nach',
		text: 'https://archive.org/download/saharaundsudaner03nach/saharaundsudaner03nach_djvu.txt'
	},
	'el-tounsy-1851': {
		citation:
			'El-Tounsy, M. (1851). Voyage au Ouadây, translated by Dr Perron. Paris: B. Duprat, pp. xv and 65',
		url: 'https://archive.org/details/rcin.org.pl.WA51_86975_PAN35790-r1851_Voyage_an_Ouaday_67433',
		text: 'https://archive.org/download/rcin.org.pl.WA51_86975_PAN35790-r1851_Voyage_an_Ouaday_67433/WA51_86975_PAN35790-r1851_Voyage_an_Ouaday_djvu.txt'
	},
	'round-1895': {
		citation:
			'Round, J. H. (1895). Feudal England: Historical studies on the XIth and XIIth centuries',
		url: 'https://archive.org/details/feudalenglandhis00rounuoft',
		text: 'https://archive.org/download/feudalenglandhis00rounuoft/feudalenglandhis00rounuoft_djvu.txt'
	},
	// Farm workers' minimum wages in England and Wales, from ministers' answers in the House of
	// Commons (R-034; Open Parliament Licence v3.0).
	// The UK's national minimum wage, adult rates (Crown copyright, Open Government Licence v3.0):
	// GOV.UK's page now (2019 on) and the Internet Archive's copies of it from 2014 (2005–2014) and
	// January 2019 (2012–2019).
	// Cripps, "The Structure of Prices in the Neo-Sumerian Economy (I)", CDLJ 2017:2 (CC BY 4.0).
	'dubberstein-1938': {
		citation:
			'Dubberstein, W. H. (1938). Comparative prices in later Babylonia (625–400 B.C.). American Journal of Semitic Languages and Literatures, 56(1), 20–43 (Chicago dissertation, 1934), archive.org text',
		url: 'https://archive.org/details/IA41548403_0074',
		text: 'https://archive.org/download/IA41548403_0074/IA41548403_0074_djvu.txt'
	},
	'pipe-roll-26': {
		citation:
			'The Great Roll of the Pipe for the Twenty-third Year of the Reign of King Henry the Second, A.D. 1176–1177 (Pipe Roll Society, vol. 26, 1905; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety26pipeuoft',
		text: 'https://archive.org/download/piperollsociety26pipeuoft/piperollsociety26pipeuoft_djvu.txt'
	},
	'pipe-roll-27': {
		citation:
			'The Great Roll of the Pipe for the Twenty-fourth Year of the Reign of King Henry the Second, A.D. 1177–1178 (Pipe Roll Society, vol. 27, 1906; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety27pipeuoft',
		text: 'https://archive.org/download/piperollsociety27pipeuoft/piperollsociety27pipeuoft_djvu.txt'
	},
	'pipe-roll-28': {
		citation:
			'The Great Roll of the Pipe for the Twenty-fifth Year of the Reign of King Henry the Second, A.D. 1178–1179 (Pipe Roll Society, vol. 28, 1907; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety28pipeuoft',
		text: 'https://archive.org/download/piperollsociety28pipeuoft/piperollsociety28pipeuoft_djvu.txt'
	},
	'pipe-roll-29': {
		citation:
			'The Great Roll of the Pipe for the Twenty-sixth Year of the Reign of King Henry the Second, A.D. 1179–1180 (Pipe Roll Society, vol. 29, 1908; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety29pipeuoft',
		text: 'https://archive.org/download/piperollsociety29pipeuoft/piperollsociety29pipeuoft_djvu.txt'
	},
	'pipe-roll-30': {
		citation:
			'The Great Roll of the Pipe for the Twenty-seventh Year of the Reign of King Henry the Second, A.D. 1180–1181 (Pipe Roll Society, vol. 30, 1909; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety30pipeuoft',
		text: 'https://archive.org/download/piperollsociety30pipeuoft/piperollsociety30pipeuoft_djvu.txt'
	},
	'pipe-roll-34': {
		citation:
			'The Great Roll of the Pipe for the Thirty-first Year of the Reign of King Henry the Second, A.D. 1184–1185 (Pipe Roll Society, vol. 34, 1913; public domain), archive.org text',
		url: 'https://archive.org/details/piperollsociety34pipeuoft',
		text: 'https://archive.org/download/piperollsociety34pipeuoft/piperollsociety34pipeuoft_djvu.txt'
	},
	// R-089: cattle as the Greeks' measure of value. Public domain; Project Gutenberg #66160.
	'ridgeway-1892': {
		citation:
			'Ridgeway, W. (1892). The Origin of Metallic Currency and Weight Standards. Cambridge University Press, ch. I',
		url: 'https://www.gutenberg.org/ebooks/66160',
		text: 'https://www.gutenberg.org/cache/epub/66160/pg66160.txt'
	},
	// R-030: Cuba's money in 1896–98. Public domain; Project Gutenberg #41463.
	'porter-1899': {
		citation: 'Porter, R. P. (1899). Industrial Cuba. New York: Putnam, ch. II',
		url: 'https://www.gutenberg.org/ebooks/41463',
		text: 'https://www.gutenberg.org/cache/epub/41463/pg41463.txt'
	},
	'perrin-solon': {
		citation:
			'Plutarch, Solon 23.3, in Lives, vol. I, translated by B. Perrin (1914), Perseus Digital Library (CC BY-SA)',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A2008.01.0060%3Achapter%3D23%3Asection%3D3',
		text: 'https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0007/tlg007/tlg0007.tlg007.perseus-eng2.xml',
		html: true
	},
	// R-128: cattle and sheep as the early Romans' money. Public domain; Project Gutenberg #674.
	'plutarch-publicola': {
		citation:
			'Plutarch, Poplicola 11, in Plutarch’s Lives, translated by J. Dryden and others, revised by A. H. Clough (1859)',
		url: 'https://www.gutenberg.org/ebooks/674',
		text: 'https://www.gutenberg.org/cache/epub/674/pg674.txt'
	},
	'plutarch-solon-grc': {
		citation:
			'Plutarch, Solon 23.3, Greek text, ed. B. Perrin (1914), Perseus Digital Library (CC BY-SA)',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A2008.01.0059%3Achapter%3D23%3Asection%3D3',
		text: 'https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0007/tlg007/tlg0007.tlg007.perseus-grc2.xml',
		html: true
	},
	'murray-dem34': {
		citation:
			'Demosthenes, Against Phormio (34) 39, in Private Orations XXVII–XL, translated by A. T. Murray (1936), Perseus Digital Library (CC BY-SA)',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0074%3Aspeech%3D34%3Asection%3D39',
		text: 'https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0014/tlg034/tlg0014.tlg034.perseus-eng2.xml',
		html: true
	},
	'cdli-nbc-6641': {
		citation:
			'NBC 6641 (Puzriš-Dagan, Šū-Suen 8), Ur III administrative tablet, transliteration in the Cuneiform Digital Library Initiative, P298493 (CC0); published by Garfinkle (2008), Fs Sigrist 64',
		url: 'https://cdli.earth/artifacts/298493',
		text: 'https://cdli.earth/artifacts/298493',
		html: true
	},
	'polybius-21': {
		citation:
			'Polybius, Histories 21.32 (the Aetolian treaty, 189 BCE), translated by E. S. Shuckburgh (1889), Perseus Digital Library (CC BY-SA)',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0234%3Abook%3D21%3Achapter%3D32',
		text: 'https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0543/tlg001/tlg0543.tlg001.perseus-eng2.xml',
		html: true
	},
	'rolfe-suetonius-julius': {
		citation:
			'Suetonius, The Deified Julius 54, translated by J. C. Rolfe (Loeb, 1913; public domain), LacusCurtius',
		url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html',
		text: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html',
		html: true
	},
	'cpr-10-1': {
		citation:
			'CPR X 1, 22 July 609, in the Duke Databank of Documentary Papyri (papyri.info, CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/cpr;10;1',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/20/20838.xml',
		html: true
	},
	'ddbdp-p-mich-1-28': {
		citation:
			'P.Mich. I 28 (Aphroditopolis, 256 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.mich;1;28',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/1/1928.xml',
		html: true
	},
	'ddbdp-p-heid-6-383': {
		citation:
			'P.Heid. VI 383 (209 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.heid;6;383',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3080.xml',
		html: true
	},
	'ddbdp-p-trier-1-5': {
		citation:
			'P.Trier I 5 (Herakleopolis, 184–183 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.trier;1;5',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/703/703242.xml',
		html: true
	},
	'ddbdp-p-trier-1-6': {
		citation:
			'P.Trier I 6 (Herakleopolis, 184–183 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.trier;1;6',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/703/703243.xml',
		html: true
	},
	'ddbdp-p-tebt-3-743': {
		citation:
			'P.Tebt. III.1 743 (145 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;3.1;743',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/5/5346.xml',
		html: true
	},
	'ddbdp-sb-6-9420': {
		citation: 'SB VI 9420 (131 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/sb;6;9420',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/5/5774.xml',
		html: true
	},
	'ddbdp-p-tebt-1-120': {
		citation:
			'P.Tebt. I 120 (97 or 64 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;1;120',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3756.xml',
		html: true
	},
	'ddbdp-p-tebt-1-121': {
		citation:
			'P.Tebt. I 121 (94 or 61 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;1;121',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3757.xml',
		html: true
	},
	'ddbdp-p-tebt-1-109': {
		citation:
			'P.Tebt. I 109 (93 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;1;109',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3745.xml',
		html: true
	},
	'ddbdp-p-hib-1-110': {
		citation:
			'P.Hib. I 110 (from 271 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.hib;1;110',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/2/2827.xml',
		html: true
	},
	'ddbdp-p-lond-7-1974': {
		citation:
			'P.Lond. VII 1974 (Philadelphia, September–December 254 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.lond;7;1974',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/1/1537.xml',
		html: true
	},
	'ddbdp-p-lond-7-1996': {
		citation:
			'P.Lond. VII 1996 (Philadelphia, about 250 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.lond;7;1996',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/1/1558.xml',
		html: true
	},
	'ddbdp-p-cair-zen-3-59320': {
		citation:
			'P.Cair.Zen. III 59320 (Alexandria, 28 January 249 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.cair.zen;3;59320',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/0/964.xml',
		html: true
	},
	'ddbdp-p-sorb-1-33': {
		citation:
			'P.Sorb. I 33 (Arsinoite nome, mid-3rd century BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.sorb;1;33',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3148.xml',
		html: true
	},
	'ddbdp-p-koeln-5-217': {
		citation:
			'P.Köln V 217 (Memphis, 25 June 195 or 29 June 212 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.koeln;5;217',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3178.xml',
		html: true
	},
	'ddbdp-bgu-7-1532': {
		citation:
			'BGU VII 1532 (Philadelphia, 193–187 or 210–204 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/bgu;7;1532',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/4/4782.xml',
		html: true
	},
	'ddbdp-sb-16-12675': {
		citation:
			'SB XVI 12675 (Tebtynis, August–September 100 BCE?), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/sb;16;12675',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3767.xml',
		html: true
	},
	'ddbdp-p-tebt-5-1151': {
		citation:
			'P.Tebt. V 1151, formerly P.Tebt. I 112 (Kerkeosiris, from March 112 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;5;1151',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3748.xml',
		html: true
	},
	'ddbdp-p-tebt-1-117': {
		citation:
			'P.Tebt. I 117 (Kerkeosiris?, from April 99 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.tebt;1;117',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/3/3753.xml',
		html: true
	},
	'ddbdp-p-grenf-1-22': {
		citation:
			'P.Grenf. I 22 (Thebaid, 21 November 118 BCE), Duke Databank of Documentary Papyri, papyri.info (CC BY 3.0)',
		url: 'https://papyri.info/ddbdp/p.grenf;1;22',
		text: 'https://raw.githubusercontent.com/papyri/idp.data/master/DDbDP/0/259.xml',
		html: true
	},
	'cripps-2017': {
		citation:
			'Cripps, E. L. (2017). The structure of prices in the Neo-Sumerian economy (I): barley:silver price ratios. Cuneiform Digital Library Journal 2017:2',
		url: 'https://cdli.earth/articles/cdlj/2017-2',
		text: 'https://cdli.earth/articles/cdlj/2017-2',
		html: true
	},
	'gov-nmw': {
		citation: 'GOV.UK, National Minimum Wage and National Living Wage rates (retrieved 2026-12-14)',
		url: 'https://www.gov.uk/national-minimum-wage-rates',
		text: 'https://www.gov.uk/national-minimum-wage-rates',
		html: true
	},
	'gov-nmw-2014': {
		citation: 'GOV.UK, National Minimum Wage rates, as of 12 December 2014 (Internet Archive)',
		url: 'https://web.archive.org/web/20141212063149/https://www.gov.uk/national-minimum-wage-rates',
		text: 'https://web.archive.org/web/20141212063149id_/https://www.gov.uk/national-minimum-wage-rates',
		html: true
	},
	'gov-nmw-2019': {
		citation:
			'GOV.UK, National Minimum Wage and National Living Wage rates, as of 2 January 2019 (Internet Archive)',
		url: 'https://web.archive.org/web/20190102081040/https://www.gov.uk/national-minimum-wage-rates',
		text: 'https://web.archive.org/web/20190102081040id_/https://www.gov.uk/national-minimum-wage-rates',
		html: true
	},
	'hansard-1921-06-14': {
		citation: 'Hansard, HC Deb 14 June 1921 vol 143',
		url: 'https://api.parliament.uk/historic-hansard/commons/1921/jun/14/agricultural-labourers-wages',
		text: 'https://api.parliament.uk/historic-hansard/commons/1921/jun/14/agricultural-labourers-wages',
		html: true
	},
	// R-096: the rouble in the Caucasus and in North Russia, 1919; the karbovanets, 1919.
	'hansard-1919-08-18': {
		citation: 'Hansard, HC Deb 18 August 1919 vol 119 cc1898–9',
		url: 'https://api.parliament.uk/historic-hansard/commons/1919/aug/18/caucasus-rate-of-exchange',
		text: 'https://api.parliament.uk/historic-hansard/commons/1919/aug/18/caucasus-rate-of-exchange',
		html: true
	},
	'hansard-1919-11-19': {
		citation: 'Hansard, HC Deb 19 November 1919 vol 121 c932W',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1919/nov/19/soldiers-pay',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1919/nov/19/soldiers-pay',
		html: true
	},
	'hai-nyzhnyk-2013': {
		citation:
			'Гай-Нижник П. П. (2013). Фінансова політика уряду Директорії Української Народної Республіки (грудень 1918 – 1921 рр.). Гілея 77, pp. 48–57 (the author’s web copy)',
		url: 'https://www.hai-nyzhnyk.in.ua/doc/2013doc.fin.pol.dyrektorii.php',
		text: 'https://www.hai-nyzhnyk.in.ua/doc/2013doc.fin.pol.dyrektorii.php',
		html: true
	},
	'hansard-1924-06-02': {
		citation: 'Hansard, HC Deb 2 June 1924 vol 174 cc911–1035',
		url: 'https://api.parliament.uk/historic-hansard/commons/1924/jun/02/agricultural-wages-bill',
		text: 'https://api.parliament.uk/historic-hansard/commons/1924/jun/02/agricultural-wages-bill',
		html: true
	},
	'hansard-1927-12-08': {
		citation: 'Hansard, HC Deb 8 December 1927, written answers',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1927/dec/08/wages-statistics',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1927/dec/08/wages-statistics',
		html: true
	},
	'hansard-1928-03-08': {
		citation: 'Hansard, HC Deb 8 March 1928 vol 214 cc1225–7',
		url: 'https://api.parliament.uk/historic-hansard/commons/1928/mar/08/wages',
		text: 'https://api.parliament.uk/historic-hansard/commons/1928/mar/08/wages',
		html: true
	},
	'hansard-1930-11-17': {
		citation: 'Hansard, HC Deb 17 November 1930 vol 245 cc29–30',
		url: 'https://api.parliament.uk/historic-hansard/commons/1930/nov/17/minimum-wage',
		text: 'https://api.parliament.uk/historic-hansard/commons/1930/nov/17/minimum-wage',
		html: true
	},
	'hansard-1950-11-16': {
		citation: 'Hansard, HC Deb 16 November 1950 vol 480 c202W',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1950/nov/16/farm-workers-wages',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1950/nov/16/farm-workers-wages',
		html: true
	},
	'hansard-1952-12-12': {
		citation: 'Hansard, HC Deb 12 December 1952 vol 509 cc108–9W',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1952/dec/12/workers-wages-and-numbers',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1952/dec/12/workers-wages-and-numbers',
		html: true
	},
	'hansard-1935-07-31': {
		citation: 'Hansard, HC Deb 31 July 1935 vol 304 cc2689–781 (T. Williams)',
		url: 'https://api.parliament.uk/historic-hansard/commons/1935/jul/31/agriculture-1',
		text: 'https://api.parliament.uk/historic-hansard/commons/1935/jul/31/agriculture-1',
		html: true
	},
	'hansard-1940-07-24': {
		citation: 'Hansard, HC Deb 24 July 1940 vol 363 cc801–2',
		url: 'https://api.parliament.uk/historic-hansard/commons/1940/jul/24/agricultural-workers-wages-and-hours',
		text: 'https://api.parliament.uk/historic-hansard/commons/1940/jul/24/agricultural-workers-wages-and-hours',
		html: true
	},
	'hansard-1941-10-14': {
		citation: 'Hansard, HL Deb 14 October 1941 vol 120 cc231–8',
		url: 'https://api.parliament.uk/historic-hansard/lords/1941/oct/14/agricultural-wages',
		text: 'https://api.parliament.uk/historic-hansard/lords/1941/oct/14/agricultural-wages',
		html: true
	},
	'hansard-1941-11-20': {
		citation: 'Hansard, HC Deb 20 November 1941 vol 376 cc460–1',
		url: 'https://api.parliament.uk/historic-hansard/commons/1941/nov/20/wage-rates',
		text: 'https://api.parliament.uk/historic-hansard/commons/1941/nov/20/wage-rates',
		html: true
	},
	'hansard-1944-02-10': {
		citation: 'Hansard, HC Deb 10 February 1944 vol 396 cc1900–1',
		url: 'https://api.parliament.uk/historic-hansard/commons/1944/feb/10/national-minimum-wage',
		text: 'https://api.parliament.uk/historic-hansard/commons/1944/feb/10/national-minimum-wage',
		html: true
	},
	'hansard-1966-02-08': {
		citation: 'Hansard, HC Deb 8 February 1966 vol 724 cc49–50W',
		url: 'https://api.parliament.uk/historic-hansard/written_answers/1966/feb/08/agricultural-workers-earnings',
		text: 'https://api.parliament.uk/historic-hansard/written_answers/1966/feb/08/agricultural-workers-earnings',
		html: true
	},
	'hansard-1969-01-22': {
		citation: 'Hansard, HC Deb 22 January 1969 vol 776 cc479–81',
		url: 'https://api.parliament.uk/historic-hansard/commons/1969/jan/22/agricultural-workers-wages',
		text: 'https://api.parliament.uk/historic-hansard/commons/1969/jan/22/agricultural-workers-wages',
		html: true
	},
	'hansard-1974-01-29': {
		citation: 'Hansard, HC Deb 29 January 1974 vol 868 c78W',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1974/jan/29/wages',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1974/jan/29/wages',
		html: true
	},
	'hansard-1981-12-07': {
		citation: 'Hansard, HC Deb 7 December 1981 vol 14 c278W',
		url: 'https://api.parliament.uk/historic-hansard/written_answers/1981/dec/07/agricultural-wages-board',
		text: 'https://api.parliament.uk/historic-hansard/written_answers/1981/dec/07/agricultural-wages-board',
		html: true
	},
	// Farm workers' minimum wages, 2007, in TheyWorkForYou's copy of Hansard (R-034; Open
	// Parliament Licence v3.0; hansard.parliament.uk refuses scripts).
	'hansard-1985-03-04': {
		citation: 'Hansard, HC Deb 4 March 1985 vol 74 cc388–9W',
		url: 'https://api.parliament.uk/historic-hansard/written_answers/1985/mar/04/agriculture-wages-and-employment',
		text: 'https://api.parliament.uk/historic-hansard/written_answers/1985/mar/04/agriculture-wages-and-employment',
		html: true
	},
	'twfy-2008-09-29': {
		citation: 'Hansard, HC Deb 29 September 2008 c2305W (TheyWorkForYou)',
		url: 'https://www.theyworkforyou.com/wrans/?id=2008-09-29c.224234.h',
		text: 'https://www.theyworkforyou.com/wrans/?id=2008-09-29c.224234.h',
		html: true
	},
	'estiot-mairat-2012': {
		citation:
			'Estiot, S., & Mairat, J. (2012). Monetary system. In Roman Imperial Coinage V online (MER-RIC). CNRS HiSoMA',
		url: 'https://ric.mom.fr/en/info/sysmon',
		text: 'https://ric.mom.fr/en/info/sysmon',
		html: true
	},
	// The denarius's weight and fineness by reign, 64–241 (R-047): an unsigned University of
	// Oregon course page, read in the Internet Archive's copy of 2015-07-10 (the site now refuses
	// every request).
	'uoregon-denarius': {
		citation:
			'University of Oregon, “Fineness of denarius, 64–192” and “Debasement of the denarius, 193–241” (course page, archived 2015-07-10)',
		url: 'https://web.archive.org/web/20150710002620/http://klio.uoregon.edu/maps/re/debasement2.htm',
		text: 'https://web.archive.org/web/20150710002620id_/http://klio.uoregon.edu/maps/re/debasement2.htm',
		html: true
	},
	// Czechoslovakia's new parity, stated in its assembly on 22 November 1946 (R-020).
	// The Polish złoty's reform of 1950 (R-024).
	'pl-du-1950-459': {
		citation:
			'Ustawa z dnia 28 października 1950 r. o zmianie systemu pieniężnego (Dz.U. 1950 nr 50 poz. 459)',
		url: 'https://eli.gov.pl/eli/DU/1950/459/ogl',
		text: 'https://eli.gov.pl/api/acts/DU/1950/459/text.html',
		html: true
	},
	'psp-1946-11-22': {
		citation:
			'Ústavodárné Národní shromáždění Republiky Československé, 23. schůze, 22. listopadu 1946, stenoprotokol, část 4',
		url: 'https://www.psp.cz/eknih/1946uns/stenprot/023schuz/s023004.htm',
		text: 'https://www.psp.cz/eknih/1946uns/stenprot/023schuz/s023004.htm',
		html: true
	},
	// North Korea's rates by kind (R-010).
	// The new cedi of 1967 (R-005).
	// The National Bank of Yugoslavia's official rates, republished (R-027).
	// R-004: Libya's parallel market, 2015–2016.
	// R-008: Cuba's informal rate at the ends of 2020, 2021 and 2022. Quoted only.
	'vidal-luis-2024': {
		citation:
			'Vidal, P. & Luis, L. R. (2024). Cuba’s Monetary Reform and Triple-Digit Inflation. Latin American Research Review',
		url: 'https://www.cambridge.org/core/journals/latin-american-research-review/article/cubas-monetary-reform-and-tripledigit-inflation/1086A26D58D4B72FF84F21A57A2F2794',
		text: 'https://www.cambridge.org/core/product/1086A26D58D4B72FF84F21A57A2F2794/core-reader',
		html: true
	},
	// R-008: North Korea's redenomination of 30 November 2009. Quoted only.
	'piie-2010-won': {
		citation:
			'Peterson Institute for International Economics, “North Korea’s Failed Currency Reform” (2010)',
		url: 'https://www.piie.com/commentary/op-eds/north-koreas-failed-currency-reform',
		text: 'https://www.piie.com/commentary/op-eds/north-koreas-failed-currency-reform',
		html: true
	},
	'luis-2023': {
		citation:
			'Luis, L. R. (6 January 2023). Inflation and Macro Policies in Cuba. Association for the Study of the Cuban Economy',
		url: 'https://www.ascecuba.org/post/inflation-and-macro-policies-in-cuba-1',
		text: 'https://www.ascecuba.org/post/inflation-and-macro-policies-in-cuba-1',
		html: true
	},
	'wb-lby-2016-spring': {
		citation: 'World Bank, “Libya’s Economic Outlook – Spring 2016”',
		url: 'https://www.worldbank.org/en/country/libya/publication/economic-outlook-spring-2016',
		text: 'https://www.worldbank.org/en/country/libya/publication/economic-outlook-spring-2016',
		html: true
	},
	'herald-lby-2016-10': {
		citation: 'Libya Herald, “Libyan economy is near collapse: World Bank” (11 October 2016)',
		url: 'https://www.libyaherald.com/2016/10/libyan-economy-is-near-collapse-world-bank/',
		text: 'https://www.libyaherald.com/2016/10/libyan-economy-is-near-collapse-world-bank/',
		html: true
	},
	// R-005: Decree-Law 2,283 of 1986, which created the cruzado, and the Senate's record of its publication.
	'br-dl-2283-1986': {
		citation:
			'Decreto-Lei nº 2.283, de 27 de fevereiro de 1986 (Senado Federal, texto da publicação original)',
		url: 'https://legis.senado.leg.br/norma/527179/publicacao/15709750',
		text: 'https://legis.senado.leg.br/norma/527179/publicacao/15709750',
		html: true
	},
	'br-dl-2283-1986-record': {
		citation: 'Senado Federal, Decreto-Lei nº 2.283 de 27/02/1986 (record of the act)',
		url: 'https://legis.senado.leg.br/norma/527179',
		text: 'https://legis.senado.leg.br/norma/527179',
		html: true
	},
	// The bank's own rates by the day each took effect, for R-125. `workbook` names the column of dates.
	'nbs-official-1990-2001': {
		citation: 'National Bank of Serbia, “Званични курсеви 1990–2001” (official exchange rates)',
		url: 'https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/1990_2001_zvanicni_kursevi.xlsx',
		text: 'https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/1990_2001_zvanicni_kursevi.xlsx',
		workbook: 'B'
	},
	'kursna-yu': {
		citation: 'Kursna Lista, “Yugoslav dinar exchange rates 1967–1999”',
		url: 'https://www.kursna-lista.com/en/historical-serbian-dinar-rates',
		text: 'https://www.kursna-lista.com/en/historical-serbian-dinar-rates',
		html: true
	},
	// The Federal Agency for Civic Education's chronicle of Germany: the Deutsche Mark's revaluations
	// (R-100).
	'bpb-chronik-1961-03-06': {
		citation: 'Bundeszentrale für politische Bildung, Deutschland-Chronik, “6. März 1961”',
		url: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131520/6-maerz-1961/',
		text: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131520/6-maerz-1961/',
		html: true
	},
	'bpb-chronik-1969-10-24': {
		citation: 'Bundeszentrale für politische Bildung, Deutschland-Chronik, “24. Oktober 1969”',
		url: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131933/24-oktober-1969/',
		text: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131933/24-oktober-1969/',
		html: true
	},
	// Central banks’ and official histories, for currency events (R-100).
	'hansard-erm-1993': {
		citation:
			'House of Commons, written answer on the Exchange Rate Mechanism, 6 May 1993 (Hansard, vol. 224, c. 188W)',
		url: 'https://api.parliament.uk/historic-hansard/written-answers/1993/may/06/exchange-rate-mechanism',
		text: 'https://api.parliament.uk/historic-hansard/written-answers/1993/may/06/exchange-rate-mechanism',
		html: true
	},
	'mees-1986-06-09': {
		citation: 'Middle East Economic Survey, vol. 29, no. 35, 9 June 1986, “Saudis Devalue 2.7%”',
		url: 'https://archives.mees.com/issues/1335/articles/46187',
		text: 'https://archives.mees.com/issues/1335/articles/46187',
		html: true
	},
	// R-113. The bank's site doesn't answer; the Internet Archive's copy of 2026-10-12.
	'rbv-history': {
		citation: 'Reserve Bank of Vanuatu, Our History',
		url: 'https://www.rbv.gov.vu/index.php/en/about/our-history',
		text: 'https://web.archive.org/web/20261012084149id_/https://www.rbv.gov.vu/index.php/en/about/our-history',
		html: true
	},
	'nbkr-som-20': {
		citation:
			'National Bank of the Kyrgyz Republic, Press centre, “К 20-летию сома — История введения национальной валюты” (article, author not named)',
		url: 'https://www.nbkr.kg/contout.jsp?item=2008&lang=RUS&material=43065',
		text: 'https://www.nbkr.kg/contout.jsp?item=2008&lang=RUS&material=43065',
		html: true
	},
	'hkma-fx-history': {
		citation: 'Hong Kong Monetary Authority, “History of Hong Kong’s Exchange Rate System”',
		url: 'https://www.hkma.gov.hk/eng/key-functions/money/history-of-hong-kongs-exchange-rate-system/',
		text: 'https://www.hkma.gov.hk/eng/key-functions/money/history-of-hong-kongs-exchange-rate-system/',
		html: true
	},
	'cbbelize-peg-50': {
		citation:
			'Central Bank of Belize, “Belize Commemorates 50 Years of Exchange Rate Stability” (11 May 2026)',
		url: 'https://www.centralbank.org.bz/detail-pages/news/2026/05/11/belize-commemorates-50-years-of-exchange-rate-stability',
		text: 'https://www.centralbank.org.bz/detail-pages/news/2026/05/11/belize-commemorates-50-years-of-exchange-rate-stability',
		html: true
	},
	'bob-fx-chronology': {
		citation: 'Bank of Botswana, “Exchange Rate – Chronology”',
		url: 'https://bankofbotswana.bw/content/exchange-rate-chronology',
		text: 'https://bankofbotswana.bw/content/exchange-rate-chronology',
		html: true
	},
	'bog-evolution': {
		citation: 'Bank of Ghana, “Evolution of Currency in Ghana”',
		url: 'https://www.bog.gov.gh/bank-notes-coins/evolution-of-currency-in-ghana/',
		text: 'https://www.bog.gov.gh/bank-notes-coins/evolution-of-currency-in-ghana/',
		html: true
	},
	'nautilus-dprk-monetary': {
		citation: 'Nautilus Institute, DPRK Briefing Book, “Tables of Modern Monetary Systems: Asia”',
		url: 'https://nautilus.org/publications/books/dprkbb/economy/dprk-briefing-book-tables-of-modern-monetary-systems-asia/',
		text: 'https://nautilus.org/publications/books/dprkbb/economy/dprk-briefing-book-tables-of-modern-monetary-systems-asia/',
		html: true
	},
	'frwiki-gourde': {
		citation: 'Wikipédia (French), “Gourde (monnaie)”',
		url: 'https://fr.wikipedia.org/wiki/Gourde_(monnaie)',
		text: 'https://fr.wikipedia.org/w/index.php?title=Gourde_(monnaie)&action=render',
		html: true
	},
	'dewiki-neuguinea-mark': {
		citation: 'Wikipedia (German), “Neuguinea-Mark”',
		url: 'https://de.wikipedia.org/wiki/Neuguinea-Mark',
		text: 'https://de.wikipedia.org/w/index.php?title=Neuguinea-Mark&action=render',
		html: true
	},
	'skwiki-koruna-1939': {
		citation: 'Wikipédia (Slovak), “Koruna slovenská” (1939–1945)',
		url: 'https://sk.wikipedia.org/wiki/Koruna_slovensk%C3%A1',
		text: 'https://sk.wikipedia.org/w/index.php?title=Koruna_slovensk%C3%A1&action=render',
		html: true
	},
	'cswiki-koruna-1939': {
		citation: 'Wikipedie (Czech), “Koruna slovenská” (1939–1945)',
		url: 'https://cs.wikipedia.org/wiki/Koruna_slovensk%C3%A1',
		text: 'https://cs.wikipedia.org/w/index.php?title=Koruna_slovensk%C3%A1&action=render',
		html: true
	},
	'cbn-currency-history': {
		citation: 'Central Bank of Nigeria, History of Nigerian Currency',
		url: 'https://www.cbn.gov.ng/currency/historycur.html',
		text: 'https://www.cbn.gov.ng/currency/historycur.html',
		html: true
	},
	'ccpl-cash-credit': {
		citation:
			'Butler, N. (2024). Cash and Credit in South Carolina before the U.S. Dollar. Charleston County Public Library, Charleston Time Machine',
		url: 'https://www.ccpl.org/charleston-time-machine/cash-and-credit-south-carolina-us-dollar',
		text: 'https://www.ccpl.org/charleston-time-machine/cash-and-credit-south-carolina-us-dollar',
		html: true
	},
	/** The scan's text layer; public domain. */
	'hickcox-1866': {
		citation:
			'Hickcox, J. H. (1866). A History of the Bills of Credit or Paper Money Issued by New York, from 1709 to 1789. Albany: J. H. Hickcox & Co.',
		url: 'https://archive.org/details/historyofbillsof00hick',
		text: 'https://archive.org/download/historyofbillsof00hick/historyofbillsof00hick_djvu.txt'
	},
	// The ordinance of 1776 dividing every riksdaler into 48 skilling (R-074).
	'svwiki-skilling': {
		citation: 'Wikipedia (Swedish), “Skilling”',
		url: 'https://sv.wikipedia.org/wiki/Skilling',
		text: 'https://sv.wikipedia.org/w/index.php?title=Skilling&action=render',
		html: true
	},
	// The abolition of the tael in 1933, at 0.715 Shanghai taels to the yuan (R-024).
	'zhwiki-feiliang': {
		citation: 'Wikipedia (Chinese), “Abolition of the tael” (废两改元)',
		url: 'https://zh.wikipedia.org/wiki/%E5%BA%9F%E4%B8%A4%E6%94%B9%E5%85%83',
		text: 'https://zh.wikipedia.org/w/index.php?title=%E5%BA%9F%E4%B8%A4%E6%94%B9%E5%85%83&action=render',
		html: true
	},
	// The koban's issues (R-038).
	'jawiki-koban': {
		citation: 'Wikipedia (Japanese), “Koban” (小判)',
		url: 'https://ja.wikipedia.org/wiki/%E5%B0%8F%E5%88%A4',
		text: 'https://ja.wikipedia.org/w/index.php?title=%E5%B0%8F%E5%88%A4&action=render',
		html: true
	},
	// The chōgin's issues and the end of silver money in 1868 (R-038).
	// The mon's official rate of 1869 and the coins' values to 1872 (R-038).
	'dajokan-nisshi-1869-81': {
		citation: 'Dajōkan nisshi (Council of State gazette), Meiji 2, no. 81, 10 July 1869 (lunar)',
		url: 'https://nisshifull.boshinjls.net/m20081/',
		text: 'https://nisshifull.boshinjls.net/m20081/',
		html: true
	},
	'coin-walk-nenpyo': {
		citation: 'Coin Walk, year table of the Edo period’s money and prices',
		url: 'https://coin-walk.site/J063.htm',
		text: 'https://coin-walk.site/J063.htm',
		html: true
	},
	'coin-walk-senka': {
		citation: 'Coin Walk, “銭貨の品位” (the values of copper and iron coins)',
		url: 'https://coin-walk.site/Z025.htm',
		text: 'https://coin-walk.site/Z025.htm',
		html: true
	},
	'jawiki-chogin': {
		citation: 'Wikipedia (Japanese), “Chōgin” (丁銀)',
		url: 'https://ja.wikipedia.org/wiki/%E4%B8%81%E9%8A%80',
		text: 'https://ja.wikipedia.org/w/index.php?title=%E4%B8%81%E9%8A%80&action=render',
		html: true
	},
	// The Muscovite kopek's silver, 1535–1703 (R-024).
	'ruwiki-yug-rossii': {
		citation: 'Russian Wikipedia, “Юг России”',
		url: 'https://ru.wikipedia.org/wiki/%D0%AE%D0%B3_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%AE%D0%B3_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8&action=render'
	},
	'ruwiki-provolochnye': {
		citation: 'Wikipedia (Русский), “Проволочные монеты” (wire coins)',
		url: 'https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%BE%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B5_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D1%8B',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%9F%D1%80%D0%BE%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B5_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D1%8B&action=render',
		html: true
	},
	// The ostmark's exchange for the litas, October 1922 (R-024).
	'ltwiki-litas': {
		citation: 'Vikipedija (Lietuvių), “Litas”',
		url: 'https://lt.wikipedia.org/wiki/Litas',
		text: 'https://lt.wikipedia.org/w/index.php?title=Litas&action=render',
		html: true
	},
	// Guinea's franc of 1960 at par with the CFA franc (R-024).
	'frwiki-franc-guineen': {
		citation: 'Wikipédia (français), “Franc guinéen”',
		url: 'https://fr.wikipedia.org/wiki/Franc_guin%C3%A9en',
		text: 'https://fr.wikipedia.org/w/index.php?title=Franc_guin%C3%A9en&action=render',
		html: true
	},
	// R-120: the silver of the Papal, Sardinian, Maltese and Lombardo-Venetian money; Danzig's parities.
	'liganda-itpp': {
		citation: 'Liganda, “Monetary History: Papal States (Italy)”',
		url: 'https://liganda.ch/ligmohi/ITPP_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/ITPP_ccyunit.html',
		html: true
	},
	// R-131: the Neapolitan ducat's silver, 1784–1817. Its page on Sicily covers Naples too.
	'liganda-itsz': {
		citation: 'Liganda, “Monetary History: Sicily (Italy)”',
		url: 'https://liganda.ch/ligmohi/ITSZ_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/ITSZ_ccyunit.html',
		html: true
	},
	'carboneri-sicilia': {
		citation:
			'Carboneri, G. (1915). La circolazione monetaria nei diversi Stati, vol. 1. Rome (extract transcribed by Alta Terra di Lavoro)',
		url: 'https://www.altaterradilavoro.com/la-circolazione-monetaria-nel-regno-di-napoli-e-sicilia/',
		text: 'https://www.altaterradilavoro.com/la-circolazione-monetaria-nel-regno-di-napoli-e-sicilia/',
		html: true
	},
	// R-122: the Montenegrin perper's rates to the krone and the dinar. Unpaginated.
	'novakovic-perper': {
		citation: 'Novaković, P. V. Perper, crnogorski novac (as serialised by Montenegrina)',
		url: 'https://montenegrina.net/perper-crnogorski-novac-pavle-v-novakovic/',
		text: 'https://montenegrina.net/perper-crnogorski-novac-pavle-v-novakovic/',
		html: true
	},
	'liganda-itsa': {
		citation: 'Liganda, “Monetary History: Sardinia-Piedmont (Italy)”',
		url: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
		html: true
	},
	'liganda-itlv': {
		citation: 'Liganda, “Monetary History: Lombardy-Venice (Italy)”',
		url: 'https://liganda.ch/ligmohi/ITLV_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/ITLV_ccyunit.html',
		html: true
	},
	'liganda-mt': {
		citation: 'Liganda, “Monetary History: Malta”',
		url: 'https://liganda.ch/ligmohi/MT_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/MT_ccyunit.html',
		html: true
	},
	'liganda-mn': {
		citation: 'Liganda, “Monetary History: Mongolia”',
		url: 'https://liganda.ch/ligmohi/MN_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/MN_ccyunit.html',
		html: true
	},
	'liganda-pm': {
		citation: 'Liganda, “Monetary History: Saint-Pierre and Miquelon”',
		url: 'https://liganda.ch/ligmohi/PM_monhist.html',
		text: 'https://liganda.ch/ligmohi/PM_monhist.html',
		html: true
	},
	'liganda-pldz': {
		citation: 'Liganda, “Monetary History: Danzig (Poland)”',
		url: 'https://liganda.ch/ligmohi/PLDZ_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/PLDZ_ccyunit.html',
		html: true
	},
	// R-124: the Central Asian tenga. Pages read from the scans' images too.
	'schuyler-turkistan-1': {
		citation: 'Schuyler, E. (1876). Turkistan, vol. I. London: Sampson Low, pp. 203–204',
		url: 'https://archive.org/details/india.history.resource.90400',
		text: 'https://archive.org/download/india.history.resource.90400/90400_djvu.txt'
	},
	'macgahan-1874': {
		citation:
			'MacGahan, J. A. (1874). Campaigning on the Oxus, and the Fall of Khiva. London: Sampson Low, p. 181',
		url: 'https://archive.org/details/campaigningonox00unkngoog',
		text: 'https://archive.org/download/campaigningonox00unkngoog/campaigningonox00unkngoog_djvu.txt'
	},
	'macgahan-1874-money': {
		citation:
			'MacGahan, J. A. (1874). Campaigning on the Oxus, and the Fall of Khiva. London: Sampson Low, p. 308',
		url: 'https://archive.org/details/campaigningonox00unkngoog',
		text: 'https://archive.org/download/campaigningonox00unkngoog/campaigningonox00unkngoog_djvu.txt'
	},
	// R-119: Hyderabad, Zanzibar, Ethiopia, East Africa, Saudi Arabia and Tibet. Pages read from the scans' images.
	'igi-hyderabad-1909': {
		citation: 'Imperial Gazetteer of India, Provincial Series: Hyderabad State (1909), pp. 57–58',
		url: 'https://archive.org/details/in.ernet.dli.2015.207369',
		text: 'https://archive.org/download/in.ernet.dli.2015.207369/2015.207369.The-Imperial_djvu.txt'
	},
	'census-hyderabad-1931': {
		citation:
			'Census of India 1931, vol. XXIII, H.E.H. the Nizam’s Dominions, Part I: Report (1933), title page',
		url: 'https://archive.org/details/in.ernet.dli.2015.56049',
		text: 'https://archive.org/download/in.ernet.dli.2015.56049/2015.56049.Census-Of-India-1931-Vol23-Heh-The-Nizams-Dominions-hyderabad-State-Pt1--Report_djvu.txt'
	},
	'hyderabad-bulletin-1949': {
		citation:
			'The Hyderabad Government Bulletin on Economic Affairs, October–December 1949, p. 1082',
		url: 'https://archive.org/details/in.ernet.dli.2015.107261',
		text: 'https://archive.org/download/in.ernet.dli.2015.107261/2015.107261.The-Hyderabad-Government-Bulletin-On-Economic-Affairs-Oct-To-Dec-1949_djvu.txt'
	},
	'syb-1896': {
		citation: 'The Statesman’s Year-Book 1896, Zanzibar; Corea, p. 443',
		url: 'https://archive.org/details/statesmansyearbo1896londuoft',
		text: 'https://archive.org/download/statesmansyearbo1896londuoft/statesmansyearbo1896londuoft_djvu.txt'
	},
	'syb-1913': {
		citation: 'The Statesman’s Year-Book 1913, Uganda, pp. 179–180; Abyssinia, pp. 593–594',
		url: 'https://archive.org/details/statesmansyearbo1913newy',
		text: 'https://archive.org/download/statesmansyearbo1913newy/statesmansyearbo1913newy_djvu.txt'
	},
	'syb-1930': {
		citation: 'The Statesman’s Year-Book 1930, Hejaz and Nejd, pp. 648–649',
		url: 'https://archive.org/details/staesmansyearboo0000vari',
		text: 'https://archive.org/download/staesmansyearboo0000vari/staesmansyearboo0000vari_djvu.txt'
	},
	'syb-1934': {
		citation: 'The Statesman’s Year-Book 1934, Saudi Arabia',
		url: 'https://archive.org/details/in.ernet.dli.2015.532841',
		text: 'https://archive.org/download/in.ernet.dli.2015.532841/2015.532841.statesmans-year_djvu.txt'
	},
	'walsh-1906': {
		citation:
			'Walsh, E. H. C. (read 1906). The Coinage of Tibet. Memoirs of the Asiatic Society of Bengal, p. 11',
		url: 'https://archive.org/details/dli.pahar.1750',
		text: 'https://archive.org/download/dli.pahar.1750/1906%20The%20Coinage%20of%20Tibet%20by%20Walsh%20from%20MASBv2%20s_djvu.txt'
	},
	'bell-1928': {
		citation: 'Bell, C. (1928). The People of Tibet. Oxford: Clarendon Press, p. 117',
		url: 'https://archive.org/details/in.ernet.dli.2015.43819',
		text: 'https://archive.org/download/in.ernet.dli.2015.43819/2015.43819.People-Of-Tibet_djvu.txt'
	},
	// Haiti's gourde (sources/haiti-fx.ts): the consuls' answers to the Mint's yearly questions.
	'mint-haiti-1897': {
		citation:
			'United States, Director of the Mint, Annual Report (1898), “Haiti. Answers to interrogatories, 1897”',
		url: 'https://archive.org/details/annualreportofdi1898unit',
		text: 'https://archive.org/download/annualreportofdi1898unit/annualreportofdi1898unit_djvu.txt'
	},
	'mint-haiti-1898': {
		citation:
			'United States, Director of the Mint, Annual Report (1899), “Haiti. Answers to interrogatories, 1898”',
		url: 'https://archive.org/details/annualreportofdi1899unit_b7i3',
		text: 'https://archive.org/download/annualreportofdi1899unit_b7i3/annualreportofdi1899unit_b7i3_djvu.txt'
	},
	'mint-haiti-1899': {
		citation:
			'United States, Director of the Mint, Annual Report (1900), “Haiti. Answers to interrogatories, 1899”',
		url: 'https://archive.org/details/annualreportofdi1900unit',
		text: 'https://archive.org/download/annualreportofdi1900unit/annualreportofdi1900unit_djvu.txt'
	},
	'mint-haiti-1902': {
		citation:
			'United States, Director of the Mint, Annual Report (1903), “Haiti: letter of the consulate-general, 2 October 1903”',
		url: 'https://archive.org/details/annualreportofdi1903unit',
		text: 'https://archive.org/download/annualreportofdi1903unit/annualreportofdi1903unit_djvu.txt'
	},
	'mint-haiti-1904': {
		citation:
			'United States, Director of the Mint, Annual Report (1905), “Haiti. Answers to interrogatories, 1904”',
		url: 'https://archive.org/details/annualreportofdi1905unit_n6f2',
		text: 'https://archive.org/download/annualreportofdi1905unit_n6f2/annualreportofdi1905unit_n6f2_djvu.txt'
	},
	'mint-haiti-1905': {
		citation:
			'United States, Director of the Mint, Annual Report (1906), “Haiti. Answers to interrogatories, 1905”',
		url: 'https://archive.org/details/annualreportofdi1906unit_u4f6',
		text: 'https://archive.org/download/annualreportofdi1906unit_u4f6/annualreportofdi1906unit_u4f6_djvu.txt'
	},
	'mint-haiti-1906': {
		citation:
			'United States, Director of the Mint, Annual Report (1907), “Haiti. Answers to interrogatories, 1906”',
		url: 'https://archive.org/details/annualreportofdi1907unit_k0u6',
		text: 'https://archive.org/download/annualreportofdi1907unit_k0u6/annualreportofdi1907unit_k0u6_djvu.txt'
	},
	'mint-haiti-1907': {
		citation:
			'United States, Director of the Mint, Annual Report (1908), “Haiti. Answers to interrogatories, 1907”',
		url: 'https://archive.org/details/annualreportofdi1908unit_g7y7',
		text: 'https://archive.org/download/annualreportofdi1908unit_g7y7/annualreportofdi1908unit_g7y7_djvu.txt'
	},
	'mint-haiti-1908': {
		citation:
			'United States, Director of the Mint, Annual Report (1909), “Haiti. Answers to interrogatories, 1908”',
		url: 'https://archive.org/details/annualreportofdi1909unit',
		text: 'https://archive.org/download/annualreportofdi1909unit/annualreportofdi1909unit_djvu.txt'
	},
	'mint-haiti-1909': {
		citation:
			'United States, Director of the Mint, Annual Report (1910), “Haiti. Answers to interrogatories, 1909”',
		url: 'https://archive.org/details/AnnualReportOfTheDirectorOfTheMint1910',
		text: 'https://archive.org/download/AnnualReportOfTheDirectorOfTheMint1910/Annual_Report_of_the_Director_of_the_Mint-1910_djvu.txt'
	},
	'mint-haiti-1910': {
		citation:
			'United States, Director of the Mint, Annual Report (1911), “Haiti. Answers to interrogatories, 1910”',
		url: 'https://archive.org/details/annualreportofdi1911unit',
		text: 'https://archive.org/download/annualreportofdi1911unit/annualreportofdi1911unit_djvu.txt'
	},
	'mint-haiti-1911': {
		citation:
			'United States, Director of the Mint, Annual Report (1912), “Haiti. Answers to interrogatories, 1911”',
		url: 'https://archive.org/details/annualreportofdi1913unit_e1p6',
		text: 'https://archive.org/download/annualreportofdi1913unit_e1p6/annualreportofdi1913unit_e1p6_djvu.txt'
	},
	'mint-haiti-1912': {
		citation:
			'United States, Director of the Mint, Annual Report (1913), “Haiti. Answers to interrogatories, 1912”',
		url: 'https://archive.org/details/annualreportofdi1913unit_a1e0',
		text: 'https://archive.org/download/annualreportofdi1913unit_a1e0/annualreportofdi1913unit_a1e0_djvu.txt'
	},
	'mint-haiti-1913': {
		citation:
			'United States, Director of the Mint, Annual Report (1914), “Haiti. Answers to interrogatories, 1913”',
		url: 'https://archive.org/details/annualreportofdi1914unit_s5p7',
		text: 'https://archive.org/download/annualreportofdi1914unit_s5p7/annualreportofdi1914unit_s5p7_djvu.txt'
	},
	'mint-haiti-1915': {
		citation: 'United States, Director of the Mint, Annual Report (1916), “Haiti”, p. 93',
		url: 'https://archive.org/details/annualreportofdi1916unit_k0l2',
		text: 'https://archive.org/download/annualreportofdi1916unit_k0l2/annualreportofdi1916unit_k0l2_djvu.txt'
	},
	'mint-haiti-1917': {
		citation: 'United States, Director of the Mint, Annual Report (1918), “Haiti”, p. 168',
		url: 'https://archive.org/details/annualreportofdi1918unit_x2e4',
		text: 'https://archive.org/download/annualreportofdi1918unit_x2e4/annualreportofdi1918unit_x2e4_djvu.txt'
	},
	'frus-1914-519': {
		citation:
			'US Department of State, Foreign Relations of the United States 1914, document 519 (the American minister in Haiti, 9 June 1914)',
		url: 'https://history.state.gov/historicaldocuments/frus1914/d519',
		text: 'https://history.state.gov/historicaldocuments/frus1914/d519',
		html: true
	},
	'frus-1919-v2-314': {
		citation:
			'US Department of State, Foreign Relations of the United States 1919, vol. II, document 314 (Convention of 12 April 1919)',
		url: 'https://history.state.gov/historicaldocuments/frus1919v02/d314',
		text: 'https://history.state.gov/historicaldocuments/frus1919v02/d314',
		html: true
	},
	'frus-1943-v4-983': {
		citation:
			'US Department of State, Foreign Relations of the United States 1943, vol. IV, document 983 (15 December 1943)',
		url: 'https://history.state.gov/historicaldocuments/frus1943v04/d983',
		text: 'https://history.state.gov/historicaldocuments/frus1943v04/d983',
		html: true
	},
	// Djibouti's franc at par with the French franc until March 1949 (R-024).
	'liganda-dj': {
		citation: 'Liganda, “Monetary History: Djibouti”',
		url: 'https://liganda.ch/ligmohi/DJ_monhist.html',
		text: 'https://liganda.ch/ligmohi/DJ_monhist.html',
		html: true
	},
	'rowiki-leu': {
		citation: 'Wikipedia (Română), “Leu românesc”',
		url: 'https://ro.wikipedia.org/wiki/Leu_rom%C3%A2nesc',
		text: 'https://ro.wikipedia.org/w/index.php?title=Leu_rom%C3%A2nesc&action=render',
		html: true
	},
	'rowiki-romanat': {
		citation: 'Wikipedia (Română), “Romanat”',
		url: 'https://ro.wikipedia.org/wiki/Romanat',
		text: 'https://ro.wikipedia.org/w/index.php?title=Romanat&action=render',
		html: true
	},
	'cawiki-lliura-barcelonina': {
		citation: 'Viquipèdia (Català), “Lliura barcelonina”',
		url: 'https://ca.wikipedia.org/wiki/Lliura_barcelonina',
		text: 'https://ca.wikipedia.org/w/index.php?title=Lliura_barcelonina&action=render',
		html: true
	},
	// R-097 (2026-12-17): the Danish West Indian rigsdaler.
	'dawiki-vestindisk-rigsdaler': {
		citation: 'Wikipedia (Dansk), “Dansk vestindisk rigsdaler”',
		url: 'https://da.wikipedia.org/wiki/Dansk_vestindisk_rigsdaler',
		text: 'https://da.wikipedia.org/w/index.php?title=Dansk_vestindisk_rigsdaler&action=render',
		html: true
	},
	// R-104 (2026-12-17): the Java rupee and the Indies guilder that replaced it.
	'nlwiki-javaanse-roepie': {
		citation: 'Wikipedia (Nederlands), “Javaanse roepie”',
		url: 'https://nl.wikipedia.org/wiki/Javaanse_roepie',
		text: 'https://nl.wikipedia.org/w/index.php?title=Javaanse_roepie&action=render',
		html: true
	},
	// R-104: the tariff of 14 January 1817 for the Indies, from the coin encyclopaedia's own wiki.
	'wmp-nederlandsch-indie': {
		citation: 'Wiki Munten en papiergeld, “Nederlandsch-Indië”',
		url: 'https://wiki.muntenenpapiergeld.nl/index.php?title=Nederlandsch-Indi%C3%AB',
		text: 'https://wiki.muntenenpapiergeld.nl/index.php?title=Nederlandsch-Indi%C3%AB',
		html: true
	},
	'dewiki-karbowanez': {
		citation: 'Wikipedia (Deutsch), “Karbowanez” (Internet Archive copy, 2026-02-08)',
		url: 'https://web.archive.org/web/20260208185721/https://de.wikipedia.org/wiki/Karbowanez',
		text: 'https://web.archive.org/web/20260208185721id_/https://de.wikipedia.org/wiki/Karbowanez',
		html: true
	},
	'nlwiki-ni-gulden': {
		citation: 'Wikipedia (Nederlands), “Nederlands-Indische gulden”',
		url: 'https://nl.wikipedia.org/wiki/Nederlands-Indische_gulden',
		text: 'https://nl.wikipedia.org/w/index.php?title=Nederlands-Indische_gulden&action=render',
		html: true
	},
	// R-097 (2026-12-17): French India's rupee, its reform of 1815 and its end in 1954.
	'frwiki-roupie-inde-francaise': {
		citation: 'Wikipedia (Français), “Roupie de l’Inde française”',
		url: 'https://fr.wikipedia.org/wiki/Roupie_de_l%27Inde_fran%C3%A7aise',
		text: 'https://fr.wikipedia.org/w/index.php?title=Roupie_de_l%27Inde_fran%C3%A7aise&action=render',
		html: true
	},
	// R-097 (2026-12-16): Puerto Rico's peso.
	'eswiki-peso-pr': {
		citation: 'Wikipedia (Español), “Peso puertorriqueño”',
		url: 'https://es.wikipedia.org/wiki/Peso_puertorrique%C3%B1o',
		text: 'https://es.wikipedia.org/w/index.php?title=Peso_puertorrique%C3%B1o&action=render',
		html: true
	},
	'usc-48-755': {
		citation:
			'48 U.S.C. § 755 (omitted), editorial note on the Act of 12 April 1900, ch. 191, § 11, 31 Stat. 80 (Legal Information Institute)',
		url: 'https://www.law.cornell.edu/uscode/text/48/755',
		text: 'https://www.law.cornell.edu/uscode/text/48/755',
		html: true
	},
	// R-024 (2026-12-16): the Estonian mark's rates in Tallinn.
	'etwiki-eesti-mark': {
		citation: 'Vikipeedia (Eesti), “Eesti mark”',
		url: 'https://et.wikipedia.org/wiki/Eesti_mark',
		text: 'https://et.wikipedia.org/w/index.php?title=Eesti_mark&action=render',
		html: true
	},
	'eswiki-tarja': {
		citation: 'Wikipedia (Español), “Tarja (moneda)”',
		url: 'https://es.wikipedia.org/wiki/Tarja_(moneda)',
		text: 'https://es.wikipedia.org/w/index.php?title=Tarja_(moneda)&action=render',
		html: true
	},
	// R-024 (2026-12-16): the boliviano of 1864.
	'eswiki-boliviano-1864': {
		citation: 'Wikipedia (Español), “Boliviano (moneda de Bolivia de 1864)”',
		url: 'https://es.wikipedia.org/wiki/Boliviano_(moneda_de_Bolivia_de_1864)',
		text: 'https://es.wikipedia.org/w/index.php?title=Boliviano_(moneda_de_Bolivia_de_1864)&action=render',
		html: true
	},
	'ruwiki-kopeika': {
		citation: 'Wikipedia (Русский), “Копейка”',
		url: 'https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BF%D0%B5%D0%B9%D0%BA%D0%B0',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%9A%D0%BE%D0%BF%D0%B5%D0%B9%D0%BA%D0%B0&action=render',
		html: true
	},
	// The 1718 standard for silver coins up to the ruble (R-024).
	'ruwiki-poltinnik': {
		citation: 'Wikipedia (Русский), “Пятьдесят копеек”',
		url: 'https://ru.wikipedia.org/wiki/%D0%9F%D1%8F%D1%82%D1%8C%D0%B4%D0%B5%D1%81%D1%8F%D1%82_%D0%BA%D0%BE%D0%BF%D0%B5%D0%B5%D0%BA',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%9F%D1%8F%D1%82%D1%8C%D0%B4%D0%B5%D1%81%D1%8F%D1%82_%D0%BA%D0%BE%D0%BF%D0%B5%D0%B5%D0%BA&action=render',
		html: true
	},
	// The silver ruble: 25–26 g in 1704, 18 g from 1764 (R-024).
	'ruwiki-rublevik': {
		citation: 'Wikipedia (Русский), “Один рубль (серебряная монета)”',
		url: 'https://ru.wikipedia.org/wiki/%D0%9E%D0%B4%D0%B8%D0%BD_%D1%80%D1%83%D0%B1%D0%BB%D1%8C_%28%D1%81%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D1%8F%D0%BD%D0%B0%D1%8F_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%B0%29',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%9E%D0%B4%D0%B8%D0%BD_%D1%80%D1%83%D0%B1%D0%BB%D1%8C_%28%D1%81%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D1%8F%D0%BD%D0%B0%D1%8F_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%B0%29&action=render',
		html: true
	},
	// The Russian pound in grams (R-024).
	'rahlf-2015': {
		citation: 'Rahlf, T. (Ed.). (2015). German Time Series Dataset, 1834–2012. figshare',
		url: 'https://doi.org/10.6084/m9.figshare.1450809.v1',
		text: 'https://api.figshare.com/v2/articles/1450809'
	},
	'gibson-smout-abstat2': {
		citation:
			'Gibson, A. J. S., & Smout, T. C. Scottish Economic History Database, 1550–1780, “Aberdeen Town Council Price Statutes; 1541 - 1701 (pt. 2)” (University of Exeter; http://www.ex.ac.uk/~ajgibson/scotdata/scot_database_home.html), archived 1997',
		url: 'https://web.archive.org/web/1997/http://www.ex.ac.uk/~ajgibson/scotdata/prices/abstat2.html',
		text: 'https://web.archive.org/web/1997id_/http://www.ex.ac.uk/~ajgibson/scotdata/prices/abstat2.html'
	},
	'gibson-smout-abstat4': {
		citation:
			'Gibson, A. J. S., & Smout, T. C. Scottish Economic History Database, 1550–1780, “Aberdeen Town Council Price Statutes; 1541 - 1701 (pt. 4)” (University of Exeter; http://www.ex.ac.uk/~ajgibson/scotdata/scot_database_home.html), archived 1997',
		url: 'https://web.archive.org/web/1997/http://www.ex.ac.uk/~ajgibson/scotdata/prices/abstat4.html',
		text: 'https://web.archive.org/web/1997id_/http://www.ex.ac.uk/~ajgibson/scotdata/prices/abstat4.html'
	},
	'ruwiki-mery': {
		citation: 'Wikipedia (Русский), “Русская система мер”',
		url: 'https://ru.wikipedia.org/wiki/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B0_%D0%BC%D0%B5%D1%80',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B0_%D0%BC%D0%B5%D1%80&action=render',
		html: true
	},
	// The silver ruble in assignat kopecks, yearly, 1769–1843 (R-024).
	'ruwiki-assignat': {
		citation: 'Wikipedia (Русский), “Ассигнационный рубль”',
		url: 'https://ru.wikipedia.org/wiki/%D0%90%D1%81%D1%81%D0%B8%D0%B3%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D0%B9_%D1%80%D1%83%D0%B1%D0%BB%D1%8C',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%90%D1%81%D1%81%D0%B8%D0%B3%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D0%B9_%D1%80%D1%83%D0%B1%D0%BB%D1%8C&action=render',
		html: true
	},
	'ruwiki-glinskaya': {
		citation: 'Wikipedia (Русский), “Денежная реформа Елены Глинской”',
		url: 'https://ru.wikipedia.org/wiki/%D0%94%D0%B5%D0%BD%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F_%D1%80%D0%B5%D1%84%D0%BE%D1%80%D0%BC%D0%B0_%D0%95%D0%BB%D0%B5%D0%BD%D1%8B_%D0%93%D0%BB%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B9',
		text: 'https://ru.wikipedia.org/w/index.php?title=%D0%94%D0%B5%D0%BD%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F_%D1%80%D0%B5%D1%84%D0%BE%D1%80%D0%BC%D0%B0_%D0%95%D0%BB%D0%B5%D0%BD%D1%8B_%D0%93%D0%BB%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B9&action=render',
		html: true
	},
	// The akçe's first and last years (R-041).
	'trwiki-akce': {
		citation: 'Wikipedia (Türkçe), “Akçe”',
		url: 'https://tr.wikipedia.org/wiki/Ak%C3%A7e',
		text: 'https://tr.wikipedia.org/w/index.php?title=Ak%C3%A7e&action=render',
		html: true
	},
	// The pound Scots against sterling in 1560 and from 1603 (R-040).
	'nrs-money': {
		citation: 'National Records of Scotland, ScotlandsPeople, “Dates, numbers and sums of money”',
		url: 'https://www.scotlandspeople.gov.uk/help-and-support/guides/dates-numbers-and-sums-money',
		text: 'https://api.scotlandspeople.gov.uk/help-and-support/guides/dates-numbers-and-sums-money',
		html: true
	},
	// The écu's value from 1689 (R-073).
	// The decimal Austrian gulden's first year, 1858 (R-074); read from the Internet Archive's copy.
	// The API refused the article (HTTP 429) on 2026-12-14; its archived copy of 2026-01-15 (R-082).
	// The API returned no text on 2026-12-14; its archived copy of 2025-12-27 (R-082). Unsourced.
	'gage-1648': {
		citation:
			'Gage, T. (1648). The English-American his travail by sea and land: or, a new survey of the West India’s (London), chap. XII (Project Gutenberg ebook 54425)',
		url: 'https://www.gutenberg.org/ebooks/54425',
		text: 'https://mirrors.xmission.com/gutenberg/5/4/4/2/54425/54425-0.txt'
	},
	'gemelli-1699-6': {
		citation:
			'Gemelli Careri, G. F. (1699). Giro del mondo, vol. 6 (Naples: Giuseppe Roselli), pp. 5, 55',
		url: 'https://archive.org/details/girodelmondodeld06geme',
		text: 'https://archive.org/download/girodelmondodeld06geme/girodelmondodeld06geme_djvu.txt'
	},
	'joyce-1913-2': {
		citation:
			'Joyce, P. W. (1913). A Social History of Ancient Ireland, 2nd ed., vol. 2. Dublin: Gill, p. 378',
		url: 'https://archive.org/details/socialhistory2nd02joycuoft',
		text: 'https://archive.org/download/socialhistory2nd02joycuoft/socialhistory2nd02joycuoft_djvu.txt'
	},
	'joyce-1913-2-cattle': {
		citation:
			'Joyce, P. W. (1913). A Social History of Ancient Ireland, 2nd ed., vol. 2. Dublin: Gill, pp. 277 and 385–386',
		url: 'https://archive.org/details/socialhistory2nd02joycuoft',
		text: 'https://archive.org/download/socialhistory2nd02joycuoft/socialhistory2nd02joycuoft_djvu.txt'
	},
	'celt-au-1106': {
		citation:
			'The Annals of Ulster (to A.D. 1131), ed. and trans. S. Mac Airt and G. Mac Niocaill (1983), s.a. 1106 §4, CELT edition',
		url: 'https://celt.ucc.ie/published/T100001A.html',
		text: 'https://celt.ucc.ie/published/T100001A.html',
		html: true
	},
	// R-193: the Vienna exchange by month, 1805–1813, and the Bankozettel's rate, 1799–1811.
	'beer-1877': {
		citation:
			'Beer, A. (1877). Die Finanzen Oesterreichs im XIX. Jahrhundert. Nach archivalischen Quellen. Prag: F. Tempsky, pp. 394–397',
		url: 'https://archive.org/details/diefinanzenoeste00beeruoft',
		text: 'https://archive.org/download/diefinanzenoeste00beeruoft/diefinanzenoeste00beeruoft_djvu.txt'
	},
	'miranda-2021': {
		citation:
			'Miranda Parrondo, M. de (2021). The “Monetary Reordering” and Exchange Rate Distortions. Horizonte Cubano, Columbia Law School',
		url: 'https://horizontecubano.law.columbia.edu/news/monetary-reordering-and-exchange-rate-distortions',
		text: 'https://horizontecubano.law.columbia.edu/news/monetary-reordering-and-exchange-rate-distortions',
		html: true
	},
	'wb-rtfx-syr': {
		citation:
			'World Bank, Syrian Arab Republic – Real Time Prices: currency prices (Humanitarian Data Exchange, file of June 2026)',
		url: 'https://data.humdata.org/dataset/syrian-arab-republic-real-time-prices',
		text: 'https://data.humdata.org/dataset/cdbab3d0-c155-4420-a154-8b116f5fd6ad/resource/4fa1a398-17f6-41f4-be05-40505c8691e0/download/real-time-currency-prices-for-syrian-arab-republic.csv'
	},
	'phillips-1866': {
		citation:
			'Phillips, H. (1866). Continental Paper Money: Historical Sketches of American Paper Currency, Second Series. Roxbury, Mass.: W. Elliot Woodward, pp. 25, 183 and 206–207 (Appendix D)',
		url: 'https://archive.org/details/continentalpaper00phil',
		text: 'https://archive.org/download/continentalpaper00phil/continentalpaper00phil_djvu.txt'
	},
	// R-096: the Russian Far East's money, 1914–1924; Kolchak's Siberian notes against the yen.
	'pogrebetsky-1924': {
		citation:
			'Погребецкий, М. И. (1924). Денежное обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924). Харбин',
		url: 'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24',
		text: 'https://archive.org/download/denezhnoeobraschenieidenezhnyeznakidaln24/denezhnoeobraschenieidenezhnyeznakidaln24_djvu.txt'
	},
	// R-093: Massachusetts's scale of depreciation for the new emission of 1780.
	'felt-1839': {
		citation:
			'Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, pp. 196 and 211',
		url: 'https://archive.org/details/historicalaccoun00feltuoft',
		text: 'https://archive.org/download/historicalaccoun00feltuoft/historicalaccoun00feltuoft_djvu.txt'
	},
	'felt-1839-corn': {
		citation:
			'Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, pp. 16, 21, 41 and 243',
		url: 'https://archive.org/details/historicalaccoun00feltuoft',
		text: 'https://archive.org/download/historicalaccoun00feltuoft/historicalaccoun00feltuoft_djvu.txt'
	},
	'bullock-1895': {
		citation:
			'Bullock, C. J. (1895). The Finances of the United States from 1775 to 1789. Bulletin of the University of Wisconsin, Economics, Political Science and History Series 1(2), pp. 133 and 137–138',
		url: 'https://archive.org/details/cu31924014007516',
		text: 'https://archive.org/download/cu31924014007516/cu31924014007516_djvu.txt'
	},
	// R-094: on the departments' tables of depreciation, and the assignats' exchange for mandats.
	'harris-1930': {
		citation:
			'Harris, S. E. (1930). The Assignats. Harvard Economic Studies 33. Cambridge, Mass.: Harvard University Press, pp. 109 and 227',
		url: 'https://archive.org/details/assignats0000seha',
		text: 'https://archive.org/download/assignats0000seha/assignats0000seha_djvu.txt'
	},
	// R-096: the Soviet roubles of 1922 and 1923. Its own PDF has no text layer.
	'yurovsky-1925': {
		citation:
			'Yurovsky, L. N. (1925). Currency Problems and Policy of the Soviet Union. London: Leonard Parsons, pp. 47–48',
		url: 'https://archive.org/details/in.ernet.dli.2015.228655',
		text: 'https://archive.org/download/in.ernet.dli.2015.228655/2015.228655.Currency-Problem_djvu.txt'
	},
	// R-098: the gold coin's purchasing power in 1922.
	'yurovsky-1925-gold': {
		citation:
			'Yurovsky, L. N. (1925). Currency Problems and Policy of the Soviet Union. London: Leonard Parsons, pp. 82–83',
		url: 'https://archive.org/details/in.ernet.dli.2015.228655',
		text: 'https://archive.org/download/in.ernet.dli.2015.228655/2015.228655.Currency-Problem_djvu.txt'
	},
	// The same books, at the pages the histories quote (R-079).
	'harris-1930-assignat': {
		citation:
			'Harris, S. E. (1930). The Assignats. Harvard Economic Studies 33. Cambridge, Mass.: Harvard University Press, p. 185',
		url: 'https://archive.org/details/assignats0000seha',
		text: 'https://archive.org/download/assignats0000seha/assignats0000seha_djvu.txt'
	},
	'harris-1930-mandat': {
		citation:
			'Harris, S. E. (1930). The Assignats. Harvard Economic Studies 33. Cambridge, Mass.: Harvard University Press, pp. 205 and 225–226',
		url: 'https://archive.org/details/assignats0000seha',
		text: 'https://archive.org/download/assignats0000seha/assignats0000seha_djvu.txt'
	},
	'yurovsky-1925-chervonets': {
		citation:
			'Yurovsky, L. N. (1925). Currency Problems and Policy of the Soviet Union. London: Leonard Parsons, pp. 76, 84, 87 and 89',
		url: 'https://archive.org/details/in.ernet.dli.2015.228655',
		text: 'https://archive.org/download/in.ernet.dli.2015.228655/2015.228655.Currency-Problem_djvu.txt'
	},
	'yurovsky-1925-reform': {
		citation:
			'Yurovsky, L. N. (1925). Currency Problems and Policy of the Soviet Union. London: Leonard Parsons, pp. 104 and 121',
		url: 'https://archive.org/details/in.ernet.dli.2015.228655',
		text: 'https://archive.org/download/in.ernet.dli.2015.228655/2015.228655.Currency-Problem_djvu.txt'
	},
	'mitchell-1908': {
		citation:
			'Mitchell, W. C. (1908). Gold, Prices, and Wages under the Greenback Standard. University of California Publications in Economics 1, p. 6',
		url: 'https://archive.org/details/goldpricesandwa00mitcgoog',
		text: 'https://archive.org/download/goldpricesandwa00mitcgoog/goldpricesandwa00mitcgoog_djvu.txt'
	},
	'schwab-1901': {
		citation:
			'Schwab, J. C. (1901). The Confederate States of America, 1861–1865: A Financial and Industrial History of the South during the Civil War. New York: Scribner, pp. 9, 65 and 166–167',
		url: 'https://archive.org/details/confederatestate00schw',
		text: 'https://archive.org/download/confederatestate00schw/confederatestate00schw_djvu.txt'
	},
	'bowrey-1905': {
		citation:
			'Bowrey, T. (1905). A Geographical Account of Countries Round the Bay of Bengal, 1669 to 1679, ed. R. C. Temple. Hakluyt Society, 2nd ser. 12, pp. 200, 218–219 and notes',
		url: 'https://archive.org/details/ageographicalac00bowrgoog',
		text: 'https://archive.org/download/ageographicalac00bowrgoog/ageographicalac00bowrgoog_djvu.txt'
	},
	'prinsep-1858-2': {
		citation:
			'Prinsep, J. (1858). Essays on Indian Antiquities, ed. E. Thomas, vol. 2: Useful Tables, p. 94 (Extracts from Elliot’s Glossary)',
		url: 'https://archive.org/details/essaysonindiana02pringoog',
		text: 'https://archive.org/download/essaysonindiana02pringoog/essaysonindiana02pringoog_djvu.txt'
	},
	'gibb-1929': {
		citation:
			'Ibn Battuta, Travels in Asia and Africa, 1325–1354, trans. H. A. R. Gibb (London: Routledge, 1929), pp. 150, 240, 243–244, 333 and note 14',
		url: 'https://archive.org/details/dli.ernet.16353',
		text: 'https://archive.org/download/dli.ernet.16353/16353-Ibn%20Battuta%20Travels%20In%20Asia%20And%20Africa_djvu.txt'
	},
	'humboldt-1811-3': {
		citation:
			'Humboldt, A. de (1811). Political essay on the kingdom of New Spain, trans. J. Black, vol. 3 (London), p. 26',
		url: 'https://archive.org/details/10912704bsb',
		text: 'https://archive.org/download/10912704bsb/10912704bsb_djvu.txt'
	},
	'enwiki-history-of-chocolate': {
		citation: 'Wikipedia, “History of chocolate” (Internet Archive copy, 2025-12-31)',
		url: 'https://en.wikipedia.org/wiki/History_of_chocolate',
		text: 'https://web.archive.org/web/20251231210018id_/https://en.wikipedia.org/wiki/History_of_chocolate',
		html: true
	},
	'enwiki-carthaginian-currency': {
		citation: 'Wikipedia, “Carthaginian currency” (Internet Archive copy, 2025-12-27)',
		url: 'https://en.wikipedia.org/wiki/Carthaginian_currency',
		text: 'https://web.archive.org/web/20251227182233id_/https://en.wikipedia.org/wiki/Carthaginian_currency',
		html: true
	},
	'enwiki-wampum': {
		citation: 'Wikipedia, “Wampum” (Internet Archive copy, 2026-01-06)',
		url: 'https://en.wikipedia.org/wiki/Wampum',
		text: 'https://web.archive.org/web/20260106141710id_/https://en.wikipedia.org/wiki/Wampum',
		html: true
	},
	'enwiki-grivna': {
		citation: 'Wikipedia, “Grivna” (Internet Archive copy, 2025-12-22)',
		url: 'https://en.wikipedia.org/wiki/Grivna',
		text: 'https://web.archive.org/web/20251222094036id_/https://en.wikipedia.org/wiki/Grivna',
		html: true
	},
	'itwiki-ducato-due-sicilie': {
		citation: 'Wikipedia (Italiano), “Ducato delle Due Sicilie”',
		url: 'https://it.wikipedia.org/wiki/Ducato_delle_Due_Sicilie',
		text: 'https://it.wikipedia.org/w/index.php?title=Ducato_delle_Due_Sicilie&action=render',
		html: true
	},
	'bancaditalia-cronologia': {
		citation: 'Banca d’Italia, “Cronologia” (exhibition on money)',
		url: 'https://www.bancaditalia.it/servizi-cittadino/mostre-ed-eventi/mostra-moneta/esplora/stanza-a/cronologia/index.html',
		text: 'https://www.bancaditalia.it/servizi-cittadino/mostre-ed-eventi/mostra-moneta/esplora/stanza-a/cronologia/index.html',
		html: true
	},
	'itwiki-lira-lucchese': {
		citation: 'Wikipedia (Italiano), “Lira lucchese”',
		url: 'https://it.wikipedia.org/wiki/Lira_lucchese',
		text: 'https://it.wikipedia.org/w/index.php?title=Lira_lucchese&action=render',
		html: true
	},
	'itwiki-franco-lucca': {
		citation: 'Wikipedia (Italiano), “Franco di Lucca”',
		url: 'https://it.wikipedia.org/wiki/Franco_di_Lucca',
		text: 'https://it.wikipedia.org/w/index.php?title=Franco_di_Lucca&action=render',
		html: true
	},
	'itwiki-lira-austriaca': {
		citation: 'Wikipedia (Italiano), “Lira austriaca”',
		url: 'https://it.wikipedia.org/wiki/Lira_austriaca',
		text: 'https://it.wikipedia.org/w/index.php?title=Lira_austriaca&action=render',
		html: true
	},
	'metrologia-napoli': {
		citation: '“La metrologia nel Regno di Napoli”, Nuovo Monitore Napoletano',
		url: 'https://nuovomonitorenapoletano.it/index.php?Itemid=28&catid=38%3Astoria-miscellanea&id=2852%3Ala-metrologia-nel-regno-di-napoli&option=com_content&view=article',
		text: 'https://nuovomonitorenapoletano.it/index.php?Itemid=28&catid=38%3Astoria-miscellanea&id=2852%3Ala-metrologia-nel-regno-di-napoli&option=com_content&view=article',
		html: true
	},
	'enwiki-genoese-lira': {
		citation: 'Wikipedia, “Genoese lira” (Internet Archive copy, 2025-11-13)',
		url: 'https://en.wikipedia.org/wiki/Genoese_lira',
		text: 'https://web.archive.org/web/20251113093731id_/https://en.wikipedia.org/wiki/Genoese_lira',
		html: true
	},
	'enwiki-milanese-lira': {
		citation: 'Wikipedia, “Milanese scudo” (Internet Archive copy, 2026-01-20)',
		url: 'https://en.wikipedia.org/wiki/Milanese_scudo',
		text: 'https://web.archive.org/web/20260120073031id_/https://en.wikipedia.org/wiki/Milanese_lira',
		html: true
	},
	'enwiki-massachusetts-pound': {
		citation: 'Wikipedia, “Massachusetts pound” (Internet Archive copy, 2025-12-28)',
		url: 'https://en.wikipedia.org/wiki/Massachusetts_pound',
		text: 'https://web.archive.org/web/20251228164715id_/https://en.wikipedia.org/wiki/Massachusetts_pound',
		html: true
	},
	'enwiki-connecticut-pound': {
		citation: 'Wikipedia, “Connecticut pound” (Internet Archive copy, 2026-01-02)',
		url: 'https://en.wikipedia.org/wiki/Connecticut_pound',
		text: 'https://web.archive.org/web/20260102001945id_/https://en.wikipedia.org/wiki/Connecticut_pound',
		html: true
	},
	'enwiki-rhode-island-pound': {
		citation: 'Wikipedia, “Rhode Island pound” (Internet Archive copy, 2026-01-04)',
		url: 'https://en.wikipedia.org/wiki/Rhode_Island_pound',
		text: 'https://web.archive.org/web/20260104091057id_/https://en.wikipedia.org/wiki/Rhode_Island_pound',
		html: true
	},
	'enwiki-mamluk-sultanate': {
		citation: 'Wikipedia, “Mamluk Sultanate” (Internet Archive copy, 2026-01-04)',
		url: 'https://en.wikipedia.org/wiki/Mamluk_Sultanate',
		text: 'https://web.archive.org/web/20260104070456id_/https://en.wikipedia.org/wiki/Mamluk_sultanate',
		html: true
	},
	'enwiki-ducat': {
		citation: 'Wikipedia, “Ducat” (Internet Archive copy, 2025-12-24)',
		url: 'https://en.wikipedia.org/wiki/Ducat',
		text: 'https://web.archive.org/web/20251224021544id_/https://en.wikipedia.org/wiki/Ducat',
		html: true
	},
	'enwiki-hungarian-forint': {
		citation: 'Wikipedia, “Hungarian forint” (Internet Archive copy, 2026-01-02)',
		url: 'https://en.wikipedia.org/wiki/Hungarian_forint',
		text: 'https://web.archive.org/web/20260102113925id_/https://en.wikipedia.org/wiki/Hungarian_forint',
		html: true
	},
	'enwiki-fatimid-coinage': {
		citation: 'Wikipedia, “Fatimid coinage” (Internet Archive copy, 2025-10-01)',
		url: 'https://en.wikipedia.org/wiki/Fatimid_coinage',
		text: 'https://web.archive.org/web/20251001132421id_/https://en.wikipedia.org/wiki/Fatimid_coinage',
		html: true
	},
	'enwiki-aksumite-currency': {
		citation: 'Wikipedia, “Aksumite currency” (Internet Archive copy, 2025-12-19)',
		url: 'https://en.wikipedia.org/wiki/Aksumite_currency',
		text: 'https://web.archive.org/web/20251219110501id_/https://en.wikipedia.org/wiki/Aksumite_currency',
		html: true
	},
	'enwiki-kushan-empire': {
		citation: 'Wikipedia, “Kushan Empire” (Internet Archive copy, 2025-12-28)',
		url: 'https://en.wikipedia.org/wiki/Kushan_Empire',
		text: 'https://web.archive.org/web/20251228032740id_/https://en.wikipedia.org/wiki/Kushan_Empire',
		html: true
	},
	'enwiki-ptolemaic-coinage': {
		citation: 'Wikipedia, “Ptolemaic coinage” (Internet Archive copy, 2025-12-25)',
		url: 'https://en.wikipedia.org/wiki/Ptolemaic_coinage',
		text: 'https://web.archive.org/web/20251225065930id_/https://en.wikipedia.org/wiki/Ptolemaic_coinage',
		html: true
	},
	'enwiki-mz-real': {
		citation: 'Wikipedia, “Mozambican real” (Internet Archive copy, 2025-12-27)',
		url: 'https://en.wikipedia.org/wiki/Mozambican_real',
		text: 'https://web.archive.org/web/20251227105037id_/https://en.wikipedia.org/wiki/Mozambican_real',
		html: true
	},
	'liganda-gp': {
		citation: 'Liganda, “Monetary History: Guadeloupe”, 1670–1974',
		url: 'https://liganda.ch/ligmohi/GP_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/GP_ccyunit.html',
		html: true
	},
	// Its section on Réunion's money.
	'notices-coloniales-1885': {
		citation:
			'Ministère de la Marine et des Colonies. Notices coloniales publiées à l’occasion de l’Exposition universelle d’Anvers en 1885, vol. 2',
		url: 'https://archive.org/details/noticescoloniale02faur',
		text: 'https://archive.org/download/noticescoloniale02faur/noticescoloniale02faur_djvu.txt'
	},
	'liganda-re': {
		citation: 'Liganda, “Monetary History: Réunion”, 1723–1975',
		url: 'https://liganda.ch/ligmohi/RE_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/RE_ccyunit.html',
		html: true
	},
	'liganda-mq': {
		citation: 'Liganda, “Monetary History: Martinique”, 1670–1974',
		url: 'https://liganda.ch/ligmohi/MQ_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/MQ_ccyunit.html',
		html: true
	},
	// R-104: the Azores' money of account; the live articles aren't read, only archived copies.
	'enwiki-azorean-real': {
		citation: 'Wikipedia, “Azorean real” (Internet Archive copy, 2026-01-15)',
		url: 'https://en.wikipedia.org/wiki/Azorean_real',
		text: 'https://web.archive.org/web/20260115015857id_/https://en.wikipedia.org/wiki/Azorean_real',
		html: true
	},
	'ptwiki-moeda-insulana': {
		citation: 'Wikipedia (Português), “Moeda insulana” (Internet Archive copy, 2025-11-04)',
		url: 'https://pt.wikipedia.org/wiki/Moeda_insulana',
		text: 'https://web.archive.org/web/20251104223314id_/https://pt.wikipedia.org/wiki/Moeda_insulana',
		html: true
	},
	// An interview with the author of Nova História da Moeda Insulana 1750–1932 (Trigueiros, 2023).
	'acoriano-oriental-2023': {
		citation:
			'Açoriano Oriental, “Livro conta a história da moeda insulana nos Açores”, 6 May 2023 (on A. M. Trigueiros, Nova História da Moeda Insulana 1750–1932)',
		url: 'https://www.acorianooriental.pt/noticia/livro-conta-a-historia-da-moeda-insulana-nos-acores-350655',
		text: 'https://www.acorianooriental.pt/noticia/livro-conta-a-historia-da-moeda-insulana-nos-acores-350655',
		html: true
	},
	// R-104: when the star pagoda became Madras's standard, and what surviving coins weigh.
	'noble-star-pagoda': {
		citation:
			'Noble Numismatics, sale 63, lot 6790: Madras Presidency, gold star pagoda, c. 1740–1807',
		url: 'https://www.noble.com.au/auctions/lot/?id=88461',
		text: 'https://www.noble.com.au/auctions/lot/?id=88461',
		html: true
	},
	'enwiki-st-real': {
		citation: 'Wikipedia, “São Tomé and Príncipe real” (Internet Archive copy, 2026-01-15)',
		url: 'https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe_real',
		text: 'https://web.archive.org/web/20260115233104id_/https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe_real',
		html: true
	},
	'enwiki-albus-coin': {
		citation: 'Wikipedia, “Albus (coin)” (Internet Archive copy, 2025-09-15)',
		url: 'https://en.wikipedia.org/wiki/Albus_(coin)',
		text: 'https://web.archive.org/web/20250915230742id_/https://en.wikipedia.org/wiki/Albus_(coin)',
		html: true
	},
	'enwiki-hindu-shahis': {
		citation: 'Wikipedia, “Hindu Shahis” (Internet Archive copy, 2026-12-13)',
		url: 'https://en.wikipedia.org/wiki/Hindu_Shahis',
		text: 'https://web.archive.org/web/20261213075610id_/https://en.wikipedia.org/wiki/Hindu_Shahis',
		html: true
	},
	'enwiki-indo-sasanian-coinage': {
		citation: 'Wikipedia, “Indo-Sasanian coinage” (Internet Archive copy, 2026-04-22)',
		url: 'https://en.wikipedia.org/wiki/Indo-Sasanian_coinage',
		text: 'https://web.archive.org/web/20260422192254id_/https://en.wikipedia.org/wiki/Indo-Sasanian_coinage',
		html: true
	},
	'enwiki-shell-money': {
		citation: 'Wikipedia, “Shell money” (Internet Archive copy, 2026-11-15)',
		url: 'https://en.wikipedia.org/wiki/Shell_money',
		text: 'https://web.archive.org/web/20261115232740id_/https://en.wikipedia.org/wiki/Shell_money',
		html: true
	},
	'enwiki-seleucid-coinage': {
		citation: 'Wikipedia, “Seleucid coinage” (Internet Archive copy, 2025-11-27)',
		url: 'https://en.wikipedia.org/wiki/Seleucid_coinage',
		text: 'https://web.archive.org/web/20251127104224id_/https://en.wikipedia.org/wiki/Seleucid_coinage',
		html: true
	},
	'enwiki-coinage-of-india': {
		citation: 'Wikipedia, “Coinage of India” (Internet Archive copy, 2026-11-28)',
		url: 'https://en.wikipedia.org/wiki/Coinage_of_India',
		text: 'https://web.archive.org/web/20261128044539id_/https://en.wikipedia.org/wiki/Coinage_of_India',
		html: true
	},
	'cawiki-lliura-valenciana': {
		citation: 'Viquipèdia (Català), “Lliura valenciana” (Internet Archive copy, 2026-03-26)',
		url: 'https://ca.wikipedia.org/wiki/Lliura_valenciana',
		text: 'https://web.archive.org/web/20260326181856id_/https://ca.wikipedia.org/wiki/Lliura_valenciana',
		html: true
	},
	'cawiki-lliura-mallorquina': {
		citation: 'Viquipèdia (Català), “Lliura mallorquina” (Internet Archive copy, 2025-01-21)',
		url: 'https://ca.wikipedia.org/wiki/Lliura_mallorquina',
		text: 'https://web.archive.org/web/20250121123413id_/https://ca.wikipedia.org/wiki/Lliura_mallorquina',
		html: true
	},
	'nlwiki-groot': {
		citation: 'Wikipedia (Nederlands), “Groot (munt)” (Internet Archive copy, 2026-02-08)',
		url: 'https://nl.wikipedia.org/wiki/Groot_(munt)',
		text: 'https://web.archive.org/web/20260208215052id_/https://nl.wikipedia.org/wiki/Groot_(munt)',
		html: true
	},
	'eswiki-sanchete': {
		citation: 'Wikipedia (Español), “Sanchete (moneda)” (Internet Archive copy, 2025-11-05)',
		url: 'https://es.wikipedia.org/wiki/Sanchete_(moneda)',
		text: 'https://web.archive.org/web/20251105092838id_/https://es.wikipedia.org/wiki/Sanchete',
		html: true
	},
	// The Internet Archive catalogues this scan as the 1886 edition; its title page is Crooke's of 1903.
	'hobson-jobson-1903': {
		citation:
			'Yule, H., & Burnell, A. C. (1903). Hobson-Jobson: A glossary of colloquial Anglo-Indian words and phrases (new ed., W. Crooke, Ed.). London: John Murray, s.v. “Cowry” (public domain), archive.org text',
		url: 'https://archive.org/details/hobsonjobsonbein00yuleuoft',
		text: 'https://archive.org/download/hobsonjobsonbein00yuleuoft/hobsonjobsonbein00yuleuoft_djvu.txt'
	},
	'enwiki-maravedi': {
		citation: 'Wikipedia, “Maravedí” (Internet Archive copy, 2026-11-12)',
		url: 'https://en.wikipedia.org/wiki/Maraved%C3%AD',
		text: 'https://web.archive.org/web/20261112201908id_/https://en.wikipedia.org/wiki/Maraved%C3%AD',
		html: true
	},
	'enwiki-nepalese-mohur': {
		citation: 'Wikipedia, “Nepalese mohur” (Internet Archive copy, 2026-08-21)',
		url: 'https://en.wikipedia.org/wiki/Nepalese_mohur',
		text: 'https://web.archive.org/web/20260821191925id_/https://en.wikipedia.org/wiki/Nepalese_mohur',
		html: true
	},
	'enwiki-georgian-kuponi': {
		citation: 'Wikipedia, “Georgian kuponi” (Internet Archive copy, 2026-06-20)',
		url: 'https://en.wikipedia.org/wiki/Georgian_kuponi',
		text: 'https://web.archive.org/web/20260620092650id_/https://en.wikipedia.org/wiki/Georgian_kuponi',
		html: true
	},
	'enwiki-pfennig': {
		citation: 'Wikipedia, “Pfennig” (Internet Archive copy, 2026-09-06)',
		url: 'https://en.wikipedia.org/wiki/Pfennig',
		text: 'https://web.archive.org/web/20260906072444id_/https://en.wikipedia.org/wiki/Pfennig',
		html: true
	},
	'enwiki-parthian-coinage': {
		citation: 'Wikipedia, “Parthian coinage” (Internet Archive copy, 2026-10-18)',
		url: 'https://en.wikipedia.org/wiki/Parthian_coinage',
		text: 'https://web.archive.org/web/20261018191638id_/https://en.wikipedia.org/wiki/Parthian_coinage',
		html: true
	},
	'enwiki-gurjara-pratihara': {
		citation: 'Wikipedia, “Gurjara-Pratihara dynasty” (Internet Archive copy, 2026-12-10)',
		url: 'https://en.wikipedia.org/wiki/Gurjara-Pratihara_dynasty',
		text: 'https://web.archive.org/web/20261210055236id_/https://en.wikipedia.org/wiki/Gurjara-Pratihara_dynasty',
		html: true
	},
	'enwiki-croat-coin': {
		citation: 'Wikipedia, “Croat (coin)” (Internet Archive copy, 2025-11-17)',
		url: 'https://en.wikipedia.org/wiki/Croat_(coin)',
		text: 'https://web.archive.org/web/20251117143655id_/https://en.wikipedia.org/wiki/Croat_(coin)',
		html: true
	},
	'cawiki-croat': {
		citation: 'Viquipèdia (Català), “Croat (moneda)” (Internet Archive copy, 2026-04-17)',
		url: 'https://ca.wikipedia.org/wiki/Croat_(moneda)',
		text: 'https://web.archive.org/web/20260417125212id_/https://ca.wikipedia.org/wiki/Croat_(moneda)',
		html: true
	},
	'cawiki-moneda-catalana': {
		citation: 'Viquipèdia (Català), “Moneda catalana” (Internet Archive copy, 2026-04-22)',
		url: 'https://ca.wikipedia.org/wiki/Moneda_catalana',
		text: 'https://web.archive.org/web/20260422190505id_/https://ca.wikipedia.org/wiki/Moneda_catalana',
		html: true
	},
	'enwiki-bam': {
		citation:
			'Wikipedia, “Bosnia and Herzegovina convertible mark” (Internet Archive copy, 2026-12-10)',
		url: 'https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_convertible_mark',
		text: 'https://web.archive.org/web/20261210090819id_/https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_convertible_mark',
		html: true
	},
	'enwiki-botswana-pula': {
		citation: 'Wikipedia, “Botswana pula” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Botswana_pula',
		text: 'https://web.archive.org/web/20261102160444id_/https://en.wikipedia.org/wiki/Botswana_pula',
		html: true
	},
	'enwiki-karshapana': {
		citation: 'Wikipedia, “Karshapana” (Internet Archive copy, 2026-09-22)',
		url: 'https://en.wikipedia.org/wiki/Karshapana',
		text: 'https://web.archive.org/web/20260922011747id_/https://en.wikipedia.org/wiki/Karshapana',
		html: true
	},
	'enwiki-algerian-dinar': {
		citation: 'Wikipedia, “Algerian dinar” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Algerian_dinar',
		text: 'https://web.archive.org/web/20261102160445id_/https://en.wikipedia.org/wiki/Algerian_dinar',
		html: true
	},
	'enwiki-guyanese-dollar': {
		citation: 'Wikipedia, “Guyanese dollar” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Guyanese_dollar',
		text: 'https://web.archive.org/web/20261102160446id_/https://en.wikipedia.org/wiki/Guyanese_dollar',
		html: true
	},
	'enwiki-croatian-dinar': {
		citation: 'Wikipedia, “Croatian dinar” (Internet Archive copy, 2026-08-16)',
		url: 'https://en.wikipedia.org/wiki/Croatian_dinar',
		text: 'https://web.archive.org/web/20260816110944id_/https://en.wikipedia.org/wiki/Croatian_dinar',
		html: true
	},
	'enwiki-kenyan-shilling': {
		citation: 'Wikipedia, “Kenyan shilling” (Internet Archive copy, 2026-12-07)',
		url: 'https://en.wikipedia.org/wiki/Kenyan_shilling',
		text: 'https://web.archive.org/web/20261207222809id_/https://en.wikipedia.org/wiki/Kenyan_shilling',
		html: true
	},
	'enwiki-kazakhstani-tenge': {
		citation: 'Wikipedia, “Kazakhstani tenge” (Internet Archive copy, 2026-11-29)',
		url: 'https://en.wikipedia.org/wiki/Kazakhstani_tenge',
		text: 'https://web.archive.org/web/20261129113540id_/https://en.wikipedia.org/wiki/Kazakhstani_tenge',
		html: true
	},
	'enwiki-turkmen-manat': {
		citation: 'Wikipedia, “Turkmen manat” (Internet Archive copy, 2026-12-10)',
		url: 'https://en.wikipedia.org/wiki/Turkmen_manat',
		text: 'https://web.archive.org/web/20261210014754id_/https://en.wikipedia.org/wiki/Turkmen_manat',
		html: true
	},
	'enwiki-karbovanets': {
		citation: 'Wikipedia, “Karbovanets” (Internet Archive copy, 2026-05-07)',
		url: 'https://en.wikipedia.org/wiki/Karbovanets',
		text: 'https://web.archive.org/web/20260507105731id_/https://en.wikipedia.org/wiki/Karbovanets',
		html: true
	},
	'enwiki-vanuatu-vatu': {
		citation: 'Wikipedia, “Vanuatu vatu” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Vanuatu_vatu',
		text: 'https://web.archive.org/web/20261102160453id_/https://en.wikipedia.org/wiki/Vanuatu_vatu',
		html: true
	},
	'enwiki-argentine-peso-1983-1985': {
		citation: 'Wikipedia, “Argentine peso (1983–1985)” (Internet Archive copy, 2026-07-30)',
		url: 'https://en.wikipedia.org/wiki/Argentine_peso_(1983–1985)',
		text: 'https://web.archive.org/web/20260730211744id_/https://en.wikipedia.org/wiki/Argentine_peso_(1983–1985)',
		html: true
	},
	'enwiki-eastern-caribbean-dollar': {
		citation: 'Wikipedia, “Eastern Caribbean dollar” (Internet Archive copy, 2026-10-28)',
		url: 'https://en.wikipedia.org/wiki/Eastern_Caribbean_dollar',
		text: 'https://web.archive.org/web/20261028021052id_/https://en.wikipedia.org/wiki/Eastern_Caribbean_dollar',
		html: true
	},
	'enwiki-armenian-dram': {
		citation: 'Wikipedia, “Armenian dram” (Internet Archive copy, 2026-12-07)',
		url: 'https://en.wikipedia.org/wiki/Armenian_dram',
		text: 'https://web.archive.org/web/20261207222809id_/https://en.wikipedia.org/wiki/Armenian_dram',
		html: true
	},
	'enwiki-bhutanese-ngultrum': {
		citation: 'Wikipedia, “Bhutanese ngultrum” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Bhutanese_ngultrum',
		text: 'https://web.archive.org/web/20261102160444id_/https://en.wikipedia.org/wiki/Bhutanese_ngultrum',
		html: true
	},
	'enwiki-gambian-dalasi': {
		citation: 'Wikipedia, “Gambian dalasi” (Internet Archive copy, 2026-11-03)',
		url: 'https://en.wikipedia.org/wiki/Gambian_dalasi',
		text: 'https://web.archive.org/web/20261103193904id_/https://en.wikipedia.org/wiki/Gambian_dalasi',
		html: true
	},
	'enwiki-gold-as-an-investment': {
		citation: 'Wikipedia, “Gold as an investment” (Internet Archive copy, 2026-12-14)',
		url: 'https://en.wikipedia.org/wiki/Gold_as_an_investment',
		text: 'https://web.archive.org/web/20261214213346id_/https://en.wikipedia.org/wiki/Gold_as_an_investment',
		html: true
	},
	'enwiki-cayman-islands-dollar': {
		citation: 'Wikipedia, “Cayman Islands dollar” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Cayman_Islands_dollar',
		text: 'https://web.archive.org/web/20261102160448id_/https://en.wikipedia.org/wiki/Cayman_Islands_dollar',
		html: true
	},
	'enwiki-lithuanian-talonas': {
		citation: 'Wikipedia, “Lithuanian talonas” (Internet Archive copy, 2026-10-11)',
		url: 'https://en.wikipedia.org/wiki/Lithuanian_talonas',
		text: 'https://web.archive.org/web/20261011215649id_/https://en.wikipedia.org/wiki/Lithuanian_talonas',
		html: true
	},
	'enwiki-moroccan-dirham': {
		citation: 'Wikipedia, “Moroccan dirham” (Internet Archive copy, 2026-11-05)',
		url: 'https://en.wikipedia.org/wiki/Moroccan_dirham',
		text: 'https://web.archive.org/web/20261105130851id_/https://en.wikipedia.org/wiki/Moroccan_dirham',
		html: true
	},
	'enwiki-papua-new-guinean-kina': {
		citation: 'Wikipedia, “Papua New Guinean kina” (Internet Archive copy, 2026-12-09)',
		url: 'https://en.wikipedia.org/wiki/Papua_New_Guinean_kina',
		text: 'https://web.archive.org/web/20261209050719id_/https://en.wikipedia.org/wiki/Papua_New_Guinean_kina',
		html: true
	},
	'enwiki-rhodesian-dollar': {
		citation: 'Wikipedia, “Rhodesian dollar” (Internet Archive copy, 2026-12-12)',
		url: 'https://en.wikipedia.org/wiki/Rhodesian_dollar',
		text: 'https://web.archive.org/web/20261212215811id_/https://en.wikipedia.org/wiki/Rhodesian_dollar',
		html: true
	},
	'enwiki-rwandan-franc': {
		citation: 'Wikipedia, “Rwandan franc” (Internet Archive copy, 2026-11-17)',
		url: 'https://en.wikipedia.org/wiki/Rwandan_franc',
		text: 'https://web.archive.org/web/20261117031318id_/https://en.wikipedia.org/wiki/Rwandan_franc',
		html: true
	},
	'enwiki-solomon-islands-dollar': {
		citation: 'Wikipedia, “Solomon Islands dollar” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Solomon_Islands_dollar',
		text: 'https://web.archive.org/web/20261102160451id_/https://en.wikipedia.org/wiki/Solomon_Islands_dollar',
		html: true
	},
	'enwiki-sudanese-dinar': {
		citation: 'Wikipedia, “Sudanese dinar” (Internet Archive copy, 2026-11-21)',
		url: 'https://en.wikipedia.org/wiki/Sudanese_dinar',
		text: 'https://web.archive.org/web/20261121120023id_/https://en.wikipedia.org/wiki/Sudanese_dinar',
		html: true
	},
	'enwiki-swazi-lilangeni': {
		citation: 'Wikipedia, “Swazi lilangeni” (Internet Archive copy, 2026-11-17)',
		url: 'https://en.wikipedia.org/wiki/Swazi_lilangeni',
		text: 'https://web.archive.org/web/20261117031318id_/https://en.wikipedia.org/wiki/Swazi_lilangeni',
		html: true
	},
	'enwiki-tajikistani-ruble': {
		citation: 'Wikipedia, “Tajikistani ruble” (Internet Archive copy, 2026-11-21)',
		url: 'https://en.wikipedia.org/wiki/Tajikistani_ruble',
		text: 'https://web.archive.org/web/20261121024846id_/https://en.wikipedia.org/wiki/Tajikistani_ruble',
		html: true
	},
	'enwiki-tunisian-dinar': {
		citation: 'Wikipedia, “Tunisian dinar” (Internet Archive copy, 2026-11-03)',
		url: 'https://en.wikipedia.org/wiki/Tunisian_dinar',
		text: 'https://web.archive.org/web/20261103193904id_/https://en.wikipedia.org/wiki/Tunisian_dinar',
		html: true
	},
	'enwiki-united-states-dollar': {
		citation: 'Wikipedia, “United States dollar” (Internet Archive copy, 2026-12-13)',
		url: 'https://en.wikipedia.org/wiki/United_States_dollar',
		text: 'https://web.archive.org/web/20261213160642id_/https://en.wikipedia.org/wiki/United_States_dollar',
		html: true
	},
	'enwiki-samoan-tala': {
		citation: 'Wikipedia, “Samoan tālā” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Samoan_tālā',
		text: 'https://web.archive.org/web/20261102160453id_/https://en.wikipedia.org/wiki/Samoan_tālā',
		html: true
	},
	'enwiki-delaware-pound': {
		citation: 'Wikipedia, “Delaware pound” (Internet Archive copy, 2026-08-29)',
		url: 'https://en.wikipedia.org/wiki/Delaware_pound',
		text: 'https://web.archive.org/web/20260829183224id_/https://en.wikipedia.org/wiki/Delaware_pound',
		html: true
	},
	'enwiki-maryland-pound': {
		citation: 'Wikipedia, “Maryland pound” (Internet Archive copy, 2026-02-16)',
		url: 'https://en.wikipedia.org/wiki/Maryland_pound',
		text: 'https://web.archive.org/web/20260216110243id_/https://en.wikipedia.org/wiki/Maryland_pound',
		html: true
	},
	'enwiki-pennsylvania-pound': {
		citation: 'Wikipedia, “Pennsylvania pound” (Internet Archive copy, 2026-08-11)',
		url: 'https://en.wikipedia.org/wiki/Pennsylvania_pound',
		text: 'https://web.archive.org/web/20260811150952id_/https://en.wikipedia.org/wiki/Pennsylvania_pound',
		html: true
	},
	'enwiki-virginia-pound': {
		citation: 'Wikipedia, “Virginia pound” (Internet Archive copy, 2026-08-24)',
		url: 'https://en.wikipedia.org/wiki/Virginia_pound',
		text: 'https://web.archive.org/web/20260824173240id_/https://en.wikipedia.org/wiki/Virginia_pound',
		html: true
	},
	'enwiki-silver-as-an-investment': {
		citation: 'Wikipedia, “Silver as an investment” (Internet Archive copy, 2026-12-14)',
		url: 'https://en.wikipedia.org/wiki/Silver_as_an_investment',
		text: 'https://web.archive.org/web/20261214213346id_/https://en.wikipedia.org/wiki/Silver_as_an_investment',
		html: true
	},
	'enwiki-zimbabwe-gold': {
		citation: 'Wikipedia, “Zimbabwe Gold” (Internet Archive copy, 2026-11-06)',
		url: 'https://en.wikipedia.org/wiki/Zimbabwe_Gold',
		text: 'https://web.archive.org/web/20261106132600id_/https://en.wikipedia.org/wiki/Zimbabwe_Gold',
		html: true
	},
	'enwiki-moldovan-leu': {
		citation: 'Wikipedia, “Moldovan leu” (Internet Archive copy, 2026-11-17)',
		url: 'https://en.wikipedia.org/wiki/Moldovan_leu',
		text: 'https://web.archive.org/web/20261117031318id_/https://en.wikipedia.org/wiki/Moldovan_leu',
		html: true
	},
	'enwiki-tanzanian-shilling': {
		citation: 'Wikipedia, “Tanzanian shilling” (Internet Archive copy, 2026-12-08)',
		url: 'https://en.wikipedia.org/wiki/Tanzanian_shilling',
		text: 'https://web.archive.org/web/20261208225156id_/https://en.wikipedia.org/wiki/Tanzanian_shilling',
		html: true
	},
	'enwiki-georgia-pound': {
		citation: 'Wikipedia, “Georgia pound” (Internet Archive copy, 2025-12-11)',
		url: 'https://en.wikipedia.org/wiki/Georgia_pound',
		text: 'https://web.archive.org/web/20251211003123id_/https://en.wikipedia.org/wiki/Georgia_pound',
		html: true
	},
	'enwiki-chaulukya-dynasty': {
		citation: 'Wikipedia, “Chaulukya dynasty” (Internet Archive copy, 2026-11-02)',
		url: 'https://en.wikipedia.org/wiki/Chaulukya_dynasty',
		text: 'https://web.archive.org/web/20261102020454id_/https://en.wikipedia.org/wiki/Chaulukya_dynasty',
		html: true
	},
	'enwiki-chahamanas-of-shakambhari': {
		citation: 'Wikipedia, “Chahamanas of Shakambhari” (Internet Archive copy, 2026-11-01)',
		url: 'https://en.wikipedia.org/wiki/Chahamanas_of_Shakambhari',
		text: 'https://web.archive.org/web/20261101222256id_/https://en.wikipedia.org/wiki/Chahamanas_of_Shakambhari',
		html: true
	},
	'frwiki-assignat': {
		citation: 'Wikipedia (Français), « Assignat » (Internet Archive copy, 2026-09-30)',
		url: 'https://fr.wikipedia.org/wiki/Assignat',
		text: 'https://web.archive.org/web/20260930052630id_/https://fr.wikipedia.org/wiki/Assignat',
		html: true
	},
	'cswiki-vlajka-protektoratu': {
		citation:
			'Wikipedia (Čeština), „Vlajka Protektorátu Čechy a Morava“ (Internet Archive copy, 2026-02-13)',
		url: 'https://cs.wikipedia.org/wiki/Vlajka_Protektor%C3%A1tu_%C4%8Cechy_a_Morava',
		text: 'https://web.archive.org/web/20260213011021id_/https://cs.wikipedia.org/wiki/Vlajka_Protektor%C3%A1tu_%C4%8Cechy_a_Morava',
		html: true
	},
	// R-079: the first years of modern currencies, from their issuers (2026-12-16).
	'bkam-dates': {
		citation: 'Bank Al-Maghrib, “The Bank in a few dates”',
		url: 'https://www.bkam.ma/en/About-us/History/The-bank-in-a-few-dates',
		text: 'https://www.bkam.ma/en/About-us/History/The-bank-in-a-few-dates',
		html: true
	},
	'cima-currency': {
		citation: 'Cayman Islands Monetary Authority, “The Currency of the Cayman Islands”',
		url: 'https://www.cima.ky/currency',
		text: 'https://www.cima.ky/currency',
		html: true
	},
	'sama-history': {
		citation: 'Saudi Central Bank, “Our History”',
		url: 'https://www.sama.gov.sa/en-US/About/Pages/SAMAHistory.aspx',
		text: 'https://www.sama.gov.sa/en-US/About/Pages/SAMAHistory.aspx',
		html: true
	},
	'monetaryframeworks-maldives': {
		citation: 'Cobham, D., Monetary Policy Frameworks database, “Maldives”',
		url: 'https://monetaryframeworks.org/countries/maldives',
		text: 'https://monetaryframeworks.org/countries/maldives',
		html: true
	},
	'tunota-lempira-2026': {
		citation:
			'TuNota (2026-04-10), “Cien años del lempira: la moneda que contó la historia de Honduras”',
		url: 'https://www.tunota.com/economia/cien-anos-del-lempira-la-moneda-que-conto-la-historia-de-honduras-2026-04-10',
		text: 'https://www.tunota.com/economia/cien-anos-del-lempira-la-moneda-que-conto-la-historia-de-honduras-2026-04-10',
		html: true
	},
	'liberia-barclay': {
		citation: 'Liberia Past and Present, “President Edwin Barclay and the Open Door Policy”',
		url: 'https://archives.liberiapastandpresent.org/BarclayEdwin.htm',
		text: 'https://archives.liberiapastandpresent.org/BarclayEdwin.htm',
		html: true
	},
	// R-079: the Wappenmünzen didrachms' weight and standard, from the SILVER die-study database.
	'silver-kbr-wappenmunzen': {
		citation:
			'SILVER (KBR, Brussels), “Athens, silver, didrachms (Wappenmünzen) (545–515 BCE)” (CC BY 4.0)',
		url: 'https://silver.kbr.be/Athens,_silver,_didrachms_(Wappenm%C3%BCnzen)_(545-515_BCE)',
		text: 'https://silver.kbr.be/Athens,_silver,_didrachms_(Wappenm%C3%BCnzen)_(545-515_BCE)',
		html: true
	},
	// R-079: the publisher's notice of Garcia's book on Gibraltar's money from 1898.
	'banknotenews-garcia-2012': {
		citation:
			'BanknoteNews (2012-04-19), “Press release: Gibraltar’s Currency & Banknotes 1898–2011”',
		url: 'https://banknotenews.com/?p=12020',
		text: 'https://banknotenews.com/?p=12020',
		html: true
	},
	// R-079: the Fourteenth Amendment's §4, why the Confederate dollar was never redeemed.
	'nara-amendments-11-27': {
		citation: 'U.S. National Archives, “The Constitution: Amendments 11–27”',
		url: 'https://www.archives.gov/founding-docs/amendments-11-27',
		text: 'https://www.archives.gov/founding-docs/amendments-11-27',
		html: true
	},
	// R-079: when the Valencian real (1247) and the Majorcan system (1300) were created.
	'cawiki-sistema-monetari-mallorqui': {
		citation:
			'Viquipèdia (Català), “Sistema monetari mallorquí” (Internet Archive copy, 2026-03-26)',
		url: 'https://ca.wikipedia.org/wiki/Sistema_monetari_mallorqu%C3%AD',
		text: 'https://web.archive.org/web/20260326191554id_/https://ca.wikipedia.org/wiki/Sistema_monetari_mallorqu%C3%AD',
		html: true
	},
	'cawiki-seca-de-mallorca': {
		citation: 'Viquipèdia (Català), “Seca de Mallorca” (Internet Archive copy, 2025-06-22)',
		url: 'https://ca.wikipedia.org/wiki/Seca_de_Mallorca',
		text: 'https://web.archive.org/web/20250622131813id_/https://ca.wikipedia.org/wiki/Seca_de_Mallorca',
		html: true
	},
	// R-079: the Catalan lliura's years: Barcelona's Carolingian diners, the city's fall in 801 and
	// Catalonia's own money until 1850.
	'cawiki-diner': {
		citation: 'Viquipèdia (Català), “Diner (moneda)” (Internet Archive copy, 2026-01-24)',
		url: 'https://ca.wikipedia.org/wiki/Diner_(moneda)',
		text: 'https://web.archive.org/web/20260124181339id_/https://ca.wikipedia.org/wiki/Diner_(moneda)',
		html: true
	},
	'enwiki-county-of-barcelona': {
		citation: 'Wikipedia, “County of Barcelona” (Internet Archive copy, 2026-12-05)',
		url: 'https://en.wikipedia.org/wiki/County_of_Barcelona',
		text: 'https://web.archive.org/web/20261205104618id_/https://en.wikipedia.org/wiki/County_of_Barcelona',
		html: true
	},
	'enwiki-catalan-peseta': {
		citation: 'Wikipedia, “Catalan peseta” (Internet Archive copy, 2026-09-13)',
		url: 'https://en.wikipedia.org/wiki/Catalan_peseta',
		text: 'https://web.archive.org/web/20260913200044id_/https://en.wikipedia.org/wiki/Catalan_peseta',
		html: true
	},
	// Milan's coin decrees, in summary and extract. Public domain (1893–1895).
	'itwikisource-motta-1893': {
		citation:
			'Motta, E. (1893). Documenti visconteo-sforzeschi per la storia della zecca di Milano, part 1 (Wikisource), nos. 61, 135, 226 and 229',
		url: 'https://it.wikisource.org/wiki/Documenti_visconteo-sforzeschi_per_la_storia_di_Milano',
		text: 'https://it.wikisource.org/wiki/Documenti_visconteo-sforzeschi_per_la_storia_di_Milano',
		html: true
	},
	'itwikisource-motta-1894': {
		citation:
			'Motta, E. Documenti visconteo-sforzeschi per la storia della zecca di Milano, part 2 (Wikisource), nos. 237 and 271',
		url: 'https://it.wikisource.org/wiki/Documenti_visconteo-sforzeschi_per_la_storia_di_Milano_II',
		text: 'https://it.wikisource.org/wiki/Documenti_visconteo-sforzeschi_per_la_storia_di_Milano_II',
		html: true
	},
	'itwikisource-mulazzani-dizionario': {
		citation: 'Mulazzani, G. (1888). Dizionario delle monete milanesi (Wikisource), “Dodesino”',
		url: 'https://it.wikisource.org/wiki/Dizionario_delle_monete_milanesi',
		text: 'https://it.wikisource.org/wiki/Dizionario_delle_monete_milanesi',
		html: true
	},
	'vestnesis-44852': {
		citation:
			'Latvijas Vēstnesis (the official gazette), “Sava Latvijas nauda savā Latvijas bankā”',
		url: 'https://www.vestnesis.lv/ta/id/44852',
		text: 'https://www.vestnesis.lv/ta/id/44852',
		html: true
	},
	// R-079: when the lira came to Milan. Public domain (1888).
	'itwikisource-mulazzani-1888': {
		citation:
			'Mulazzani, G. (1888). Studii economici sulle monete di Milano (Wikisource, Internet Archive copy, 2026-07-22), p. 56',
		url: 'https://it.wikisource.org/wiki/Studii_economici_sulle_monete_di_Milano',
		text: 'https://web.archive.org/web/20260722084022id_/https://it.wikisource.org/wiki/Studii_economici_sulle_monete_di_Milano',
		html: true
	},
	// R-079: first uses of silver, gold, wheat, barley and wages, for the pages without years.
	'enwiki-barley': {
		citation: 'Wikipedia, “Barley” (Internet Archive copy, 2026-12-06)',
		url: 'https://en.wikipedia.org/wiki/Barley',
		text: 'https://web.archive.org/web/20261206224820id_/https://en.wikipedia.org/wiki/Barley',
		html: true
	},
	'enwiki-wage': {
		citation: 'Wikipedia, “Wage” (Internet Archive copy, 2026-12-16)',
		url: 'https://en.wikipedia.org/wiki/Wage',
		text: 'https://web.archive.org/web/20261216084108id_/https://en.wikipedia.org/wiki/Wage',
		html: true
	},
	'enwiki-silver': {
		citation: 'Wikipedia, “Silver” (Internet Archive copy, 2026-12-12)',
		url: 'https://en.wikipedia.org/wiki/Silver',
		text: 'https://web.archive.org/web/20261212092001id_/https://en.wikipedia.org/wiki/Silver',
		html: true
	},
	'enwiki-gold': {
		citation: 'Wikipedia, “Gold” (Internet Archive copy, 2026-12-14)',
		url: 'https://en.wikipedia.org/wiki/Gold',
		text: 'https://web.archive.org/web/20261214210710id_/https://en.wikipedia.org/wiki/Gold',
		html: true
	},
	'enwiki-croeseid': {
		citation: 'Wikipedia, “Croeseid” (Internet Archive copy, 2026-12-06)',
		url: 'https://en.wikipedia.org/wiki/Croeseid',
		text: 'https://web.archive.org/web/20261206120346id_/https://en.wikipedia.org/wiki/Croeseid',
		html: true
	},
	'enwiki-tomara-dynasty': {
		citation: 'Wikipedia, “Tomara dynasty” (Internet Archive copy, 2026-12-02)',
		url: 'https://en.wikipedia.org/wiki/Tomara_dynasty',
		text: 'https://web.archive.org/web/20261202165255id_/https://en.wikipedia.org/wiki/Tomara_dynasty',
		html: true
	},
	'dewiki-gulden': {
		citation: 'Wikipedia (Deutsch), „Österreichischer Gulden“ (Internet Archive copy, 2025-11-13)',
		url: 'https://de.wikipedia.org/wiki/%C3%96sterreichischer_Gulden',
		text: 'https://web.archive.org/web/20251113021133id_/https://de.wikipedia.org/wiki/%C3%96sterreichischer_Gulden',
		html: true
	},
	'frwiki-ecu': {
		citation: 'Wikipedia (Français), « Écu (monnaie) »',
		url: 'https://fr.wikipedia.org/wiki/%C3%89cu_(monnaie)',
		text: 'https://fr.wikipedia.org/w/index.php?title=%C3%89cu_(monnaie)&action=render',
		html: true
	},
	// The louis d'or's legal values after Antonetti (2001), its weight and fineness (R-073).
	'frwiki-louis': {
		citation: 'Wikipedia (Français), « Louis (monnaie) »',
		url: 'https://fr.wikipedia.org/wiki/Louis_(monnaie)',
		text: 'https://fr.wikipedia.org/w/index.php?title=Louis_(monnaie)&action=render',
		html: true
	},
	// The livre tournois's gold content, period by period (R-073).
	'frwiki-livre': {
		citation: 'Wikipedia (Français), « Livre tournois »',
		url: 'https://fr.wikipedia.org/wiki/Livre_tournois',
		text: 'https://fr.wikipedia.org/w/index.php?title=Livre_tournois&action=render',
		html: true
	},
	// Currency units, laws and rates by country, compiled by one author from laws and central banks (R-126).
	'liganda-portuguese-india': {
		citation: 'Liganda, Monetary History: Portuguese India, currency units (liganda.ch)',
		url: 'https://liganda.ch/ligmohi/INPT_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/INPT_ccyunit.html',
		html: true
	},
	'liganda-mozambique': {
		citation: 'Liganda, Monetary History: Mozambique, currency units (liganda.ch)',
		url: 'https://liganda.ch/ligmohi/MZ_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/MZ_ccyunit.html',
		html: true
	},
	'liganda-south-vietnam': {
		citation: 'Liganda, Monetary History: South Vietnam, currency units (liganda.ch)',
		url: 'https://liganda.ch/ligmohi/VNVS_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/VNVS_ccyunit.html',
		html: true
	},
	'ba-ap-991-14': {
		citation:
			'Constitutional Court of Bosnia and Herzegovina, decision AP 991/14, Službeni glasnik BiH 20/17, quoting the decree on the dinar’s new value, Službeni list RBiH 16/94',
		url: 'https://sluzbenilist.ba/page/akt/xxyEtyj7D2g=',
		text: 'https://sluzbenilist.ba/page/akt/xxyEtyj7D2g=',
		html: true
	},
	// The bank's rate for the US dollar on each day; the dates it lists start in March 1995.
	'nbrb-usd-1995': {
		citation: 'National Bank of the Republic of Belarus, official rates of the US dollar, 1995',
		url: 'https://api.nbrb.by/exrates/rates/dynamics/145?startdate=1995-01-01&enddate=1995-12-31',
		text: 'https://api.nbrb.by/exrates/rates/dynamics/145?startdate=1995-01-01&enddate=1995-12-31'
	},
	'kommersant-1996-01-18': {
		citation: 'Коммерсантъ, “В Белоруссии введен валютный коридор”, 18 January 1996',
		url: 'https://www.kommersant.ru/doc/124816',
		text: 'https://www.kommersant.ru/doc/124816',
		html: true
	},
	// The wartime press in Mediacentar Sarajevo's archive. A script builds its pages, so `fetch` gets no
	// text: save the article's own text from a browser as .cache/sources/texts/<id>.txt. Quoted only.
	'infobiro-male-ratne-novine-1992': {
		citation:
			'“Kreće BH dinar”, Male ratne novine, 17 August 1992 (Infobiro, Mediacentar Sarajevo)',
		url: 'https://www.infobiro.ba/article/1151837/krece-bh-dinar-autor-nije-naveden',
		text: 'https://www.infobiro.ba/article/1151837/krece-bh-dinar-autor-nije-naveden',
		html: true
	},
	'infobiro-front-slobode-1992': {
		citation:
			'Šljivić, F., “Zaštita bosanskog dinara”, Front slobode (Tuzla), 4 September 1992 (Infobiro, Mediacentar Sarajevo)',
		url: 'https://www.infobiro.ba/article/1163994/zastita-bosanskog-dinara-f-sljivic',
		text: 'https://www.infobiro.ba/article/1163994/zastita-bosanskog-dinara-f-sljivic',
		html: true
	},
	'infobiro-front-slobode-1993': {
		citation:
			'“Poruka čitaocima”, Front slobode (Tuzla), 7 May 1993 (Infobiro, Mediacentar Sarajevo)',
		url: 'https://www.infobiro.ba/article/1162975/poruka-citaocima-front-slobode',
		text: 'https://www.infobiro.ba/article/1162975/poruka-citaocima-front-slobode',
		html: true
	},
	'infobiro-oslobodjenje-1993': {
		citation:
			'“Nije čudo u Milanu”, Oslobođenje, 29 November 1993 (Infobiro, Mediacentar Sarajevo)',
		url: 'https://www.infobiro.ba/article/1157365/nije-cudo-u-milanu-autor-nije-naveden',
		text: 'https://www.infobiro.ba/article/1157365/nije-cudo-u-milanu-autor-nije-naveden',
		html: true
	},
	// R-125: the US government's translations of the foreign press. The articles are their papers' copyright.
	'icty-prlic-2008-06-26': {
		citation:
			'International Criminal Tribunal for the former Yugoslavia, Prosecutor v. Prlić et al. (IT-04-74-T), transcript of 26 June 2008, p. 30026, quoting a Bosnian army report of 4 September 1992',
		url: 'https://www.icty.org/x/cases/prlic/trans/en/080626IT.htm',
		text: 'https://www.icty.org/x/cases/prlic/trans/en/080626IT.htm',
		html: true
	},
	'symes-guinea-bissau': {
		citation: 'Symes, P., “The banknotes of Guinea-Bissau”',
		url: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/guinea-bissau.htm',
		text: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/guinea-bissau.htm',
		html: true
	},
	'fbis-vjesnik-1994': {
		citation:
			'Vjesnik (Zagreb), 19 March 1994, p. 14, translated in FBIS Daily Report: East Europe, FBIS-EEU-94-076, 20 April 1994, pp. 37–38',
		url: 'https://archive.org/details/micro_IA1176904_1015',
		text: 'https://archive.org/download/micro_IA1176904_1015/micro_IA1176904_1015_djvu.txt'
	},
	'goodhart-1995': {
		citation:
			'Goodhart, C. A. E. (1995). The Political Economy of Monetary Union, in The Central Bank and the Financial System. Palgrave Macmillan, ch. 8 (abstract at IDEAS/RePEc)',
		url: 'https://ideas.repec.org/h/pal/palchp/978-0-230-37915-2_8.html',
		text: 'https://ideas.repec.org/h/pal/palchp/978-0-230-37915-2_8.html',
		html: true
	},
	'liganda-ba': {
		citation: 'Liganda, “Monetary History: Bosnia-Herzegovina”',
		url: 'https://liganda.ch/ligmohi/BA_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/BA_ccyunit.html',
		html: true
	},
	'liganda-north-korea': {
		citation: 'Liganda, Monetary History: North Korea, currency units (liganda.ch)',
		url: 'https://liganda.ch/ligmohi/KP_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/KP_ccyunit.html',
		html: true
	},
	'modern-hyderabad-1914': {
		citation: 'Law, J. (1914). Modern Hyderabad (Deccan), p. 142, in Wikisource',
		url: 'https://en.wikisource.org/wiki/Page:Modern_Hyderabad_(Deccan).djvu/154',
		text: 'https://en.wikisource.org/wiki/Page:Modern_Hyderabad_(Deccan).djvu/154',
		html: true
	},
	// Kurt Schuler's tables of exchange-rate arrangements, country by country, with their laws (R-126).
	// Both pages call themselves works in progress, and have left the web: read in the Wayback Machine.
	'schuler-africa-2005': {
		citation:
			'Schuler, K. (2005). Tables of modern monetary history: Africa (3rd version, work in progress). Currency boards and dollarization',
		url: 'https://web.archive.org/web/20060113084951/http://users.erols.com/kurrency/africa.htm',
		text: 'https://web.archive.org/web/20060113084951id_/http://users.erols.com/kurrency/africa.htm',
		html: true
	},
	'schuler-asia-2005': {
		citation:
			'Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization',
		url: 'https://web.archive.org/web/20060113080122/http://users.erols.com/kurrency/asia.htm',
		text: 'https://web.archive.org/web/20060113080122id_/http://users.erols.com/kurrency/asia.htm',
		html: true
	},
	// R-128: better sources for the currencies whose histories rested on Wikipedia alone.
	'schuler-australia-2005': {
		citation:
			'Schuler, K. (2005). Tables of modern monetary history: Australia (3rd version, work in progress). Currency boards and dollarization',
		url: 'https://web.archive.org/web/20060113080122/http://users.erols.com/kurrency/australia.htm',
		text: 'https://web.archive.org/web/20060113080122id_/http://users.erols.com/kurrency/australia.htm',
		html: true
	},
	'frus-1873-205': {
		citation:
			'Bassett to Fish, No. 160, Port-au-Prince, 6 November 1872. Papers Relating to the Foreign Relations of the United States, 1873, Part I, vol. I, document 205',
		url: 'https://history.state.gov/historicaldocuments/frus1873p1v1/d205',
		text: 'https://history.state.gov/historicaldocuments/frus1873p1v1/d205',
		html: true
	},
	'frus-1873-208': {
		citation:
			'Bassett to Fish, No. 166, Port-au-Prince, 12 December 1872. Papers Relating to the Foreign Relations of the United States, 1873, Part I, vol. I, document 208',
		url: 'https://history.state.gov/historicaldocuments/frus1873p1v1/d208',
		text: 'https://history.state.gov/historicaldocuments/frus1873p1v1/d208',
		html: true
	},
	// The debased coins of the Seven Years' War, and Prussian courant as their measure to 1820.
	'dewiki-ephraimiten': {
		citation: 'Wikipedia (Deutsch), „Ephraimiten“',
		url: 'https://de.wikipedia.org/wiki/Ephraimiten',
		text: 'https://de.wikipedia.org/w/index.php?title=Ephraimiten&action=render',
		html: true
	},
	// R-137: older currencies that lacked a fineness.
	'head-1911-aegina': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 394–398',
		url: 'https://snible.org/coins/hn/aegina.html',
		text: 'https://snible.org/coins/hn/aegina.html',
		html: true
	},
	'head-1911-corinth': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 398–405',
		url: 'https://snible.org/coins/hn/corinthia.html',
		text: 'https://snible.org/coins/hn/corinthia.html',
		html: true
	},
	'head-1911-phoenicia': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 773 and 788–791',
		url: 'https://snible.org/coins/hn/syria.html',
		text: 'https://snible.org/coins/hn/syria.html',
		html: true
	},
	'head-1911-caria': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 617 and 628–630',
		url: 'https://snible.org/coins/hn/caria.html',
		text: 'https://snible.org/coins/hn/caria.html',
		html: true
	},
	'head-1911-lycia': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 688–693',
		url: 'https://snible.org/coins/hn/lycia.html',
		text: 'https://snible.org/coins/hn/lycia.html',
		html: true
	},
	'arrian-chinnock': {
		citation: 'Arrian, The Anabasis of Alexander, book 2, chapter 20 (trans. E. J. Chinnock, 1884)',
		url: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_II/Chapter_XX',
		text: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_II/Chapter_XX',
		html: true
	},
	'arrian-chinnock-13': {
		citation: 'Arrian, The Anabasis of Alexander, book 2, chapter 13 (trans. E. J. Chinnock, 1884)',
		url: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_II/Chapter_XIII',
		text: 'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_II/Chapter_XIII',
		html: true
	},
	'caley-1955': {
		citation:
			'Caley, E. R. (1955). Chemical Composition of Parthian Coins. Numismatic Notes and Monographs, 129. New York: American Numismatic Society',
		url: 'https://numismatics.org/digitallibrary/ark:/53695/nnan27892',
		text: 'https://numismatics.org/digitallibrary/ark:/53695/nnan27892',
		html: true
	},
	'rogers-1927': {
		citation:
			'Rogers, E. (1927). The Second and Third Seleucid Coinage of Tyre. Numismatic Notes and Monographs, 34. New York: American Numismatic Society',
		url: 'https://numismatics.org/digitallibrary/ark:/53695/nnan66206',
		text: 'https://numismatics.org/digitallibrary/ark:/53695/nnan66206',
		html: true
	},
	'head-1911-parthia': {
		citation:
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, pp. 817–818',
		url: 'https://snible.org/coins/hn/parthia.html',
		text: 'https://snible.org/coins/hn/parthia.html',
		html: true
	},
	'bkam-gold-empires': {
		citation: 'Bank Al-Maghrib Museum, “The great gold empires”',
		url: 'https://www.bkam.ma/museum/content/view/full/299899',
		text: 'https://www.bkam.ma/museum/content/view/full/299899',
		html: true
	},
	'tomasini-1964': {
		citation:
			'Tomasini, W. J. (1964). The Barbaric Tremissis in Spain and Southern France: Anastasius to Leovigild. New York: American Numismatic Society',
		url: 'https://numismatics.org/digitallibrary/ark:/53695/nnan67399',
		text: 'https://numismatics.org/digitallibrary/ark:/53695/nnan67399',
		html: true
	},
	// R-130: currencies from before 1800.
	'scirep-almoravid-2024': {
		citation:
			'“Unveiling origins, composition, and appearance of ancient Islamic gold coins through elemental and smartphone-based colorimetric studies”, Scientific Reports, 14 (2024)',
		url: 'https://doi.org/10.1038/s41598-024-53981-6',
		text: 'https://www.nature.com/articles/s41598-024-53981-6',
		html: true
	},
	'foltz-1912': {
		citation: 'Foltz, M. (1912). Geschichte des Danziger Stadthaushalts. Danzig: A. W. Kafemann',
		url: 'https://archive.org/details/geschichtedesdan00foltuoft',
		text: 'https://archive.org/download/geschichtedesdan00foltuoft/geschichtedesdan00foltuoft_djvu.txt'
	},
	'dewiki-luebische-mark': {
		citation: 'Wikipedia (Deutsch), „Lübische Mark“',
		url: 'https://de.wikipedia.org/wiki/L%C3%BCbische_Mark',
		text: 'https://de.wikipedia.org/w/index.php?title=L%C3%BCbische_Mark&action=render',
		html: true
	},
	'dewiki-reichstaler': {
		citation: 'Wikipedia (Deutsch), „Reichstaler“',
		url: 'https://de.wikipedia.org/wiki/Reichstaler',
		text: 'https://de.wikipedia.org/w/index.php?title=Reichstaler&action=render',
		html: true
	},
	'nlwiki-leeuwendaalder': {
		citation: 'Wikipedia (Nederlands), “Leeuwendaalder”',
		url: 'https://nl.wikipedia.org/wiki/Leeuwendaalder',
		text: 'https://nl.wikipedia.org/w/index.php?title=Leeuwendaalder&action=render',
		html: true
	},
	'dewiki-rheinischer-gulden': {
		citation: 'Wikipedia (Deutsch), „Rheinischer Gulden“',
		url: 'https://de.wikipedia.org/wiki/Rheinischer_Gulden',
		text: 'https://de.wikipedia.org/w/index.php?title=Rheinischer_Gulden&action=render',
		html: true
	},
	// R-139: the Coinage Act of 1871, § 8, rates the old currencies in gold marks.
	'de-reichsgoldmuenzen-1871': {
		citation:
			'German Empire, Gesetz, betreffend die Ausprägung von Reichsgoldmünzen (4 December 1871), Reichs-Gesetzblatt 1871, pp. 404–406, as transcribed by Wikisource',
		url: 'https://de.wikisource.org/wiki/Gesetz,_betreffend_die_Ausprägung_von_Reichsgoldmünzen',
		text: 'https://de.wikisource.org/wiki/Gesetz,_betreffend_die_Ausprägung_von_Reichsgoldmünzen',
		html: true
	},
	'dewiki-taler-gold': {
		citation: 'Wikipedia (Deutsch), „Taler Gold“',
		url: 'https://de.wikipedia.org/wiki/Taler_Gold',
		text: 'https://de.wikipedia.org/w/index.php?title=Taler_Gold&action=render',
		html: true
	},
	// R-139: Geneva's florin and franc.
	'liganda-chge': {
		citation: 'Liganda, “Monetary History: Swiss Cantons (Geneva)”, currency units',
		url: 'https://liganda.ch/ligmohi/CHGE_ccyunit.html',
		text: 'https://liganda.ch/ligmohi/CHGE_ccyunit.html',
		html: true
	},
	'liganda-chge-history': {
		citation: 'Liganda, “Monetary History: Geneva (Switzerland)”, overview',
		url: 'https://liganda.ch/ligmohi/CHGE_monhist.html',
		text: 'https://liganda.ch/ligmohi/CHGE_monhist.html',
		html: true
	},
	// R-139: the Burmese kyat. Archive.org OCR texts; the quotes are from clean lines.
	'yule-ava-1858': {
		citation:
			'Yule, H. (1858). A Narrative of the Mission sent by the Governor-General of India to the Court of Ava in 1855. London (public domain), archive.org text',
		url: 'https://archive.org/details/narrativeofmissi00yulerich',
		text: 'https://archive.org/download/narrativeofmissi00yulerich/narrativeofmissi00yulerich_djvu.txt'
	},
	'crawfurd-ava-1829': {
		citation:
			'Crawfurd, J. (1829). Journal of an Embassy from the Governor-General of India to the Court of Ava in the Year 1827. London: Henry Colburn (public domain), archive.org text',
		url: 'https://archive.org/details/india.history.resource.35506',
		text: 'https://archive.org/download/india.history.resource.35506/35506_djvu.txt'
	},
	// R-139: Cilician Armenia's tram. The Internet Archive's text layer; the quotes keep its words.
	'anj-1978': {
		citation:
			'Metcalf, D. M. (1978). The Alloy of the Thirteenth-Century Silver Coinage of Cilician Armenia. Armenian Numismatic Journal, Series I, 4, 57–66',
		url: 'https://archive.org/details/1978armeniannumismatic',
		text: 'https://archive.org/download/1978armeniannumismatic/1978armeniannumismatic-ACCESS_djvu.txt'
	},
	'anj-1994': {
		citation:
			'Armenian Numismatic Journal, 20 (1994): Saryan, A Silver Coin Hoard of Levon III and Oshin (p. 31); Saryan and Dragen, A Microchemical Investigation of Suspected Plating on Thirteenth-Century Armenian Silver Trams (p. 46); Nercessian, Copper-Surfaced Armenian Coins (p. 60)',
		url: 'https://archive.org/details/ANJ1994v20',
		text: 'https://archive.org/download/ANJ1994v20/ANJ1994v20_djvu.txt'
	},
	// R-139: Pegolotti's handbook (about 1340), in Evans's edition; the Medieval Academy's page. Quotes avoid
	// the footnote numbers, which the page's text runs into the words.
	'pegolotti-evans-1936': {
		citation:
			'Pegolotti, F. B. (about 1340). La pratica della mercatura, ed. A. Evans. Cambridge, Mass.: Mediaeval Academy of America, 1936',
		url: 'https://cdn.ymaws.com/www.medievalacademy.org/resource/resmgr/maa_books_online/evans_0024.htm',
		text: 'https://cdn.ymaws.com/www.medievalacademy.org/resource/resmgr/maa_books_online/evans_0024.htm',
		html: true
	},
	// R-139: the asper of Trebizond. Public domain (1911); the Internet Archive's text layer prints decimal points as hyphens.
	'wroth-1911': {
		citation:
			'Wroth, W. (1911). Catalogue of the Coins of the Vandals, Ostrogoths and Lombards, and of the Empires of Thessalonica, Nicaea and Trebizond in the British Museum. London: British Museum',
		url: 'https://archive.org/details/cu31924029792722',
		text: 'https://archive.org/download/cu31924029792722/cu31924029792722_djvu.txt'
	},
	// R-139: the Bengal tanka. Public domain; the Internet Archive's text layer, whose OCR slips the quotes keep.
	'thomas-1866': {
		citation:
			'Thomas, E. (1866). The Initial Coinage of Bengal. Journal of the Asiatic Society of Bengal (offprint)',
		url: 'https://archive.org/details/initialcoinageb00thomgoog',
		text: 'https://archive.org/download/initialcoinageb00thomgoog/initialcoinageb00thomgoog_djvu.txt'
	},
	'wright-1907': {
		citation:
			'Wright, H. N. (1907). Catalogue of the Coins in the Indian Museum, Calcutta, vol. 2: The Sultáns of Dehli and their contemporaries in Bengal, … Oxford: Clarendon Press',
		url: 'https://archive.org/details/india.history.resource.84733',
		text: 'https://archive.org/download/india.history.resource.84733/84733_djvu.txt'
	},
	'rockhill-1915': {
		citation:
			'Rockhill, W. W. (1915). Notes on the Relations and Trade of China with the Eastern Archipelago and the Coast of the Indian Ocean during the Fourteenth Century, part II, IV. T’oung Pao, 16, 435–437',
		url: 'https://archive.org/details/part-ii-iv-notes-on-the-relations-and-trade-of-china',
		text: 'https://archive.org/download/part-ii-iv-notes-on-the-relations-and-trade-of-china/%28part%20II%29%20IV%20Notes%20on%20the%20relations%20and%20trade%20of%20China%20with%20the%20eastern%20archipelago%20and%20the%20coast%20of%20the%20Indian%20Ocean%20during%20the%20fourteenth%20century_djvu.txt'
	},
	// R-142: tobacco debts payable in money.
	'va-act-1758': {
		citation:
			'Virginia, An Act to enable the inhabitants of this colony to discharge their … tobacco debts in money, for the ensuing year (1758), in Hening, Statutes at Large, vol. 7, 240–241; Encyclopedia Virginia',
		url: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-public-dues-officers-fees-and-other-tobacco-debts-in-money-for-the-ensuing-year-1758/',
		text: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-public-dues-officers-fees-and-other-tobacco-debts-in-money-for-the-ensuing-year-1758/',
		html: true
	},
	'ev-two-penny-acts': {
		citation: 'Encyclopedia Virginia, “Two Penny Acts (1755, 1758)”',
		url: 'https://encyclopediavirginia.org/entries/two-penny-acts-1755-1758/',
		text: 'https://encyclopediavirginia.org/entries/two-penny-acts-1755-1758/',
		html: true
	},
	// R-146: salt bars bought with thalers.
	'harris-1844-1': {
		citation:
			'Harris, W. C. (1844). The Highlands of Æthiopia, vol. 1. London: Longman (Project Gutenberg ebook 35369)',
		url: 'https://www.gutenberg.org/ebooks/35369',
		text: 'https://www.gutenberg.org/cache/epub/35369/pg35369.txt'
	},
	'olsen-1910': {
		citation:
			'Ólsen, B. M. (1910). Um silfurverð og vaðmálsverð, sérstaklega á landnámsöld Íslands. Skírnir 84, pp. 1–18',
		url: 'https://archive.org/details/skrnirnt84islauoft',
		text: 'https://archive.org/download/skrnirnt84islauoft/skrnirnt84islauoft_djvu.txt'
	},
	'icelandic-charters-2': {
		citation:
			'Diplomatarium Islandicum (Íslenzkt fornbréfasafn), vol. II, no. 77 (the price list in Jónsbók), p. 168',
		url: 'https://archive.org/details/Islenzktfornbref000197700v2JonReyk',
		text: 'https://archive.org/download/Islenzktfornbref000197700v2JonReyk/Islenzktfornbref000197700v2JonReyk_orig_djvu.txt'
	},
	'icelandic-charters-5': {
		citation:
			'Diplomatarium Islandicum (Íslenzkt fornbréfasafn), vol. V, no. 671 (3 July 1474), p. 758',
		url: 'https://archive.org/details/Islenzktfornbref000197700v5JonReyk',
		text: 'https://archive.org/download/Islenzktfornbref000197700v5JonReyk/Islenzktfornbref000197700v5JonReyk_orig_djvu.txt'
	},
	'icelandic-charters-6': {
		citation:
			'Diplomatarium Islandicum (Íslenzkt fornbréfasafn), vol. VI, the judgment of 1480 on a killing, p. 272',
		url: 'https://archive.org/details/Islenzktfornbref000197700v6JonReyk',
		text: 'https://archive.org/download/Islenzktfornbref000197700v6JonReyk/Islenzktfornbref000197700v6JonReyk_orig_djvu.txt'
	},
	'icelandic-charters-8': {
		citation:
			'Diplomatarium Islandicum (Íslenzkt fornbréfasafn), vol. VIII, the sale of Brimilsvellir, July 1480, p. 68',
		url: 'https://archive.org/details/Islenzktfornbref000197700v8JonReyk',
		text: 'https://archive.org/download/Islenzktfornbref000197700v8JonReyk/Islenzktfornbref000197700v8JonReyk_orig_djvu.txt'
	},
	'ballantyne-1848': {
		citation:
			'Ballantyne, R. M. (1848). Hudson’s Bay; or, Every-Day Life in the Wilds of North America. Edinburgh: Blackwood, ch. 2',
		url: 'https://archive.org/details/P000241',
		text: 'https://archive.org/download/P000241/P000241_djvu.txt'
	},
	'ross-fur-hunters': {
		citation:
			'Ross, A. (1855). The Fur Hunters of the Far West (ed. M. M. Quaife, Chicago: Lakeside Press, 1924)',
		url: 'https://archive.org/details/furhuntersofthef001819mbp',
		text: 'https://archive.org/download/furhuntersofthef001819mbp/furhuntersofthef001819mbp_djvu.txt'
	},
	'hbc-select-committee-1857': {
		citation:
			'House of Commons (1857). Report from the Select Committee on the Hudson’s Bay Company, minutes of evidence',
		url: 'https://archive.org/details/P000347',
		text: 'https://archive.org/download/P000347/P000347_djvu.txt'
	},
	'davidson-1918': {
		citation:
			'Davidson, G. C. (1918). The North West Company. Berkeley: University of California Press, appendices C, D and J, pp. 269–270, 283',
		url: 'https://archive.org/details/northwestcompan00davigoog',
		text: 'https://archive.org/download/northwestcompan00davigoog/northwestcompan00davigoog_djvu.txt'
	},
	'gray-1809': {
		citation:
			'Gray, H. (1809). Letters from Canada, Written during a Residence There in the Years 1806, 1807, and 1808. London: Longman, p. 173',
		url: 'https://archive.org/details/lettersfromcanad00gray_0',
		text: 'https://archive.org/download/lettersfromcanad00gray_0/lettersfromcanad00gray_0_djvu.txt'
	},
	'mcloughlin-1941': {
		citation:
			'Rich, E. E. (ed.) (1941). The Letters of John McLoughlin from Fort Vancouver to the Governor and Committee, First Series, 1825–38. London: Hudson’s Bay Record Society, introduction by W. K. Lamb, p. lxxvii',
		url: 'https://archive.org/details/31221012781840',
		text: 'https://archive.org/download/31221012781840/31221012781840_djvu.txt'
	},
	'innis-1930': {
		citation:
			'Innis, H. A. (1930). The Fur Trade in Canada: An Introduction to Canadian Economic History. New Haven: Yale University Press, p. 333',
		url: 'https://archive.org/details/FURTRADEINCANADA',
		text: 'https://archive.org/download/FURTRADEINCANADA/FUR_TRADE_IN_CANADA_djvu.txt'
	},
	'russell-1898': {
		citation:
			'Russell, F. (1898). Explorations in the Far North. University of Iowa, p. 59, note 1',
		url: 'https://archive.org/details/explorationsinfa00russ',
		text: 'https://archive.org/download/explorationsinfa00russ/explorationsinfa00russ_djvu.txt'
	},
	// R-191
	'immigrants-industries-1911': {
		citation:
			'United States Immigration Commission (1911). Immigrants in Industries, part 1: Bituminous Coal Mining, vol. 2 (Reports of the Immigration Commission, vol. 7). Washington: Government Printing Office, pp. 201–202',
		url: 'https://archive.org/details/reportsofimmigra07unit',
		text: 'https://archive.org/download/reportsofimmigra07unit/reportsofimmigra07unit_djvu.txt'
	},
	'monthly-labor-review-1935-07': {
		citation:
			'“Company Stores and the Scrip System”, Monthly Labor Review 41 (1), July 1935. Washington: Bureau of Labor Statistics, pp. 45–53',
		url: 'https://archive.org/details/sim_monthly-labor-review_1935-07_41_1',
		text: 'https://archive.org/download/sim_monthly-labor-review_1935-07_41_1/sim_monthly-labor-review_1935-07_41_1_djvu.txt'
	},
	'hennell-1844': {
		citation:
			'Hennell, M. (1844). An Outline of the Various Social Systems and Communities Which Have Been Founded on the Principle of Co-operation. London: Longman, p. 155',
		url: 'https://archive.org/details/outlineofvarious00hennuoft',
		text: 'https://archive.org/download/outlineofvarious00hennuoft/outlineofvarious00hennuoft_djvu.txt'
	},
	'eb1911-labour-exchange': {
		citation: 'Encyclopædia Britannica, 11th edition (1911), “Labour Exchange”',
		url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Labour_Exchange',
		text: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Labour_Exchange',
		html: true
	},
	'jayes-2023': {
		citation:
			'Jayes, L., Waddingham, J., Britton, J. and Murray, R. (2023). A Qualitative Study of the Implementation and Continued Delivery of Complete and Partial Smoke-Free Policies Across England’s Prison Estate. Nicotine & Tobacco Research 25(6)',
		url: 'https://doi.org/10.1093/ntr/ntac296',
		text: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10202636/',
		html: true
	},
	'podmore-1907-2': {
		citation: 'Podmore, F. (1907). Robert Owen: A Biography, vol. 2. London: Hutchinson, p. 408',
		url: 'https://archive.org/details/robertowenbiogra02podm',
		text: 'https://archive.org/download/robertowenbiogra02podm/robertowenbiogra02podm_djvu.txt'
	}
};
export type DocId = string;
export const TEXT_CACHE = resolve(root, '.cache/sources/texts');

/** A document's text, quoted. */
export const doc = (id: DocId, quote: string | string[]): Citation => {
	const d = DOCS[id];
	if (!d) throw new Error(`unknown document ${id}`);
	return { citation: d.citation, url: d.url, quote, doc: id };
};

/**
 * A web page's text: scripts and styles dropped, block elements as breaks, inline markup (links,
 * emphasis) removed without a space, so "<em>aurelianus</em>, the" reads "aurelianus, the".
 */
export function pageText(html: string): string {
	const entities: Record<string, string> = {
		amp: '&',
		lt: '<',
		gt: '>',
		quot: '"',
		apos: "'",
		nbsp: ' '
	};
	// Accented letters by name (&agrave;), composed from the letter and its mark.
	const marks: Record<string, string> = {
		grave: '\u0300',
		acute: '\u0301',
		circ: '\u0302',
		tilde: '\u0303',
		uml: '\u0308',
		cedil: '\u0327'
	};
	const accented = (e: string) => {
		const [, letter, mark] = /^([a-z])(grave|acute|circ|tilde|uml|cedil)$/i.exec(e) ?? [];
		return letter && mark ? (letter + marks[mark]).normalize('NFC') : undefined;
	};
	return html
		.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
		.replace(
			/<\/?(p|div|br|li|ul|ol|h[1-6]|table|tr|td|th|section|header|footer|nav|figure|figcaption|blockquote)\b[^>]*>/gi,
			'\n'
		)
		.replace(/<[^>]+>/g, '')
		.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) =>
			e[0] === '#'
				? String.fromCodePoint(
						e[1]?.toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))
					)
				: (entities[e.toLowerCase()] ?? accented(e) ?? m)
		);
}

/** The CIA World Factbook of `year` (US Government work, public domain), by country. */
export const factbook = (
	year: 1990 | 1991 | 1995 | 1999,
	country: string,
	quote: string | string[]
): Citation => {
	const doc = `cia-factbook-${year}` as const;
	const d = DOCS[doc]!;
	return { citation: `${d.citation}, “${country}”`, url: d.url, quote, doc };
};

/**
 * Books and papers cited from a PDF we hold. `file` is the PDF, relative to the repository (under
 * .cache/, which git ignores); `offset` is how far the PDF's page numbers run ahead of the printed
 * ones (printed page n is PDF page n + offset: a book whose page 1 is the PDF's 7th has offset 6;
 * a paper whose first page is printed 353, offset −352). Without `offset` (numbering that varies
 * through the scan, or none), a quote is checked anywhere in the book, not on its page.
 * `url` is where a reader finds it: a publisher's page or a library's copy, not ours.
 */
interface Book {
	citation: string;
	url: string;
	file: string;
	offset?: number;
	/**
	 * Printed pages to read by OCR whatever their text layer: scans whose own OCR garbles a table
	 * ("Sootbcor" for Soetbeer) though it isn't garbled enough to be caught (pdf_text.py).
	 */
	ocrPages?: number[];
	/**
	 * Tesseract's language for the pages read by OCR (default eng): ita_old for 18th-century Italian,
	 * whose long s it keeps as ſ (NFKC makes it s when quotes are compared) where eng reads f.
	 */
	ocrLang?: string;
	/**
	 * Exact corrections to the text layer, made before quotes are looked for, where it misreads
	 * the printed page: a font's characters mapped wrongly ("akcËe" for akçe), or OCR's slips.
	 */
	fixes?: [wrong: string, printed: string][];
}

/** A League of Nations Statistical Year-Book, as the National Library of Scotland scanned it. */
const lon = (edition: string, scan: string, offset: number): Book => ({
	citation: `League of Nations, Statistical Year-Book ${edition}`,
	url: `https://deriv.nls.uk/dcn23/${scan.slice(0, 4)}/${scan.slice(4, 8)}/${scan}.23.pdf`,
	file: `.cache/sources/league-of-nations-${edition.replace('/', '-').replace(/^(\d{4})-(\d{2})$/, '$1-$2')}-${scan}.23.pdf`,
	offset
});

export const BOOKS = {
	// R-203. The author's accepted version: its own page numbers, not the journal's.
	'gardner-liberia-2014': {
		citation:
			'Gardner, L. (2014). The rise and fall of sterling in Liberia, 1847–1943. Economic History Review, 67 (4), 1089–1112 (accepted version)',
		url: 'https://researchonline.lse.ac.uk/id/eprint/88849/',
		file: '.cache/books/gardner-liberia-2014.pdf',
		offset: 1
	},
	// R-192. Its tables were read on the page images: several are printed sideways, which garbles the text.
	// Working paper (R-192).
	'pfister-2010': {
		citation:
			'Pfister, U. (2010). Consumer prices and wages in Germany, 1500–1850 (CQE Working Paper 15/2010). University of Münster',
		url: 'https://www.wiwi.uni-muenster.de/cqe/sites/cqe/files/CQE_Paper/CQE_WP_15_2010.pdf',
		file: '.cache/books/pfister-2010.pdf',
		offset: 1
	},
	'gibson-smout-1995': {
		citation:
			'Gibson, A. J. S., & Smout, T. C. (1995). Prices, food and wages in Scotland, 1550–1780. Cambridge University Press',
		url: 'https://doi.org/10.1017/CBO9780511470578',
		file: '.cache/books/gibson-smout-1995.pdf',
		offset: 16
	},
	// R-125. Its table 5.4 (p. 92) is of the National Bank's official rates, from Kreso's Novac Bosne i
	// Hercegovine (Sarajevo: Jež, 1997), which has not been read.
	'guimaraes-1992': {
		citation:
			'Guimarães, E. M. da C. e M. (1992). O ajustamento estrutural na Guiné-Bissau: A experiência dos anos 80 (master’s thesis). Instituto Superior de Economia e Gestão, Lisbon',
		url: 'https://web.archive.org/web/20190412173713/https://core.ac.uk/download/pdf/80549261.pdf',
		file: '.cache/books/guimaraes-1992.pdf',
		offset: 7,
		fixes: [['105,1 1', '105,11']]
	},
	'schrotenboer-2014': {
		citation:
			'Lubberman-Schrotenboer, I. G. (2014). Dynamics of payments, conflict and economic activity: Case studies of Bosnia and Herzegovina and Serbia (PhD thesis). Tilburg University',
		url: 'https://research.tilburguniversity.edu/en/publications/dynamics-of-payments-conflict-and-economic-activity-case-studies-/',
		file: '.cache/books/schrotenboer-2014.pdf',
		offset: 19
	},
	'sulejmanagic-2004': {
		citation:
			'Sulejmanagić, A. (2004). Novčane prilike u Bosni i Hercegovini u periodu od početka 1992. do uvođenja konvertibilne marke. Dinar (Belgrade), 22, 64–68',
		url: 'https://www.serbianmedievalcoins.com/resources/Numizmaticki%20Casopis%20Dinar%20(22).pdf',
		file: '.cache/books/dinar-22-2004.pdf',
		offset: 0
	},
	// R-122. Read on the page images; the fixes put right slips in the text layer.
	'bianchini-sicilia-v2': {
		citation:
			'Bianchini, L. (1841). Della storia economico-civile di Sicilia, vol. 2. Palermo: Francesco Lao',
		url: 'https://archive.org/details/bub_gb_I0xwUoye7pAC',
		file: '.cache/books/bianchini-sicilia-1841-v2.pdf',
		offset: 5,
		fixes: [
			['cangialo', 'cangiato'],
			['lutti\ni\nregistri', 'tutti\ni\nregistri'],
			['gennaio 1821', 'gennaro 1821'],
			['veune ingiunto', 'venne ingiunto']
		]
	},
	// R-126: the colonial currency boards' own laws and first reports, photographed for Johns Hopkins's
	// Digital Archive on Currency Boards, which says they are in the public domain or posted with permission.
	// No text layer: read by OCR, its slips put right against the page images. Printed pages.
	'wacb-1914': {
		citation:
			'West African Currency Board (1915). Report for the period ended 30th June, 1914, Cd. 7791, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/wacb-1914.pdf',
		offset: -5
	},
	'eacb-1921': {
		citation:
			'East African Currency Board (1922). Report for the period ended 30th June, 1921, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/eacb-1921.pdf',
		offset: 0,
		fixes: [
			['84 rupees to the £. sterling', '8½ rupees to the £. sterling'],
			['stabilised at 28, sterling', 'stabilised at 2s. sterling']
		]
	},
	'srhodesia-currency-1938': {
		citation:
			'Southern Rhodesia, Coinage and Currency Act, No. 32 of 1938, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/srhodesia-currency-1938.pdf',
		offset: 0
	},
	'south-arabia-currency-1964': {
		citation:
			'Federation of South Arabia, Federal Currency Law, No. 10 of 1964, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/south-arabia-currency-1964.pdf',
		offset: -24
	},
	'zanzibar-currency-1935': {
		citation:
			'Zanzibar, Currency Decree, No. 21 of 1935, in Zanzibar Legislation 1935, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/zanzibar-currency-1935.pdf',
		offset: -99
	},
	'zanzibar-currency-1908': {
		citation:
			'Zanzibar, Currency Decree, No. 3 of 1908, in the Gazette for Zanzibar and East Africa, 11 March 1908, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/zanzibar-currency-1908.pdf',
		offset: 1,
		fixes: [
			['silver rupe ¢ British [ndia, or tbls', 'silver rupee of British India, of the'],
			['according to the stundard coin', 'according to the standard coin']
		]
	},
	'straits-currency-1938': {
		citation:
			'Straits Settlements, Currency Ordinance, No. 23 of 1938, in the Government Gazette, 14 October 1938, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/straits-currency-1938.pdf',
		offset: -2838
	},
	'east-africa-currency-1905': {
		citation:
			'The East Africa and Uganda (Currency) Order in Council, 10 February 1905, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/east-africa-currency-1905.pdf',
		offset: -19
	},
	'malaya-borneo-currency-1951': {
		citation:
			'Colony of Singapore, Currency Ordinance, No. 42 of 1951, in the Government Gazette Supplement, 2 November 1951, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/malaya-borneo-currency-1951.pdf',
		offset: -1262,
		fixes: [['€ dollar for two shillings', 'rate of one dollar for two shillings']]
	},
	// Two printed pages to a PDF page, so cited by PDF page. Its appendices reprint the ordinances of 1950.
	// R-167: whether Italian Somaliland's own 5 and 10 lire were issued. The scan's own text layer, checked on the page images.
	'annuario-colonie-1927': {
		citation: 'Istituto Coloniale Italiano (1927). Annuario delle Colonie Italiane 1927. Rome',
		url: 'https://archive.org/details/annuario-colonie-1926-35',
		file: '.cache/books/annuario-colonie-1927.pdf',
		offset: 22
	},
	'annuario-colonie-1935': {
		citation:
			'Istituto Coloniale Fascista (1935). Annuario delle Colonie Italiane (e dei paesi vicini) 1935. Rome',
		url: 'https://archive.org/details/annuario-colonie-1926-35',
		file: '.cache/books/annuario-colonie-1935.pdf',
		offset: -14
	},
	'cassa-somalia-1966': {
		citation:
			'La Cassa per la circolazione monetaria della Somalia (1966). Roma: Istituto Poligrafico dello Stato, photographed in the Johns Hopkins Digital Archive on Currency Boards',
		url: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		file: '.cache/books/cassa-somalia-1966.pdf',
		offset: 0,
		ocrLang: 'ita'
	},
	'zou-kim-2022': {
		citation:
			'Zou, J., & Kim, G. (2022). Analyzing the monetary system of Sarawak, 1927–1941. Studies in Applied Economics 225. Johns Hopkins University',
		url: 'https://sites.krieger.jhu.edu/iae/files/2022/12/Sarawak-Working-Paper.pdf',
		file: '.cache/books/zou-kim-2022.pdf',
		offset: 1
	},
	// R-006: laws and official publications behind changeovers. Offset 0: cited by PDF page. Quoted only.
	'sk-26-1993': {
		citation: 'Slovakia, Act No. 26/1993 Z. z.',
		url: 'https://static.slov-lex.sk/pdf/SK/ZZ/1993/26/ZZ_1993_26_19930202.pdf',
		file: '.cache/books/sk-26-1993.pdf',
		offset: 0
	},
	'sk-27-1993': {
		citation: 'Slovakia, Government Regulation No. 27/1993 Z. z.',
		url: 'https://static.slov-lex.sk/pdf/SK/ZZ/1993/27/ZZ_1993_27_19930202.pdf',
		file: '.cache/books/sk-27-1993.pdf',
		offset: 0
	},
	'mg-circ-2005-001': {
		citation: 'Madagascar, Treasury, Circular 2005-001',
		url: 'https://www.dgfag.mg/wp-content/uploads/2019/06/CIRCULAIRE-2005-001.pdf',
		file: '.cache/books/mg-circ-2005-001.pdf',
		offset: 0
	},
	'banxico-monedas': {
		citation: 'Banco de México, history of coins and notes, with the decree of 22 June 1992',
		url: 'https://www.banxico.org.mx/billetes-y-monedas/d/%7BDCC42A73-34E2-0488-6A0E-008B43768CA9%7D.pdf?facet=app&mode=dark',
		file: '.cache/books/banxico-monedas.pdf',
		offset: 0
	},
	'pe-25295-1990': {
		citation: 'Peru, Ley 25295 of 1990',
		url: 'https://docs.peru.justia.com/federales/leyes/25295-dec-31-1990.pdf',
		file: '.cache/books/pe-25295-1990.pdf',
		offset: 0,
		// Read by OCR, without Spanish: its accents put right, checked against the page image.
		fixes: [['milldn', 'millón']]
	},
	'ec-2000-4': {
		citation: 'Ecuador, Ley 2000-4, for the economic transformation',
		url: 'https://www.finanzas.gob.ec/wp-content/uploads/downloads/2012/08/trole.pdf',
		file: '.cache/books/ec-2000-4.pdf',
		offset: 0
	},
	'sv-201-2000': {
		citation: 'El Salvador, Decreto 201 (Ley de Integración Monetaria)',
		url: 'https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2000-2009/2000/12/88933.PDF',
		file: '.cache/books/sv-201-2000.pdf',
		offset: 0
	},
	've-5229-redalyc': {
		citation: 'Venezuela, Decreto 5.229 of 2007, quoted in a journal article (Redalyc 36413107)',
		url: 'https://www.redalyc.org/pdf/364/36413107.pdf',
		file: '.cache/books/ve-5229-redalyc.pdf',
		offset: 0
	},
	'tr-5083-2004': {
		citation: 'Turkey, Law No. 5083, on the monetary unit',
		url: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5083.pdf',
		file: '.cache/books/tr-5083-2004.pdf',
		offset: 0
	},
	'pl-du-1994-386': {
		citation:
			'Poland, Act of 7 July 1994 on the redenomination of the złoty, Dz.U. 1994 no. 84 item 386',
		url: 'https://api.sejm.gov.pl/eli/acts/DU/1994/386/text.pdf',
		file: '.cache/books/pl-du-1994-386.pdf',
		offset: 0
	},
	'pl-du-1924-351': {
		citation: 'Poland, decree of the President of 14 April 1924, Dz.U. 1924 no. 34 item 351',
		url: 'https://api.sejm.gov.pl/eli/acts/DU/1924/351/text.pdf',
		file: '.cache/books/pl-du-1924-351.pdf',
		offset: -509
	},
	'pl-mp-2024-347': {
		citation: 'Poland, resolution of the Sejm of 26 April 2024, M.P. 2024 item 347',
		url: 'https://eli.gov.pl/eli/MP/2024/347/ogl/pol/pdf',
		file: '.cache/books/pl-mp-2024-347.pdf',
		offset: 0
	},
	'wb-uganda-1979': {
		citation:
			'World Bank (1979). The Rehabilitation of Uganda: A Preliminary Progress Report, report 2744-UG (pages of the PDF)',
		url: 'https://documents1.worldbank.org/curated/en/783441468350200813/pdf/multi0page.pdf',
		file: '.cache/books/wb-uganda-1979.pdf',
		offset: 0
	},
	'kiguel-oconnell-1995': {
		citation:
			'Kiguel, M. and O’Connell, S. A. (1995). “Parallel Exchange Rates in Developing Countries”, World Bank Research Observer 10(1) (pages of the PDF)',
		url: 'https://documents1.worldbank.org/curated/en/690401468766186922/pdf/multi0page.pdf',
		file: '.cache/books/kiguel-oconnell-1995.pdf',
		offset: 0
	},
	'wb-uganda-1987': {
		citation: 'World Bank (1987). Report on a proposed credit to Uganda',
		url: 'https://documents1.worldbank.org/curated/en/169341468110057350/pdf/multi-page.pdf',
		file: '.cache/books/wb-uganda-1987.pdf',
		offset: 0
	},
	'pbc-guiyang': {
		citation:
			'People’s Bank of China, Guiyang branch, on the issues of the renminbi (人民币发行的版本)',
		url: 'https://guiyang.pbc.gov.cn/eportal/fileDir/image_public/UserFiles/guiyang/upload/File/%E4%BA%BA%E6%B0%91%E5%B8%81%E5%8F%91%E8%A1%8C%E7%9A%84%E7%89%88%E6%9C%AC.pdf',
		file: '.cache/books/pbc-guiyang.pdf',
		offset: 0
	},
	'bundesbank-papiergeld': {
		citation: 'Deutsche Bundesbank, Das Papiergeld im Deutschen Reich 1871–1948',
		url: 'https://www.bundesbank.de/resource/blob/607868/195d1b540a2053d42fe9f2b735835115/472B63F073F071307366337C94F8C870/das-papiergeld-im-deutschen-reich-data.pdf',
		file: '.cache/books/bundesbank-papiergeld.pdf',
		offset: 0
	},
	'nbkr-press-som': {
		citation: 'Press article on the som, kept by the National Bank of the Kyrgyz Republic',
		url: 'https://www.nbkr.kg/DOC/28012016/000000000040156.pdf',
		file: '.cache/books/nbkr-press-som.pdf',
		offset: 0
	},
	// R-104: Guadeloupe's and Martinique's francs against France's. Érudit refuses automated readers:
	// read from the user's downloads. Copyright; figures cited, quoted only.
	'schnakenbourg-1991': {
		citation:
			'Schnakenbourg, C. (1991). La Banque de la Guadeloupe et la crise de change (1895–1904): loi de l’Usine ou loi du marché ? Bulletin de la Société d’histoire de la Guadeloupe 87–90, 31–95',
		url: 'https://doi.org/10.7202/1043740ar',
		file: '.cache/books/schnakenbourg-change-1.pdf',
		offset: -29
	},
	'schnakenbourg-1995': {
		citation:
			'Schnakenbourg, C. (1995). La Banque de la Guadeloupe et la crise de change (1895–1904), deuxième partie. Bulletin de la Société d’histoire de la Guadeloupe 104–105, 3–99',
		url: 'https://doi.org/10.7202/1043287ar',
		file: '.cache/books/schnakenbourg-change-2.pdf',
		offset: -2
	},
	// The user's copy. Offsets: PDF page − printed page.
	'buffon-1979': {
		citation:
			'Buffon, A. (1979). Monnaie et crédit en économie coloniale : contribution à l’histoire économique de la Guadeloupe, 1635–1919. Basse-Terre: Société d’histoire de la Guadeloupe',
		url: 'https://archive.org/details/monnaieetcredite0000buff',
		file: '.cache/books/buffon-1979-livre.pdf',
		offset: 4
	},
	// Its table of the exchange is Ceccaldi's, from a note of 1911 to the commission on the colonial banks.
	'mingot-1912': {
		citation: 'Mingot, R. (1912). La question des banques coloniales (doctoral thesis, Paris)',
		url: 'https://archive.org/details/IA41549923_0042',
		file: '.cache/books/mingot-1912.pdf',
		offset: 10
	},
	'vally-1924': {
		citation:
			'Vally, R. (1924). Les banques coloniales françaises d’émission : un point de vue historique et critique (doctoral thesis)',
		url: 'https://archive.org/details/IA41547507_0063',
		file: '.cache/books/vally-1924.pdf',
		offset: 2
	},
	// The yearly reports on the colonial banks, the user's copies from Gallica. Offsets as above.
	'banques-coloniales-1893': {
		citation:
			'Commission de surveillance des banques coloniales. Rapport au Président de la République sur les opérations des banques coloniales, exercice 1893–1894',
		url: 'https://gallica.bnf.fr/ark:/12148/bpt6k5832978f',
		file: '.cache/books/banques-coloniales-1893-94.pdf',
		offset: 11
	},
	'banques-coloniales-1904': {
		citation:
			'Commission de surveillance des banques coloniales. Rapport au Président de la République sur les opérations des banques coloniales, exercice 1904–1905 (Paris, 1906)',
		url: 'https://gallica.bnf.fr/ark:/12148/bpt6k5832992q',
		file: '.cache/books/banques-coloniales-1904-05.pdf',
		offset: 4,
		// Checked on the page image.
		fixes: [
			['au 22 mars 1906', 'au 22 mars 1905'],
			['de 0,20 p. % pour les traites à go jours', 'de 0,25 p. % pour les traites à 90 jours']
		]
	},
	'denizet-1899': {
		citation: 'Denizet, P. (1899). Essai sur les banques coloniales (doctoral thesis, Paris)',
		url: 'https://archive.org/details/IA41543707_0017',
		file: '.cache/books/denizet-1899.pdf',
		offset: 4,
		// Checked on the page images.
		fixes: [
			['monte à 15 et 18°/,', 'monte à 15 et 18 %'],
			['15 à 16°/, à la', '15 à 16 % à la'],
			['revenu à 2°/, aux', 'revenu à 2 % aux'],
			['dépassant pas 1°/,', 'dépassant pas 1 %'],
			['maintint à 2? ou 3°/,', 'maintint à 2 ou 3 %'],
			['baissé à 2? ou 3 °/,,', 'baissé à 2 ou 3 %,'],
			['puis à 4et 3°/,', 'puis à 4 et 3 %'],
			['que de { °/, monta', 'que de 1 % monta'],
			['à ? 1/2, pour', 'à 2 1/2, pour']
		]
	},
	'fuma-1998': {
		citation:
			'Fuma, S. (1998). Les problèmes monétaires à La Réunion au milieu du XIXe siècle : un frein au développement économique. Revue historique des Mascareignes, 1, 169–178',
		url: 'https://hal.science/hal-03454036',
		file: '.cache/books/fuma-kreutzers.pdf',
		offset: -167
	},
	'renaud-1899': {
		citation: 'Renaud, A. (1899). Les banques coloniales',
		url: 'https://archive.org/details/lesbanquescoloni00renauoft',
		file: '.cache/books/renaud-1899.pdf',
		offset: 8,
		fixes: [
			['0/0 à2 ou', '0/0 à 2 ou'],
			['puis à\n1 6 0/0', 'puis à\n16 0/0'],
			['de 1 884;', 'de 1884;']
		]
	},
	'buffon-2002': {
		citation:
			'Buffon, A. (2002). Les vieilles banques coloniales d’émission : la Banque de la Guadeloupe et la Banque de la Martinique. Bulletin de la Société d’histoire de la Guadeloupe 132, 51–63',
		url: 'https://doi.org/10.7202/1040764ar',
		file: '.cache/books/buffon-banques.pdf',
		offset: -49
	},
	'basiege-1860': {
		citation:
			'Basiège, G. (1860). Un dernier mot sur la crise monétaire aux Antilles françaises: réponse à M. Jules Duval. Paris: Noblet',
		url: 'https://beta-omk.manioc.org/files/original/7686/PAP11171.pdf',
		file: '.cache/books/basiege-1860.pdf',
		offset: 0
	},
	'festre-raybaut-2009': {
		citation:
			'Festré, A. and Raybaut, A. (2009). Banques coloniales, crédit et circulation: l’exemple de la Martinique 1848–1871. Œconomia 43 (7–8), 1177–1199 (author’s copy, HAL halshs-00408829)',
		url: 'https://halshs.archives-ouvertes.fr/halshs-00408829v1',
		file: '.cache/books/festre-raybaut-2008.pdf',
		offset: 1
	},
	// R-104: Puerto Rico's cut money (macuquina), 1813–1857, with the decree of 5 May 1857. A scan of two
	// printed pages to a sheet (no offset: quotes are checked book-wide); its fractions, misread by the
	// text layer, read from the page images (pp. 112, 113, 117 and 120). Open to read; quoted only.
	'navarro-macuquina': {
		citation:
			'Navarro Zayas, Á. O. (2013). Apuntes para el estudio de la moneda macuquina en Puerto Rico (1813–1857). In Numiexpo 2013, Sociedad Numismática de Puerto Rico',
		url: 'https://www.caribbean.edu/publicaciones/Numiexpo.pdf',
		file: '.cache/books/navarro-macuquina.pdf',
		fixes: [
			['6l/z%o', '6½%'],
			['un I 2 % ?6', 'un 12 ½ %'],
			[
				'singttlaridad le ocasionaba la përdida de un l2%%',
				'singularidad le ocasionaba la pérdida de un 12½%'
			],
			["agio hasla\nel'259ó", 'agio hasta\nel 25%']
		]
	},
	// R-104: Uruguay's law no. 723 of 1862, quoted article by article. Open to read; quoted only.
	'el-sitio-54': {
		citation:
			'Domínguez Russo, A. (2025). Monedas de curso legal en nuestro país (Parte II). El Sitio 54, Instituto Uruguayo de Numismática',
		url: 'https://monedasuruguay.com/bib/sitio/sitio54.pdf',
		file: '.cache/books/el-sitio-54.pdf',
		offset: 0
	},
	// R-020: Bulgaria's reform of 1952. Open to read; no licence stated. Quoted only.
	'csii-2023': {
		citation:
			'Simeonova-Ganeva, R., Ivanov, M. and Ganev, K. (2023). Currency reforms and inflation in communist and post-communist Bulgaria. Proceedings of the Centre for Economic History Research 8, 236–251',
		url: 'https://csii.bg/series/2023-8/pdf/21-Ganeva-Ivanov-Ganev-236-251.pdf',
		file: '.cache/books/csii-2023.pdf',
		offset: -235
	},
	// R-104: the Philippine peso's gold value under the "fiduciary standard" of 1877–1898. Public domain
	// (1916). Google's scan has no text layer; the page cited is read by OCR. Printed pages; the scan lacks
	// pp. 248–249, so the offset (15) holds only from p. 250 to about p. 260.
	// The same scan's Appendix A on Porto Rico, pp. 235–236 (PDF pages 254–255): the table read by OCR.
	// R-104: the Madras pagoda's early weight and fineness. Public domain (1913). Unnumbered plates shift the
	// pages: the offset is 25 about p. 190 and 47 about p. 505. Fractions are read from the page images.
	'love-1913-early': {
		citation: 'Love, H. D. (1913). Vestiges of Old Madras, 1640–1800 (Vol. 1). London: John Murray',
		url: 'https://archive.org/details/in.ernet.dli.2015.33659',
		file: '.cache/books/love-1913-1.pdf',
		offset: 25
	},
	'love-1913': {
		citation: 'Love, H. D. (1913). Vestiges of Old Madras, 1640–1800 (Vol. 1). London: John Murray',
		url: 'https://archive.org/details/in.ernet.dli.2015.33659',
		file: '.cache/books/love-1913-1.pdf',
		offset: 47
	},
	'kemmerer-1905': {
		// Only the table, pp. 23–27, from the library's page images; its fractions are read by eye. Public
		// domain (1905).
		citation:
			'Kemmerer, E. W. (1905). Second Annual Report of the Chief of the Division of the Currency to the Treasurer of the Philippine Islands. Manila: Bureau of Printing',
		url: 'https://nlpdl.nlp.gov.ph/PH01/Reports/35/5864/home.htm',
		file: '.cache/books/kemmerer-1905.pdf',
		offset: -22,
		ocrPages: [23]
	},
	'kemmerer-1916-pr': {
		citation:
			'Kemmerer, E. W. (1916). Modern Currency Reforms: A History and Discussion of Recent Currency Reforms in India, Porto Rico, Philippine Islands, Straits Settlements and Mexico. New York: Macmillan',
		url: 'https://archive.org/details/moderncurrencyr00klemgoog',
		file: '.cache/books/kemmerer-1916.pdf',
		offset: 19,
		ocrPages: [235, 236]
	},
	'kemmerer-1916': {
		citation:
			'Kemmerer, E. W. (1916). Modern Currency Reforms: A History and Discussion of Recent Currency Reforms in India, Porto Rico, Philippine Islands, Straits Settlements and Mexico. New York: Macmillan',
		url: 'https://archive.org/details/moderncurrencyr00klemgoog',
		file: '.cache/books/kemmerer-1916.pdf',
		offset: 15,
		ocrPages: [251],
		// OCR loses the left edge of the footnote's last line (checked against the page image).
		fixes: [['\nrican pesc —', '\nvalue of the Mexican peso in London was 24.59d., —']]
	},
	// R-104: the Ceylon rix-dollar under the Dutch, valued in pence, and the first British years. Public
	// domain (Codrington died in 1942). The Tamil Virtual Academy's scan; its text layer is Tamil OCR, so the
	// pages cited are read by OCR in English. Printed pages.
	// R-138: Roman Egypt's tetradrachm. The scan has no text layer, so its pages are read by OCR.
	'butcher-ponting-2005': {
		citation:
			'Butcher, K., & Ponting, M. (2005). The Egyptian billon tetradrachm under the Julio-Claudian emperors: fiduciary or intrinsic? Schweizerische Numismatische Rundschau, 84, 93–124',
		url: 'https://doi.org/10.5169/seals-175929',
		file: '.cache/books/butcher-ponting-2005.pdf',
		offset: -92
	},
	'howgego-2010': {
		citation:
			'Howgego, C., Butcher, K., Ponting, M., & Heuchert, V. (2010). Coinage and the Roman Economy in the Antonine Period: the view from Egypt. Oxford Roman Economy Project working paper',
		url: 'https://web.archive.org/web/2024/https://oxrep.web.ox.ac.uk/sites/default/files/oxrep/documents/media/howgego_2010_oxrep-wp_antonine_coinage_and_economy_egypt.pdf',
		file: '.cache/books/howgego-2010.pdf',
		offset: 0
	},
	// R-138: the Kraków grosz.
	'paszkiewicz-2008': {
		citation:
			'Paszkiewicz, B. (2008). De moneta in Regno currente: Kazimierz Wielki i pieniądz. Roczniki Historyczne, 74, 25–54',
		url: 'https://www.wbc.poznan.pl/Content/333770/PDF/02-Paszkiewicz_RH_74_2008.pdf',
		file: '.cache/books/paszkiewicz-2008.pdf',
		offset: -24
	},
	'paszkiewicz-2025': {
		citation:
			'Paszkiewicz, B. (2025). Habebanturne in Regno Polonie montana argenti? Silver mining versus coinage and power in medieval Poland. Wiadomości Numizmatyczne, 69',
		url: 'https://doi.org/10.23858/WN69.2025.005',
		file: '.cache/books/paszkiewicz-2025.pdf',
		offset: -94
	},
	// R-138: the premium of silver over vellón, 1603–1686.
	// R-153. CC BY 4.0. The text layer splits words, so the pages quoted are read by OCR.
	'buscemi-ridolfi-2026': {
		citation:
			'Buscemi, T. and Ridolfi, L. (2026). The decline of a fully matured economy: Rural and urban real wages in the Republic of Venice, 1390–1790. European Review of Economic History, 30(3), 445–471',
		url: 'https://doi.org/10.1093/ereh/heag002',
		file: '.cache/books/ereh-heag002.pdf',
		offset: -444,
		ocrPages: [450, 454]
	},
	'reher-ballesteros-1993': {
		citation:
			'Reher, D. S. and Ballesteros, E. (1993). Precios y salarios en Castilla la Nueva: la construcción de un índice de salarios reales, 1501–1991. Revista de Historia Económica, 11(1), 101–151',
		url: 'https://e-archivo.uc3m.es/handle/10016/1888',
		file: '.cache/books/reher-ballesteros-1993.pdf',
		offset: -100
	},
	'garcia-de-paso-2000': {
		citation:
			'García de Paso, J. I. (2000). La estabilización monetaria en Castilla bajo Carlos II. Revista de Historia Económica, 18(1), 49–77',
		url: 'https://e-archivo.uc3m.es/handle/10016/2127',
		file: '.cache/books/garcia-de-paso-2000.pdf',
		offset: -48
	},
	// R-137: the silver of Aegina's and Corinth's staters. Public domain (1899).
	'hill-1899': {
		citation: 'Hill, G. F. (1899). A Handbook of Greek and Roman Coins. London: Macmillan',
		url: 'https://archive.org/details/handbookofgreekr00hillrich',
		file: '.cache/books/hill-1899.pdf',
		offset: 22,
		// p. 13, checked on the page image: the raised points before the figures are lost.
		fixes: [
			['average 960 fine', 'average ·960 fine'],
			['Corinth 961 to\n936', 'Corinth ·961 to ·936']
		]
	},
	// R-137: the Visigothic tremissis's gold by reign. Both open access.
	'kurt-2019': {
		citation:
			'Kurt, A. (2019). Visigothic Currency in its Making and Movement: A Varying State of Circumstances. Visigothic Symposia 3, 165–197',
		url: 'https://visigothicsymposia.org/wp-content/uploads/2019/06/kurt-visigothic-currency-visigothic-symposia-3-2019-165-197.pdf',
		file: '.cache/books/kurt-2019.pdf',
		offset: -164
	},
	'yoon-2026': {
		citation:
			'Yoon, D. (2026). Innovation and Adaptation in Visigothic Coinage. In A. Kurt (Ed.), Coinage and Economy in the Visigothic Kingdom and Beyond. Budapest: Trivent',
		url: 'https://doi.org/10.22618/TP.CEVKB.2026.246.003',
		file: '.cache/books/yoon-2026.pdf',
		offset: -42
	},
	// R-137: the Tyrian shekel. The author's own copy; cited for facts with short quotes.
	'ajdler-metrology-4': {
		citation: 'Ajdler, J. J. Talmudic Metrology IV: The Halakhic Currency (author’s copy)',
		url: 'https://web.archive.org/web/20260913205651/http://www.ajdler.com/jjajdler/shiracoins7.pdf',
		file: '.cache/books/ajdler-metrology-4.pdf',
		offset: 0
	},
	// R-130: the Yuan's paper money. Under copyright: short quotes.
	'von-glahn-1996': {
		citation:
			'von Glahn, R. (1996). Fountain of fortune: Money and monetary policy in China, 1000–1700. University of California Press',
		url: 'https://archive.org/details/fountainoffortun0000vong',
		file: '.cache/books/von-glahn-1996.pdf',
		offset: 15
	},
	'codrington-1924': {
		citation: 'Codrington, H. W. (1924). Ceylon Coins and Currency. Colombo: Colombo Museum',
		url: 'https://archive.org/details/tdl.19191-ceylon-coins-and-currency',
		file: '.cache/books/codrington-1924.pdf',
		offset: 13,
		// p. 93, checked on the page image (R-130).
		fixes: [
			['84-375 touch', '84·375 touch'],
			['52°8 grains', '52·8 grains'],
			['late fendatories', 'late feudatories']
		],
		ocrPages: [145, 147]
	},
	// R-079: when the leu became Wallachia's money of account. Bucharest's city museum's journal,
	// vol. VIII (1971), pp. 253–259, digitised by the museum; under copyright, so short quotes. The
	// scan's text layer is garbled: read by OCR in Romanian. Printed pages.
	'cojocarescu-1971': {
		citation:
			'Cojocărescu, M. (1971). Contribuţii la studiul circulaţiei leului ca monedă de calcul în sec. XVIII–XIX. In București: Materiale de istorie și muzeografie, VIII, pp. 253–259',
		url: 'https://bmim.muzeulbucurestiului.ro/fisiere/08-Bucuresti-Materiale-de-Istorie-si-Muzeografie-VIII-1971.pdf',
		file: '.cache/books/cojocarescu-1971.pdf',
		offset: 2,
		ocrPages: [255, 256, 257],
		ocrLang: 'ron',
		fixes: [['cind anume', 'cînd anume']]
	},
	// R-079: the leu in the Danubian principalities, from the lion thaler to the money of account.
	// A doctoral thesis (2020), open on HAL; under copyright, so short quotes. Printed pages.
	'arcus-jantovan-2020': {
		citation:
			'Arcuș-Jantovan, E. (2020). Moneda și circulația monetară în Principatul Moldovei (1711–1859). Doctoral thesis, Université Paris sciences et lettres and Universitatea de Stat din Moldova',
		url: 'https://theses.hal.science/tel-03586803',
		file: '.cache/books/arcus-jantovan-2020.pdf',
		offset: 1
	},
	// R-096: the Soviet paper rouble's price in gold and dollars, 1918–1924 (Tables 14, 23 and 26).
	// R-079: Athens' silver from the Wappenmünzen to the end of the New Style in 42/1 B.C. Open
	// access from the American School (CC BY-NC-ND). Printed pages.
	'kroll-1993-agora26': {
		citation:
			'Kroll, J. H., with Walker, A. S. (1993). The Athenian Agora XXVI: The Greek Coins. Princeton: American School of Classical Studies at Athens',
		url: 'https://www.ascsa.edu.gr/uploads/media/oa_ebooks/oa_agora/Agora_XXVI.pdf',
		file: '.cache/books/kroll-1993-agora26.pdf',
		offset: 23
	},
	// R-079: when the Wappenmünzen began and the owls replaced them. Under copyright: short
	// quotes. Printed pages (AJA 88, pp. 325–340).
	'kroll-waggoner-1984': {
		citation:
			'Kroll, J. H., and Waggoner, N. M. (1984). Dating the Earliest Coins of Athens, Corinth and Aegina. American Journal of Archaeology 88(3), 325–340',
		url: 'https://doi.org/10.2307/504555',
		file: '.cache/books/kroll-waggoner-1984.pdf',
		offset: -322
	},
	// R-079: Gibraltar's sterling from 1 October 1898 (p. 16). Printed pages.
	'hanke-2023-dollarization': {
		citation:
			'Hanke, S. H. (2023). Historical Episodes of Full Dollarization. Studies in Applied Economics 242, Johns Hopkins Institute for Applied Economics',
		url: 'https://www.independent.org/wp-content/uploads/article/2023/10/2023-10-16_hanke_working-paper-242.pdf',
		file: '.cache/books/hanke-2023-dollarization.pdf',
		offset: 1
	},
	// R-079: the Guinean franc's reforms. PDF pages.
	'bcrg-histoire-monnaie-2022': {
		citation:
			'Banque Centrale de la République de Guinée (2022). Histoire de la monnaie guinéenne (Revue Monnaie)',
		url: 'https://www.bcrg-guinee.org/wp-content/uploads/2023/02/DIgital_Revue-Monnaie_BCRG_23-04-2022-4-2.pdf',
		file: '.cache/books/bcrg-histoire-monnaie-2022.pdf',
		offset: 0
	},
	// R-092: Lerner's monthly index of Confederate prices, in the paper's data appendix. PDF pages.
	'burdekin-weidenmier-2002': {
		citation:
			'Burdekin, R. C. K., and Weidenmier, M. D. (2002). Suppressing Asset Price Inflation: The Confederate Experience, 1861–1865. NBER Working Paper 9230',
		url: 'https://www.nber.org/papers/w9230',
		file: '.cache/books/w9230.pdf',
		offset: 0
	},
	// R-095: the Ballantyne scale. F. J. Gibbs, American Chamber of Commerce Journal XXV (10),
	// October 1949, pp. 430–433, from the University of the Philippines Diliman's repository; PDF page
	// 2 is printed 431.
	// R-095: Beijing's and Shanghai's wholesale prices, 1941–1945. Open access (CC BY 4.0).
	// R-095: Huff's history of the Japanese occupation of South-East Asia; under copyright, figures
	// and short quotes. Read from a copy in the user's cache. Printed pages.
	// Appendix F of the dataset's methodology; printed pages.
	'van-riel-2021': {
		citation:
			'van Riel, A. (2021). Commodity, product and factor prices in the Netherlands, 1800-1913. Data appendix F, Consumer prices and regional price gaps. Utrecht University',
		url: 'https://doi.org/10.24416/UU01-DTZOGY',
		file: '.cache/books/van-riel-2021/appendix-f.pdf',
		offset: -666
	},
	'maluquer-2013': {
		citation:
			'Maluquer de Motes, J. (2013). La inflación en España. Un índice de precios de consumo, 1830-2012. Estudios de Historia Económica 64. Madrid: Banco de España',
		url: 'https://www.bde.es/wbe/en/publicaciones/analisis-economico-investigacion/historia-economica/inflacion-espana--indice-precios-consumo--18302012.html',
		file: '.cache/books/maluquer-2013.pdf',
		offset: 1
	},
	'fujimoto-2022': {
		citation:
			'Fujimoto, E. (2022). Yūsei hakubutsukan no shūzō hansatsu-tō ni tsuite. Yūsei hakubutsukan kenkyū kiyō 13, 66–81',
		url: 'https://www.postalmuseum.jp/publication/research/research_13_07.pdf',
		file: '.cache/books/fujimoto-postal-13.pdf',
		offset: -65
	},
	'huff-2020': {
		citation:
			'Huff, G. (2020). World War II and Southeast Asia: Economy and Society under Japanese Occupation. Cambridge: Cambridge University Press',
		url: 'https://doi.org/10.1017/9781108599405',
		file: '.cache/books/huff-2020.pdf',
		offset: 31
	},
	'wong-2025': {
		citation:
			'Wong, T. H. (2025). The ‘internal financing mechanism’ and (hyper)inflation in the wartime Japanese Empire. Financial History Review 32(1), 43–81',
		url: 'https://doi.org/10.1017/S0968565025100073',
		file: '.cache/books/wong-2025.pdf',
		offset: -42
	},
	'gibbs-1949': {
		citation:
			'Gibbs, F. J. (1949). Claims arising from Japanese seizure of American property in the Philippines. American Chamber of Commerce Journal, 25 (10), 430–433',
		url: 'https://repository.mainlib.upd.edu.ph/omekas/files/original/06a3b5c012c6a953f3f29faca6d00bc745040741.pdf',
		file: '.cache/books/accj-1949-10.pdf',
		offset: -429
	},
	// US prices 1700–1773: Table A-2. Proceedings of the American Antiquarian Society 101 (2),
	// pp. 297–373; PDF page 1 is printed 297.
	'mccusker-1992': {
		citation:
			'McCusker, J. J. (1992). How Much Is That in Real Money? A Historical Price Index for Use as a Deflator of Money Values in the Economy of the United States. Proceedings of the American Antiquarian Society, 101 (2), 297–373',
		url: 'https://www.americanantiquarian.org/proceedings/44517778.pdf',
		file: '.cache/books/mccusker-1992.pdf',
		offset: -296
	},
	// R-161: table NSW-B7, p. 27, prices in New South Wales. No text layer: read from the page image. The
	// second of the paper's three files; printed page = PDF page − 1.
	'butlin-1986-colonial': {
		citation:
			'Butlin, N. G., Ginswick, J., & Statham, P. (1986). Colonial statistics before 1850 (Source Papers in Economic History No. 12). Australian National University',
		url: 'https://rse.anu.edu.au/files/2026-02/sp12_001b.pdf',
		file: '.cache/books/butlin-1986-colonial.pdf',
		offset: 1
	},
	// R-158: how the English price indices date a year. Printed p. 33 is PDF p. 14.
	'schumpeter-1938': {
		citation:
			'Schumpeter, E. B. (1938). English prices and public finance, 1660–1822. The Review of Economic Statistics, 20 (1), 21–37',
		url: 'https://www.jstor.org/stable/1927645',
		file: '.cache/books/schumpeter-1938.pdf',
		offset: -19
	},
	// The author's working paper; its pages aren't numbered, so these are the PDF's.
	'clark-2003-prices': {
		citation:
			'Clark, G. (2003). The price history of English agriculture, 1209–1914. Working paper, University of California, Davis (published 2004, Research in Economic History, 22, 41–123)',
		url: 'https://faculty.econ.ucdavis.edu/faculty/gclark/papers/Agprice.pdf',
		file: '.cache/books/clark-2003-prices.pdf',
		offset: 0
	},
	// R-099: Table A.1, consumer price indices 1885–1913 (Strumilin's, as Gregory gives them). A copy
	// in the user's cache; printed page = PDF page − 10.
	'gregory-1982': {
		citation:
			'Gregory, P. R. (1982). Russian National Income, 1885–1913. Cambridge: Cambridge University Press',
		url: 'https://doi.org/10.1017/CBO9780511572500',
		file: '.cache/books/gregory-1982.pdf',
		offset: 10
	},
	'arnold-1937': {
		citation:
			'Arnold, A. Z. (1937). Banks, Credit, and Money in Soviet Russia. New York: Columbia University Press',
		url: 'https://archive.org/details/in.ernet.dli.2015.190041',
		file: '.cache/books/arnold-1937.pdf',
		offset: 22
	},
	// R-096: Gosplan's index in paper and chervonets roubles, and the chervonets. Two volumes in one
	// scan, numbered separately: quotes are checked anywhere.
	'lon-memorandum-1926': {
		citation:
			'League of Nations, Memorandum on Currency and Central Banks 1913–1925 (Geneva, 1926)',
		url: 'https://archive.org/details/memorandumoncurr0001leag',
		file: '.cache/books/lon-memorandum-1926.pdf'
	},
	// R-094: the Seine's table of the assignats' and mandats' value in coin, 1791–1796. The
	// department's printing, whose closing order (p. 6) names it; the table itself was read from
	// the page images of both printings.
	'seine-1797': {
		citation:
			'Tableau de dépréciation du papier-monnaie dans le département de la Seine (Paris, an V, 1797)',
		url: 'https://archive.org/details/tableaudedprciat00sein',
		file: '.cache/books/seine-1797.pdf'
	},
	// R-095: the Bohemian and Moravian koruna's rate to the Reichsmark. The text layer has "=:" for "=".
	'lon-money-banking-1945': {
		citation:
			'League of Nations, Money and Banking 1942/44 (Geneva, 1945), Czechoslovakia, Table I',
		url: 'https://archive.org/details/dli.ernet.29662',
		file: '.cache/books/lon-money-banking-1945.pdf',
		offset: 3,
		fixes: [['1 crown =:RM 0.10', '1 crown = RM 0.10']]
	},
	// R-181: under copyright, so only short passages; printed page 83 is PDF page 91.
	'mccooey-2017': {
		citation:
			'McCooey, B. (2017). Farming practices in pre-modern Iceland (PhD thesis, University of Birmingham)',
		url: 'https://etheses.bham.ac.uk/id/eprint/7371/',
		file: '.cache/books/mccooey-2017.pdf',
		offset: 8
	},
	'hanke-kwok-2009': {
		citation:
			'Hanke, S. H., & Kwok, A. K. F. (2009). On the measurement of Zimbabwe’s hyperinflation',
		url: 'https://www.cato.org/sites/cato.org/files/serials/files/cato-journal/2009/5/cj29n2-8.pdf',
		file: '.cache/sources/hanke-and-kwock-2009-cj29n2-8.pdf',
		offset: -352
	},
	// The US Mint's annual reports (public domain): silver's price and its ratio to gold.
	'laughlin-1895': {
		citation:
			'J. Laurence Laughlin, The History of Bimetallism in the United States (New York: D. Appleton, 1895)',
		url: 'https://archive.org/details/historyofbimetal00laug',
		file: '.cache/books/laughlin-1895.pdf',
		offset: 70
	},
	// R-116: currency events before 1914. Public domain, read from archive.org's copies; their own text layers.
	'conant-1915': {
		citation:
			'Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons',
		url: 'https://archive.org/details/historyofmodernb00conauoft',
		file: '.cache/books/conant-1915.pdf',
		offset: 18
	},
	'willis-1901': {
		citation:
			'Willis, H. P. (1901). A History of the Latin Monetary Union. Chicago: University of Chicago Press',
		url: 'https://archive.org/details/historyoflatinmo00willuoft',
		file: '.cache/books/willis-1901.pdf',
		offset: 16
	},
	'muhleman-1895': {
		citation: 'Muhleman, M. L. (1895). Monetary Systems of the World. New York: Charles H. Nicoll',
		url: 'https://archive.org/details/monetarysystemso00muhl',
		file: '.cache/books/muhleman-1895.pdf',
		offset: 12
	},
	'subercaseaux-1922': {
		citation:
			'Subercaseaux, G. (1922). Monetary and Banking Policy of Chile. Oxford: Clarendon Press',
		url: 'https://archive.org/details/monetarybankingp00subeuoft',
		file: '.cache/books/subercaseaux-1922.pdf',
		offset: 16
	},
	// The same edition as kemmerer-1916, in a scan with a text layer.
	'kemmerer-1916-text': {
		citation:
			'Kemmerer, E. W. (1916). Modern Currency Reforms: A History and Discussion of Recent Currency Reforms in India, Porto Rico, Philippine Islands, Straits Settlements and Mexico. New York: Macmillan',
		url: 'https://archive.org/details/moderncurrencyre00kemmuoft',
		file: '.cache/books/kemmerer-1916-toronto.pdf',
		offset: 26
	},
	// Gold in paper pounds, 1797–1820 (R-066).
	'tooke-1838-2': {
		citation:
			'Tooke, T. (1838). A history of prices, and of the state of the circulation, from 1793 to 1837 (Vol. 2). Longman',
		url: 'https://archive.org/details/historyofpriceso02tookuoft',
		file: '.cache/books/tooke-1838-2.pdf',
		offset: 10
	},
	// The guinea's worth in shillings before 1717, and the louis d'or's in livres (MULTIPLES).
	// The guinea's conventional value in silver, 1663–1695 (R-072).
	'horsefield-1960': {
		citation:
			'Horsefield, J. K. (1960). British monetary experiments, 1650–1710. G. Bell and Sons, for the London School of Economics',
		url: 'https://archive.org/details/britishmonetarye0000john',
		file: '.cache/books/horsefield-1960.pdf',
		offset: 24
	},
	'ruding-1840-2': {
		citation:
			'Ruding, R. (1840). Annals of the coinage of Great Britain and its dependencies (3rd ed., Vol. 2). John Hearne',
		url: 'https://archive.org/details/annalsofcoinageo02rudi',
		file: '.cache/books/ruding-1840-2.pdf',
		offset: 8
	},
	// Plates put the scan's numbering two pages further ahead after p. 169: checked book-wide.
	// The florin's value in soldi di piccioli, year by year (pp. 289–291), and the notes on its sources (pp. 330–336).
	// The table's text layer is read as printed where the fixes below restore a row, each checked against the image.
	'zanetti-1775-1': {
		citation:
			'Zanetti, G. A. (1775). Nuova raccolta delle monete e zecche d’Italia, vol. 1 (“Riflessioni sulle cause dell’accrescimento di valuta del fiorino d’oro”). Bologna: Lelio dalla Volpe',
		url: 'https://archive.org/details/nuovaraccoltadel01zane',
		file: '.cache/books/zanetti-1775-1.pdf',
		offset: 34,
		// The table's rows as printed (p. 290: year, the ordinary florin's mark, its value in lire, soldi and denari
		// di piccioli, the total in denari), where the text layer garbles them. Each checked against the image.
		fixes: [
			['1322 \n1 \n1 1 \n3- 5- 7 787', '1322 1 3. 5. 7 787'],
			['1327 \n1 \n3. <5. 1 \n493 \n211 \n3. <5. 11 \n804', '1327 1 3. 6. 1 793 211 3. 6. 11 804'],
			['•331 j_l \n3-- 720', '1331 1 3. — — 720'],
			[
				'13 3 3 \n1 \n1 \n1 \n3. 1.— 732 \n2I4 \nJ \n! \n! \n3- 2.— 744',
				'1333 1 3. 1. — 732 214 3. 2. — 744'
			],
			['IJ \nco \nr \n11 f \n13. 8.— 8i6ì', '1352 1 3. 8. — 816'],
			['1353 \n11 \n3. 8. — 816', '1353 1 3. 8. — 816'],
			['1355 \n11 \n1 \n3.9.— 822', '1355 1 3. 9. — 822'],
			['1370 \n1 \n3 3 \n8211', '1370 1 3. 8. 3 821']
		]
	},
	'shaw-1895': {
		citation: 'Shaw, W. A. (1895). The history of currency, 1252 to 1894. Wilsons & Milne',
		url: 'https://archive.org/details/cu31924032520243',
		file: '.cache/books/shaw-1895.pdf',
		fixes: [
			['the  ItaHan  peninsula', 'the  Italian  peninsula'],
			// pp. 383 and 384, checked on the page images (R-128).
			['standard  of  Liibeck \nand', 'standard  of  Lübeck \nand'],
			[
				'Hamburg-Lubeck  treaty  by  Wismar  and \nLUneburg.',
				'Hamburg-Lübeck  treaty  by  Wismar  and \nLüneburg.'
			],
			// p. 385, checked on the page image (R-130).
			[
				'Liibeck  standard  (i  mark  fine=  34  marks)',
				'Lübeck standard (1 mark fine = 34 marks)'
			],
			// p. 388, checked on the page image (R-139).
			[
				'mostly  35-t  to  the  mark, \n2  1 1  carats  fine',
				'mostly  35⅙  to  the  mark, \n21⅔  carats  fine'
			],
			// p. 422, the row of 18 November 1641, checked on the page image (R-196).
			[
				"1641,  November  i i       26  10 \n0 \nLouis \nd'argent \nII        0 m \n60      0",
				"1641,  November  18       26  10  0  Louis  d'argent  11  0  8 11/12  60  0"
			]
		]
	},
	'cannan-1919-intro': {
		citation:
			'Cannan, E. (Ed.). (1919). The paper pound of 1797–1821: A reprint of the Bullion Report, introduction. P. S. King',
		url: 'https://archive.org/details/paperpoundof179700greauoft',
		file: '.cache/books/cannan-1919.pdf',
		ocrPages: [27],
		offset: 4
	},
	'cannan-1919-report': {
		citation:
			'Cannan, E. (Ed.). (1919). The paper pound of 1797–1821: A reprint of the Bullion Report. P. S. King',
		url: 'https://archive.org/details/paperpoundof179700greauoft',
		file: '.cache/books/cannan-1919.pdf',
		ocrPages: [3],
		offset: 54
	},
	'us-mint-ar-1912': {
		citation:
			'United States, Director of the Mint, Annual Report for the fiscal year ended June 30, 1912 (1913)',
		url: 'https://archive.org/details/annualreportofdi1913unit_e1p6',
		file: '.cache/books/us-mint-ar-1912.pdf',
		ocrPages: [290, 291],
		offset: 10
	},
	'us-mint-ar-1947': {
		citation:
			'United States, Director of the Mint, Annual Report for the fiscal year ended June 30, 1947',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1947_annual-report.pdf',
		file: '.cache/books/us-mint-ar-1947.pdf',
		ocrPages: [69],
		offset: 3
	},
	'us-mint-ar-1935': {
		citation:
			'United States, Director of the Mint, Annual Report for the fiscal year ended June 30, 1935',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1935_annual-report.pdf',
		file: '.cache/research/R-174/op2/mint35.pdf',
		offset: 4
	},
	'us-mint-ar-1950': {
		citation:
			'United States, Director of the Mint, Annual Report for the fiscal year ended June 30, 1950',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1950_annual-report.pdf',
		file: '.cache/books/us-mint-ar-1950.pdf',
		ocrPages: [72],
		offset: -2
	},
	'us-mint-ar-1961': {
		citation:
			'United States, Director of the Mint, Annual Report for the fiscal year ended June 30, 1961',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1961_annual-report.pdf',
		file: '.cache/books/us-mint-ar-1961.pdf',
		ocrPages: [37],
		offset: 6
	},
	// R-100: the IMF's annual reports, for par values and their changes, 1946–1972 (tables read from
	// the page images; the reports are © IMF, so the PDFs stay in .cache). Printed pages.
	'imf-ar-1947': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended June 30, 1947',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1947.pdf',
		file: '.cache/sources/ar1947.pdf',
		offset: 9,
		ocrPages: [74]
	},
	'imf-ar-1948': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1948',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1948.pdf',
		file: '.cache/sources/ar1948.pdf',
		offset: 13
	},
	'imf-ar-1949': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1949',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1949.pdf',
		file: '.cache/sources/ar1949.pdf',
		offset: 11
	},
	'imf-ar-1950': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1950',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1950.pdf',
		file: '.cache/sources/ar1950.pdf',
		offset: 13,
		ocrPages: [88, 89]
	},
	'imf-ar-1951': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1951',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1951.pdf',
		file: '.cache/sources/ar1951.pdf',
		offset: 11
	},
	'imf-ar-1952': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1952',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1952.pdf',
		file: '.cache/sources/ar1952.pdf',
		offset: 11
	},
	'imf-ar-1953': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1953',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1953.pdf',
		file: '.cache/sources/ar1953.pdf',
		offset: 11
	},
	'imf-ar-1954': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1954',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1954.pdf',
		file: '.cache/sources/ar1954.pdf',
		offset: 11
	},
	'imf-ar-1955': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1955',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1955.pdf',
		file: '.cache/sources/ar1955.pdf',
		offset: 11
	},
	'imf-ar-1956': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1956',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1956.pdf',
		file: '.cache/sources/ar1956.pdf',
		offset: 13
	},
	// 'imf-ar-1957' is defined below, with the R-024 sources.
	'imf-ar-1958': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1958',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1958.pdf',
		file: '.cache/sources/ar1958.pdf',
		offset: 11
	},
	'imf-ar-1959': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1959',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1959.pdf',
		file: '.cache/sources/ar1959.pdf',
		offset: 13
	},
	'imf-ar-1960': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1960',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1960.pdf',
		file: '.cache/sources/ar1960.pdf',
		offset: 13,
		ocrPages: [124]
	},
	'imf-ar-1961': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1961',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1961.pdf',
		file: '.cache/sources/ar1961.pdf',
		offset: 13
	},
	'imf-ar-1962': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1962',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1962.pdf',
		file: '.cache/sources/ar1962.pdf',
		offset: 15,
		ocrPages: [55, 56]
	},
	'imf-ar-1963': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1963',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1963.pdf',
		file: '.cache/sources/ar1963.pdf',
		offset: 19
	},
	'imf-ar-1964': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1964',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1964.pdf',
		file: '.cache/sources/ar1964.pdf',
		offset: 15
	},
	'imf-ar-1966': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1966',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1966.pdf',
		file: '.cache/sources/ar1966.pdf',
		offset: 15
	},
	'imf-ar-1967': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1967',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1967.pdf',
		file: '.cache/sources/ar1967.pdf',
		offset: 17,
		ocrPages: [130]
	},
	'imf-ar-1968': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1968',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1968.pdf',
		file: '.cache/sources/ar1968.pdf',
		offset: 15,
		ocrPages: [96]
	},
	'imf-ar-1969': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1969',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1969.pdf',
		file: '.cache/sources/ar1969.pdf',
		offset: 17
	},
	'imf-ar-1970': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1970',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1970.pdf',
		file: '.cache/sources/ar1970.pdf',
		offset: 17
	},
	'imf-ar-1971': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1971',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1971.pdf',
		file: '.cache/sources/ar1971.pdf',
		offset: 17
	},
	'imf-ar-1972': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1972',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1972.pdf',
		file: '.cache/sources/ar1972.pdf',
		offset: 13,
		ocrPages: [38, 62, 63, 64],
		fixes: [['kip 240 .00 .', 'kip 240.000']]
	},
	'imf-ar-1973': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1973',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1973.pdf',
		file: '.cache/sources/ar1973.pdf',
		offset: 13,
		ocrPages: [71]
	},
	'imf-ar-1974': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1974',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1974.pdf',
		file: '.cache/sources/ar1974.pdf',
		offset: 15
	},
	'imf-ar-1975': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1975',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1975.pdf',
		file: '.cache/sources/ar1975.pdf',
		offset: 15,
		ocrPages: [69]
	},
	'imf-ar-1976': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1976',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1976.pdf',
		file: '.cache/sources/ar1976.pdf',
		offset: 13,
		ocrPages: [71]
	},
	'imf-ar-1977': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1977',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1977.pdf',
		file: '.cache/sources/ar1977.pdf',
		offset: 13
	},
	'imf-ar-1978': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Board for the financial year ended April 30, 1978',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1978.pdf',
		file: '.cache/sources/ar1978.pdf',
		offset: 13
	},
	'imf-ar-1979': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Board for the financial year ended April 30, 1979',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1979.pdf',
		file: '.cache/sources/ar1979.pdf',
		offset: 15,
		ocrPages: [99]
	},
	'imf-ar-1980': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Board for the financial year ended April 30, 1980',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1980.pdf',
		file: '.cache/sources/ar1980.pdf',
		offset: 15
	},
	// Indochina's statistical yearbooks (R-013), two printed pages to a PDF page.
	'asi-1913-22': {
		citation:
			'Gouvernement général de l’Indochine (1927). Annuaire statistique de l’Indochine, 1913 à 1922. Hanoi',
		url: 'https://seadelt.net/Asset/Source/Document_ID-3_No-01.pdf',
		file: '.cache/books/asi-1913-22.pdf',
		offset: -72,
		ocrPages: [155]
	},
	'asi-1923-29': {
		citation:
			'Gouvernement général de l’Indochine (1931). Annuaire statistique de l’Indochine, 1923–1929. Hanoi',
		url: 'https://seadelt.net/Asset/Source/Document_ID-244_No-01.PDF',
		file: '.cache/books/asi-1923-29.pdf',
		offset: -103
	},
	'nrb-wp-3': {
		citation:
			'Maskay, N. M. (2007). A Study of the Trends in the Nepalese-Indian Currency Exchange Rate during the Period of 1932–1960. Nepal Rastra Bank, working paper 3',
		url: 'https://www.nrb.org.np/contents/uploads/2019/12/NRB_Working_Paper-NRB-WP-03-Aug_2007_A_Study_of_the_Trends_in_the_Nepalese-Indian_Currency_Exchange_Rate_during_the_Period_of_1932-1960-Nephil_Matangi_Maskay.pdf',
		file: '.cache/books/nrb-wp-3.pdf',
		offset: 3
	},
	'us-treasury-rates-1985': {
		citation:
			'US Department of the Treasury, Financial Management Service (1985). Treasury Reporting Rates of Exchange, lists and amendments of 1985 (pages of the PDF)',
		url: 'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-7eddaf4273a66e80b5be6d4909795a8e/pdf/GOVPUB-T63_100-7eddaf4273a66e80b5be6d4909795a8e.pdf',
		file: '.cache/books/us-treasury-rates-1985.pdf',
		offset: 0
	},
	'us-treasury-rates-1990': {
		citation:
			'US Department of the Treasury, Financial Management Service (1990). Treasury Reporting Rates of Exchange, lists and amendments of 1990 (pages of the PDF)',
		url: 'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-719640076e85ad2dbc3ce995fcb42b5f/pdf/GOVPUB-T63_100-719640076e85ad2dbc3ce995fcb42b5f.pdf',
		file: '.cache/books/us-treasury-rates-1990.pdf',
		offset: 0
	},
	'us-treasury-rates-1991': {
		citation:
			'US Department of the Treasury, Financial Management Service (1991). Treasury Reporting Rates of Exchange, lists and amendments of 1991 (pages of the PDF)',
		url: 'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-03122c2d85476df04b6b1b7d442bd942/pdf/GOVPUB-T63_100-03122c2d85476df04b6b1b7d442bd942.pdf',
		file: '.cache/books/us-treasury-rates-1991.pdf',
		offset: 0
	},
	// The riel after the BIS's series stops in August 1974 (R-107). No printed page numbers: the PDF's.
	'us-treasury-rates-1974': {
		citation:
			'US Department of the Treasury, Bureau of Government Financial Operations (1974). Treasury Reporting Rates of Exchange, lists and amendments of 1974 (pages of the PDF)',
		url: 'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c/pdf/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c.pdf',
		file: '.cache/books/us-treasury-rates-1974.pdf',
		offset: 0
	},
	'cia-mongolia-1956': {
		citation:
			'Central Intelligence Agency (1956). OCI Handbook: Mongolian People’s Republic, CIA-RDP79T01049A001600050001-8',
		url: 'https://www.cia.gov/readingroom/document/cia-rdp79t01049a001600050001-8',
		file: '.cache/books/cia-mongolia-1956.pdf',
		offset: 0
	},
	'mof-policy-1972': {
		citation:
			'Ministry of Finance, Japan, Policy Research Institute, Japanese fiscal and monetary policy, 1972–1990, ch. 1.3',
		url: 'https://www.mof.go.jp/english/pri/publication/policy_1972-1990/Chapter1-3.pdf',
		file: '.cache/sources/mof-policy-1972-ch1-3.pdf',
		offset: -69
	},
	'imf-areaer-1981': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1981',
		url: 'https://www.elibrary.imf.org/display/book/9781475546897/9781475546897.xml',
		file: '.cache/sources/areaer1981.pdf',
		offset: 9
	},
	'imf-areaer-1982': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1982',
		url: 'https://www.elibrary.imf.org/display/book/9781475550054/9781475550054.xml',
		file: '.cache/sources/areaer1982.pdf',
		offset: 9
	},
	'imf-areaer-1983': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1983',
		url: 'https://www.elibrary.imf.org/display/book/9781475550146/9781475550146.xml',
		file: '.cache/sources/areaer1983.pdf',
		offset: 11
	},
	// R-174: whose prices Monaco uses, and when Bermuda's index began.
	'imsee-mc-2026': {
		citation: 'IMSEE, Monaco en chiffres 2026 (annexes)',
		url: 'https://imsee.mc/en/publications/monaco-in-figures-2026',
		file: '.cache/books/imsee-mc-2026-annexes.pdf',
		offset: -248
	},
	'imsee-gdp-2025': {
		citation: 'IMSEE (Monaco Statistics), Gross Domestic Product 2025, November 2026',
		url: 'https://imsee.mc/en/thematics/economy/publications/gdp-reports',
		file: '.cache/books/imsee-gdp-2025.pdf',
		offset: 0
	},
	'bermuda-1959-60': {
		citation: 'Colonial Office, Bermuda: Report for the Years 1959 and 1960 (London: HMSO)',
		url: 'https://archive.org/details/report-bermuda-1959',
		file: '.cache/books/bermuda-reports-1959-1970.pdf',
		offset: 11
	},
	'bermuda-1946': {
		citation: 'Colonial Office, Annual Report on Bermuda for the Year 1946 (London: HMSO)',
		url: 'https://archive.org/details/colonial-report-bermuda-1946',
		file: '.cache/books/bermuda-reports-1946-1958.pdf',
		offset: 9
	},
	'bermuda-1947': {
		citation: 'Colonial Office, Annual Report on Bermuda for the Year 1947 (London: HMSO)',
		url: 'https://archive.org/details/colonial-report-bermuda-1946',
		file: '.cache/books/bermuda-reports-1946-1958.pdf',
		offset: 55
	},
	'may-1985': {
		citation:
			'May, E. (1985). Exchange Controls and Parallel Market Economies in Sub-Saharan Africa: Focus on Ghana. World Bank Staff Working Paper 711',
		url: 'https://documents1.worldbank.org/curated/en/377061468749381424/pdf/multi0page.pdf',
		file: '.cache/books/may-1985.pdf',
		offset: 14
	},
	'stryker-1990': {
		citation:
			'Stryker, J. D. (1990). Trade, Exchange Rate, and Agricultural Pricing Policies in Ghana. World Bank Comparative Studies',
		url: 'https://documents1.worldbank.org/curated/en/796831468749710093/pdf/multi-page.pdf',
		file: '.cache/books/stryker-1990.pdf',
		offset: 14
	},
	'maletta-2002': {
		citation:
			'Maletta, H. (2002). Wages of War, Wages of Peace: Food prices and unskilled labour pay in Afghanistan, 1996–2002. FAO',
		url: 'https://ageconsearch.umn.edu/record/289100/files/a-ae033t.pdf',
		file: '.cache/research/R-174/op2/fao1.pdf',
		offset: 2
	},
	'cbl-ar-2025': {
		citation: 'Central Bank of Liberia (2026). Annual Report 2025',
		url: 'https://cbl.org.lr/sites/default/files/documents/CENTRAL%20BANK%20OF%20LIBERIA%20ANNUAL%20REPORT%202025.pdf',
		file: '.cache/research/R-174/op2/lr25.pdf',
		offset: 14
	},
	'buxton-1926': {
		citation: 'Buxton, H. (1926). Trans-Caucasia. London: The Faith Press',
		url: 'https://archive.org/details/transcaucasia00buxtuoft',
		// No offset: unnumbered plates shift it, by 22 at p. 38 and 30 at p. 79.
		file: '.cache/books/buxton-1926.pdf'
	},
	// Afghanistan's bazaar rates (R-174): the tables have no page numbers, so pages are the PDF's.
	'wb-afghanistan-1963': {
		citation: 'World Bank (1963). Afghanistan: The development prospects (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/270251467989969662/pdf/multi0page.pdf',
		file: '.cache/research/R-174/af/af63.pdf',
		offset: 0
	},
	'wb-afghanistan-1967': {
		citation: 'World Bank (1967). Economic development program of Afghanistan (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/540181467995632715/pdf/multi0page.pdf',
		file: '.cache/research/R-174/af/af67.pdf',
		offset: 0
	},
	'wb-afghanistan-1969': {
		citation:
			'World Bank (1969). Current economic position and prospects of Afghanistan (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/325641468184761990/pdf/multi0page.pdf',
		file: '.cache/research/R-174/af/af69.pdf',
		offset: 0
	},
	'wb-afghanistan-1971': {
		citation:
			'World Bank (1971). Current economic position and prospects of Afghanistan (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/888281467994629554/pdf/multi0page.pdf',
		file: '.cache/research/R-174/af/af71.pdf',
		offset: 0
	},
	'wb-afghanistan-1976': {
		citation: 'World Bank (1976). Afghanistan: Economic memorandum (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/593491467990981099/pdf/multi0page.pdf',
		file: '.cache/research/R-174/af/af76.pdf',
		offset: 0
	},
	'wb-afghanistan-1978': {
		citation: 'World Bank (1978). Afghanistan: The journey to economic development, volume 2',
		url: 'https://documents.worldbank.org/curated/en/533081467996721391/pdf/multi-page.pdf',
		file: '.cache/research/R-174/af/af78.pdf',
		offset: 6
	},
	'wb-egypt-1977': {
		citation:
			'World Bank (1977). Arab Republic of Egypt: Economic report 1624-EGT (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/260081468248085882/pdf/multi-page.pdf',
		file: '.cache/research/R-174/eg/eg77.pdf',
		offset: 0
	},
	'wb-sri-lanka-1978': {
		citation: 'World Bank (1978). Sri Lanka: Development issues and prospects (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/590361468308384082/pdf/multi0page.pdf',
		file: '.cache/research/R-174/lk/lk78.pdf',
		offset: 0
	},
	'wb-sri-lanka-1975': {
		citation:
			'World Bank (1975). Sri Lanka: Recent economic developments and current prospects (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/529171468308383784/pdf/multi0page.pdf',
		file: '.cache/research/R-174/lk/lk75.pdf',
		offset: 0
	},
	'wb-ceylon-1970': {
		citation:
			'World Bank (1970). Ceylon: Current economic position and prospects, volume 1 (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/685771468115458836/pdf/multi0page.pdf',
		file: '.cache/research/R-174/lk/lk70.pdf',
		offset: 0
	},
	'wb-jamaica-1978': {
		citation: 'World Bank (1978). Jamaica: Economic memorandum (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/581551468284646956/pdf/multi0page.pdf',
		file: '.cache/research/R-174/jm/jm1.pdf',
		offset: 0
	},
	'wb-guinea-1977': {
		citation: 'World Bank (1977). Guinea: Medium term macro-economic framework (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/307391676071393207/pdf/Guinea-Medium-Term-Macro-Econonic-Framework-Special-Study.pdf',
		file: '.cache/research/R-174/lk/gn77.pdf',
		offset: 0
	},
	// R-193: months for periods of high inflation that had only years.
	'wb-kgz-1995': {
		citation:
			'World Bank (1995). Kyrgyz Republic: Economic report, Report No. 14643-KG (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/370441676269167102/pdf/Kyrgyz-Republic-Economic-Report.pdf',
		file: '.cache/books/wb-kgz-1995.pdf',
		offset: 0
	},
	'wb-moz-cem-1990': {
		citation: 'World Bank (1990). Mozambique: Country Economic Memorandum, main report',
		url: 'https://documents.worldbank.org/curated/en/522231584653155851/pdf/Mozambique-Country-Economic-Memorandum-Main-Report.pdf',
		file: '.cache/books/wb-moz-cem-1990.pdf',
		offset: 14
	},
	'wb-khm-1999': {
		citation: 'World Bank (1999). Cambodia: Public expenditure review, volume 2',
		url: 'https://documents.worldbank.org/curated/en/857481468020056187/pdf/multi-page.pdf',
		file: '.cache/books/wb-khm-1999.pdf',
		offset: 8
	},
	'wb-fsu-handbook-1994': {
		citation: 'World Bank (1994). Statistical Handbook 1994: States of the Former USSR',
		url: 'https://documents.worldbank.org/curated/en/839471468774310020/pdf/multi-page.pdf',
		file: '.cache/books/wb-fsu-handbook-1994.pdf',
		offset: 20
	},
	'wb-sle-1993': {
		citation:
			'World Bank (1993). Sierra Leone: Policies for sustained economic growth and poverty alleviation, Report No. 11371-SL (page of the PDF)',
		url: 'https://documents.worldbank.org/curated/en/977601468113353742/pdf/multi0page.pdf',
		file: '.cache/books/wb-sle-1993.pdf',
		offset: 0
	},
	'wb-vnm-1990': {
		citation:
			'World Bank (1990). Vietnam: Stabilization and structural reforms, Report No. 8249-VN',
		url: 'https://documents.worldbank.org/curated/en/453021468143044423/pdf/multi0page.pdf',
		file: '.cache/books/wb-vnm-1990.pdf',
		offset: 21
	},
	'un-mbs-1948-02': {
		citation: 'United Nations, Monthly Bulletin of Statistics, February 1948',
		url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1948-02_2_2',
		file: '.cache/books/un-mbs-1948-02.pdf',
		offset: 6
	},
	'un-mbs-1948-09': {
		citation: 'United Nations, Monthly Bulletin of Statistics, September 1948',
		url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1948-09_2_9',
		file: '.cache/books/un-mbs-1948-09.pdf',
		offset: 10
	},
	'un-mbs-1953-12': {
		citation: 'United Nations, Monthly Bulletin of Statistics, December 1953',
		url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1953-12_7_12',
		file: '.cache/books/un-mbs-1953-12.pdf',
		offset: 26
	},
	'lon-mbs-1944-02': {
		citation: 'League of Nations, Monthly Bulletin of Statistics, February 1944 (page of the PDF)',
		url: 'https://archive.org/details/united-nations-statistical-office-monthly-bulletin_1944-02_25_2',
		file: '.cache/books/lon-mbs-1944-02.pdf',
		offset: 0
	},
	'terzi-2023': {
		citation:
			'Terzi, A. (2023). Mütareke Dönemi İstanbul’unda İktisâdi Düzenlemeler. In Millî Mücadele’nin Yerel Tarihi 1918–1923. Ankara: Türkiye Bilimler Akademisi',
		url: 'https://www.tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-73-3_ch06.pdf',
		file: '.cache/books/tuba-978-625-8352-73-3-ch06.pdf',
		offset: -292
	},
	'wb-fsu-handbook-1995': {
		citation: 'World Bank (1995). Statistical Handbook 1995: States of the Former USSR',
		url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/271611468757191932',
		file: '.cache/books/wb-fsu-handbook-1995.pdf',
		offset: 22
	},
	'imf-wp-1999-65': {
		citation:
			'Wang, J.-Y. (1999). The Georgian Hyperinflation and Stabilization. IMF Working Paper 99/65',
		url: 'https://www.elibrary.imf.org/view/journals/001/1999/065/article-A001-en.xml',
		file: '.cache/research/R-174/ge2/wp9965.pdf',
		offset: 1
	},
	'klovland-2013': {
		citation:
			'Klovland, J. T. (2013). Contributions to a history of prices in Norway: Monthly price indices, 1777–1920. Norges Bank Working Paper 2013/23',
		url: 'https://www.norges-bank.no/contentassets/1b97b1aef77f49fd966608232b2d1274/norges_bank_working_paper_2013_23.pdf',
		file: '.cache/books/klovland-2013.pdf',
		offset: 3
	},
	'batson-1974': {
		citation:
			'Batson, B. A. (1974). The fall of the Phibun government, 1944. Journal of the Siam Society 62(2)',
		url: 'https://thesiamsociety.org/wp-content/uploads/1974/03/JSS_062_2e_Batson_FallOfPhibunGovernment1944.pdf',
		file: '.cache/books/batson-1974.pdf',
		offset: -88
	},
	'bancaditalia-1945': {
		citation:
			'Banca d’Italia (1946). Adunanza generale ordinaria dei partecipanti tenuta in Roma il giorno 29 marzo 1946: anno 1945. Roma',
		url: 'https://www.bancaditalia.it/pubblicazioni/relazione-annuale/1945/rel1945_tot.pdf',
		file: '.cache/books/bancaditalia-1945.pdf',
		offset: 1
	},
	'skig-27': {
		citation:
			'United States Army Military Government in Korea, National Economic Board (1947). South Korean Interim Government Activities, No. 27, December 1947',
		url: 'https://archive.org/details/south-korean-interim-government-activities-no-27-1947-12',
		file: '.cache/books/skig-27.pdf',
		offset: 7
	},
	'edvinsson-2010-vol1': {
		citation:
			'Bohlin, J. (2010). “From appreciation to depreciation – the exchange rate of the Swedish krona, 1913–2008”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden, vol. 1). Stockholm: Ekerlids and Sveriges Riksbank',
		url: 'https://www.historia.se/Riksbanken__nat_upplaga.pdf',
		file: '.cache/books/edvinsson-2010-vol1.pdf',
		offset: 0
	},
	'klovland-2004': {
		citation:
			'Klovland, J. T. (2004). Historical exchange rate data 1819–2003. In Historical Monetary Statistics for Norway 1819–2003 (Norges Bank Occasional Papers 35), chapter 7',
		url: 'https://www.norges-bank.no/globalassets/upload/hms/pdf/hmsi_chapter7.pdf',
		file: '.cache/research/R-174/gap3/no7.pdf',
		offset: -288
	},
	'skrabo-2010': {
		citation: 'Škrabo, I. (2010). Posljednje novčanice SFR Jugoslavije. Numizmatičke vijesti 63',
		url: 'https://hrcak.srce.hr/file/344665',
		file: '.cache/research/R-174/gap3/hrcak.pdf',
		offset: -162
	},
	'cribb-1981': {
		citation:
			'Cribb, R. (1981). Political Dimensions of the Currency Question, 1945–1947. Indonesia 31',
		url: 'https://hdl.handle.net/1813/53717',
		file: '.cache/research/R-174/gap3/cribb1981.pdf',
		offset: -112
	},
	'wb-fsu-handbook-1996': {
		citation: 'World Bank (1996). Statistical Handbook 1996: States of the Former USSR',
		url: 'https://documents1.worldbank.org/curated/en/849321468753273923/pdf/multi0page.pdf',
		file: '.cache/research/R-174/ge2/sh96.pdf',
		offset: 18
	},
	'mc-projet-loi-777': {
		citation:
			'Gouvernement de Monaco, Projet de loi no. 777 modifiant la loi no. 739 du 16 mars 1963 sur le salaire, 2004',
		url: 'https://legimonaco.mc/projet/777/res/PL777_Projet-de-loi.pdf',
		file: '.cache/books/mc-projet-loi-777.pdf',
		offset: 0
	},
	'jebuni-oduro-tutu-1994': {
		citation:
			'Jebuni, C. D., Oduro, A. D. & Tutu, K. A. (1994). Trade, Payments Liberalization and Economic Performance in Ghana. AERC Research Paper 27',
		url: 'https://publication.aercafricalibrary.org/server/api/core/bitstreams/8f0103a0-fbac-472c-b9d5-c5970bfc616e/content',
		file: '.cache/books/jebuni-oduro-tutu-1994.pdf',
		offset: 10
	},
	'pinto-1985': {
		citation:
			'Pinto, B. (1985). Fiscal Deficits, Inflationary Expectations and Parallel Exchange Markets in Ghana. World Bank CPD Discussion Paper 1985-56',
		url: 'https://documents1.worldbank.org/curated/en/382921492044661333/pdf/CPD8556000Fisc0arism0in0the0tropics.pdf',
		file: '.cache/books/pinto-1985.pdf',
		offset: 4
	},
	'bm-cpi-2016': {
		citation:
			'Government of Bermuda, Department of Statistics (2016). Understanding the Consumer Price Index',
		url: 'https://www.gov.bm/consumer-price-index',
		file: '.cache/books/bm-understanding-cpi-2016.pdf',
		offset: 0
	},
	'imf-areaer-1984': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1984',
		url: 'https://www.elibrary.imf.org/display/book/9781475550191/9781475550191.xml',
		file: '.cache/sources/areaer1984.pdf',
		offset: 11
	},
	'imf-areaer-1985': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1985',
		url: 'https://www.elibrary.imf.org/display/book/9781616352011/9781616352011.xml',
		file: '.cache/sources/areaer1985.pdf',
		offset: 11
	},
	'imf-areaer-1986': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1986',
		url: 'https://www.elibrary.imf.org/display/book/9781616352004/9781616352004.xml',
		file: '.cache/sources/areaer1986.pdf',
		offset: 11
	},
	// R-111. Read from the copy on the bank's site; it states no terms of use (the user accepted shipping it, named).
	'cbi-bulletin-2003': {
		citation: 'Central Bank of Iraq, Annual Bulletin 2003, table 18 (pages of the PDF)',
		url: 'https://cbi.iq/static/uploads/up/file-176942374693166.pdf',
		file: '.cache/books/cbi-bulletin-2003.pdf',
		offset: 0
	},
	'imf-areaer-1987': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1987',
		url: 'https://www.elibrary.imf.org/display/book/9780939934973/9780939934973.xml',
		file: '.cache/sources/areaer1987.pdf',
		offset: 11
	},
	'imf-areaer-1988': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1988',
		url: 'https://www.elibrary.imf.org/display/book/9781451942262/9781451942262.xml',
		file: '.cache/sources/areaer1988.pdf',
		offset: 13
	},
	'imf-areaer-1989': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1989',
		url: 'https://www.elibrary.imf.org/display/book/9781451942323/9781451942323.xml',
		file: '.cache/sources/areaer1989.pdf',
		offset: 9
	},
	'imf-areaer-1990': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1990',
		url: 'https://www.elibrary.imf.org/display/book/9781451942392/9781451942392.xml',
		file: '.cache/sources/areaer1990.pdf',
		offset: 9
	},
	'imf-areaer-1991': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1991',
		url: 'https://www.elibrary.imf.org/display/book/9781451942446/9781451942446.xml',
		file: '.cache/sources/areaer1991.pdf',
		offset: 9
	},
	'imf-areaer-1992': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1992',
		url: 'https://www.elibrary.imf.org/display/book/9781451942491/9781451942491.xml',
		file: '.cache/sources/areaer1992.pdf',
		offset: 9
	},
	'imf-areaer-1993': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1993',
		url: 'https://www.elibrary.imf.org/display/book/9781451942545/9781451942545.xml',
		file: '.cache/sources/areaer1993.pdf',
		offset: 9
	},
	'imf-areaer-1994': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1994',
		url: 'https://www.elibrary.imf.org/display/book/9781451942606/9781451942606.xml',
		file: '.cache/sources/areaer1994.pdf',
		offset: 9
	},
	'imf-areaer-1995': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1995',
		url: 'https://www.elibrary.imf.org/display/book/9781451942651/9781451942651.xml',
		file: '.cache/sources/areaer1995.pdf',
		offset: 9
	},
	'imf-areaer-1996': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1996',
		url: 'https://www.elibrary.imf.org/display/book/9781451942712/9781451942712.xml',
		file: '.cache/sources/areaer1996.pdf',
		offset: 11
	},
	'imf-areaer-1997': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1997',
		url: 'https://www.elibrary.imf.org/display/book/9781557756664/9781557756664.xml',
		file: '.cache/sources/areaer1997.pdf',
		offset: 13
	},
	'imf-areaer-1998': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1998',
		url: 'https://www.elibrary.imf.org/display/book/9781557757449/9781557757449.xml',
		file: '.cache/sources/areaer1998.pdf',
		offset: 13
	},
	'imf-areaer-1999': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 1999',
		url: 'https://www.elibrary.imf.org/display/book/9781451942804/9781451942804.xml',
		file: '.cache/sources/areaer1999.pdf',
		offset: 13
	},
	// R-117 regional BOOKS: documents on single changes of rate. Quoted only.
	'banrep-banda-cambiaria': {
		citation: 'Banco de la República (Colombia), Banda cambiaria',
		url: 'https://www.banrep.gov.co/es/print/pdf/node/53726',
		file: '.cache/books/banrep-banda-cambiaria.pdf',
		offset: 0
	},
	'bcb-np42-2011': {
		citation: 'Banco Central de Bolivia, Nota de prensa NP 42/2011, 1 November 2011',
		url: 'https://www.bcb.gob.bo/webdocs/10_notas_prensa/np42-%20Tipo%20de%20Cambio-1-nov-11_1.pdf',
		file: '.cache/books/bcb-np42-2011.pdf',
		offset: 0
	},
	'bcb-tco-2026': {
		citation: 'Banco Central de Bolivia, press conference presentation, 30 July 2026',
		url: 'https://www.bcb.gob.bo/webdocs/conf-prensa/archivos/PP%20CONFERENCIA%2030%20JULIO.pdf',
		file: '.cache/books/bcb-tco-2026.pdf',
		offset: 0
	},
	'cbar-annual-2015': {
		citation: 'Central Bank of the Republic of Azerbaijan, Annual Report 2015',
		url: 'https://uploads.cbar.az/assets/23ed9ba2935758150b5ac03f2.pdf',
		file: '.cache/books/cbar-annual-2015.pdf',
		offset: 0
	},
	'cbi-declaration-2001': {
		citation:
			'Central Bank of Iceland, Declaration on inflation target and a change in the exchange rate policy, 27 March 2001',
		url: 'https://cb.is/library/monetary-policy/monetary-policy-committee/Declaration%20inflation.pdf',
		file: '.cache/books/cbi-declaration-2001.pdf',
		offset: 0
	},
	'cbn-communique-98': {
		citation:
			'Central Bank of Nigeria, Communiqué No. 98 of the Monetary Policy Committee, November 2014',
		url: 'https://www.cbn.gov.ng/Out/2014/CCD/Communique%2098%20of%20November%202014%20Final.pdf',
		file: '.cache/books/cbn-communique-98.pdf',
		offset: 0
	},
	'cbrt-ar-2001': {
		citation: 'Central Bank of the Republic of Turkey, Annual Report 2001',
		url: 'https://tcmb.gov.tr/wps/wcm/connect/4e54e67b-88e4-4d2a-b23d-7530762577c2/2001AR.pdf?MOD=AJPERES',
		file: '.cache/books/cbrt-ar-2001.pdf',
		offset: 16
	},
	'cbvs-jaarrekening-2018': {
		citation: 'Centrale Bank van Suriname, Jaarrekening 2018 (events after the balance sheet date)',
		url: 'https://gov.sr/wp-content/uploads/2022/11/Centrale-Bank-van-Suriname-CBvS-Jaarrekening-2018.pdf',
		file: '.cache/books/cbvs-jaarrekening-2018.pdf',
		offset: 16
	},
	'cbvs-jaarverslag-2015': {
		citation: 'Centrale Bank van Suriname, Jaarverslag 2015',
		url: 'https://gov.sr/wp-content/uploads/2022/11/Centrale-Bank-van-Suriname-CBvS-Jaarrekening-2015.pdf',
		file: '.cache/books/cbvs-jaarverslag-2015.pdf',
		offset: 14
	},
	'cepal-bp-2023-cub': {
		citation: 'CEPAL, Balance Preliminar de las Economías de América Latina y el Caribe 2023, Cuba',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/bbf882f0-8bb0-4b21-b051-34c664264876/content',
		file: '.cache/books/cepal-bp-2023-cub.pdf',
		offset: 0
	},
	'cepal-bp-2025-cub': {
		citation: 'CEPAL, Balance Preliminar de las Economías de América Latina y el Caribe 2025, Cuba',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/cc6082da-1651-4123-b7ac-6181cc2d8b78/content',
		file: '.cache/books/cepal-bp-2025-cub.pdf',
		offset: 0
	},
	'cepal-ee-2025-cub': {
		citation: 'CEPAL, Estudio Económico de América Latina y el Caribe 2025, Cuba',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/164cb65e-0bff-4247-a896-898650d262d9/content',
		file: '.cache/books/cepal-ee-2025-cub.pdf',
		offset: 0
	},
	'cepal-bp-2024-cub': {
		citation: 'CEPAL, Balance Preliminar de las Economías de América Latina y el Caribe 2024, Cuba',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/cfe74133-4b1f-4878-964e-e7e2630ec59c/content',
		file: '.cache/books/cepal-bp-2024-cub.pdf',
		offset: 0
	},
	'cepal-ee-2007-cri': {
		citation: 'CEPAL, Estudio Económico de América Latina y el Caribe 2006-2007, Costa Rica',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/2d7eabbb-1fa1-4ced-919a-af64f5786283/content',
		file: '.cache/books/cepal-ee-2007-cri.pdf',
		offset: 0
	},
	'ec-convergence-2000': {
		citation: 'European Commission, Convergence Report 2000',
		url: 'https://ec.europa.eu/economy_finance/publications/pages/publication7499_en.pdf',
		file: '.cache/books/ec-convergence-2000.pdf',
		offset: 1
	},
	'ecb-mb-2005-05': {
		citation: 'European Central Bank, Monthly Bulletin, May 2005, Box 8',
		url: 'https://www.ecb.europa.eu/pub/pdf/other/mb200505_focus08.en.pdf',
		file: '.cache/books/ecb-mb-2005-05.pdf',
		offset: 0
	},
	'eclac-prelim-2015-cri': {
		citation:
			'ECLAC, Preliminary Overview of the Economies of Latin America and the Caribbean 2015, Costa Rica',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/2e512b67-19c6-46f5-b39a-dd82b641dc38/content',
		file: '.cache/books/eclac-prelim-2015-cri.pdf',
		offset: 0
	},
	'imf-angola-2018': {
		citation: 'International Monetary Fund, Angola, 2018, Country Report No. 18/156',
		url: 'https://www.imf.org/-/media/files/publications/cr/2018/cr18156.pdf',
		file: '.cache/books/imf-angola-2018.pdf',
		offset: 4
	},
	'imf-areaer-2016': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 2016 (overview)',
		url: 'https://www.imf.org/-/media/files/publications/areaer/areaer_2016_overview.pdf',
		file: '.cache/books/imf-areaer-2016.pdf',
		offset: 11
	},
	'imf-areaer-2017': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 2017 (overview)',
		url: 'https://www.imf.org/-/media/files/publications/areaer/areaer-2017-overview.pdf',
		file: '.cache/books/imf-areaer-2017.pdf',
		offset: 9
	},
	'imf-burundi-2002': {
		citation: 'International Monetary Fund, Burundi, 2002, Country Report No. 02/242',
		url: 'https://www.imf.org/external/pubs/ft/scr/2002/cr02242.pdf',
		file: '.cache/books/imf-burundi-2002.pdf',
		offset: 1
	},
	'imf-burundi-2023': {
		citation: 'International Monetary Fund, Burundi, 2023, Country Report No. 23/270',
		url: 'https://www.imf.org/-/media/files/publications/cr/2023/english/1bdiea2023001.pdf',
		file: '.cache/books/imf-burundi-2023.pdf',
		offset: 6
	},
	'imf-congo-dr-2001': {
		citation:
			'International Monetary Fund, Democratic Republic of the Congo, 2001, Country Report No. 01/123',
		url: 'https://www.imf.org/external/pubs/ft/scr/2001/cr01123.pdf',
		file: '.cache/books/imf-congo-dr-2001.pdf',
		offset: 1
	},
	'imf-cr-00-29': {
		citation:
			'IMF, Republic of Kazakhstan: Selected Issues and Statistical Appendix, Staff Country Report No. 00/29, March 2000',
		url: 'https://www.imf.org/external/pubs/ft/scr/2000/cr0029.pdf',
		file: '.cache/books/imf-cr-00-29.pdf',
		offset: 0
	},
	'imf-cr-01-7': {
		citation:
			'International Monetary Fund, Federal Republic of Yugoslavia, Country Report No. 01/7 (January 2001)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2001/cr0107.pdf',
		file: '.cache/books/imf-cr-01-7.pdf',
		offset: 0
	},
	'imf-cr-02-211': {
		citation: 'IMF, Islamic Republic of Iran, Country Report No. 02/211, 2002',
		url: 'https://www.imf.org/external/pubs/ft/scr/2002/cr02211.pdf',
		file: '.cache/books/imf-cr-02-211.pdf',
		offset: 0
	},
	'imf-cr-03-205': {
		citation: 'IMF, Bangladesh, Country Report No. 03/205, 2003',
		url: 'https://www.imf.org/external/pubs/ft/scr/2003/cr03205.pdf',
		file: '.cache/books/imf-cr-03-205.pdf',
		offset: 0
	},
	'imf-cr-04-202': {
		citation:
			'International Monetary Fund, Serbia and Montenegro, Country Report No. 04/202 (July 2004)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2004/cr04202.pdf',
		file: '.cache/books/imf-cr-04-202.pdf',
		offset: 2
	},
	'imf-cr-05-15': {
		citation: 'International Monetary Fund, Ukraine, Country Report No. 05/15 (January 2005)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2005/cr0515.pdf',
		file: '.cache/books/imf-cr-05-15.pdf',
		offset: 1
	},
	'imf-cr-05-213': {
		citation: 'International Monetary Fund, Hungary, Country Report No. 05/213 (June 2005)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2005/cr05213.pdf',
		file: '.cache/books/imf-cr-05-213.pdf',
		offset: 2
	},
	'imf-cr-09-140': {
		citation: 'IMF, Republic of Armenia, Country Report No. 09/140, 2009',
		url: 'https://www.imf.org/external/pubs/ft/scr/2009/cr09140.pdf',
		file: '.cache/books/imf-cr-09-140.pdf',
		offset: 0
	},
	'imf-cr-09-260': {
		citation:
			'International Monetary Fund, Republic of Belarus, Country Report No. 09/260 (August 2009)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2009/cr09260.pdf',
		file: '.cache/books/imf-cr-09-260.pdf',
		offset: 2
	},
	'imf-cr-09-300': {
		citation:
			'International Monetary Fund, Republic of Kazakhstan, Country Report No. 09/300 (2009)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2009/cr09300.pdf',
		file: '.cache/books/imf-cr-09-300.pdf',
		offset: 0
	},
	'imf-cr-15-136': {
		citation:
			'International Monetary Fund, Republic of Belarus, Country Report No. 15/136 (May 2015)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2015/cr15136.pdf',
		file: '.cache/books/imf-cr-15-136.pdf',
		offset: 5
	},
	'imf-cr-15-69': {
		citation: 'International Monetary Fund, Ukraine, Country Report No. 15/69 (March 2015)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2015/cr1569.pdf',
		file: '.cache/books/imf-cr-15-69.pdf',
		offset: 1
	},
	'imf-egypt-2005': {
		citation:
			'International Monetary Fund, Arab Republic of Egypt: 2005 Article IV Consultation, Country Report No. 05/177',
		url: 'https://www.imf.org/external/pubs/ft/scr/2005/cr05177.pdf',
		file: '.cache/books/imf-egypt-2005.pdf',
		offset: 2
	},
	'imf-egypt-2017': {
		citation: 'International Monetary Fund, Arab Republic of Egypt, 2017, Country Report No. 17/17',
		url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1717.pdf',
		file: '.cache/books/imf-egypt-2017.pdf',
		offset: 6
	},
	'imf-egypt-2023': {
		citation: 'International Monetary Fund, Arab Republic of Egypt, 2023, Country Report No. 23/2',
		url: 'https://www.imf.org/-/media/files/publications/cr/2023/english/1egyea2023001.pdf',
		file: '.cache/books/imf-egypt-2023.pdf',
		offset: 3
	},
	'imf-egypt-2024': {
		citation: 'International Monetary Fund, Arab Republic of Egypt, 2024, Country Report No. 24/98',
		url: 'https://www.imf.org/-/media/files/publications/cr/2024/english/1egyea2024001.pdf',
		file: '.cache/books/imf-egypt-2024.pdf',
		offset: 4
	},
	'imf-eritrea-2003': {
		citation:
			'International Monetary Fund, Eritrea: Selected Issues and Statistical Appendix, 2003, Country Report No. 03/166',
		url: 'https://www.imf.org/external/pubs/ft/scr/2003/cr03166.pdf',
		file: '.cache/books/imf-eritrea-2003.pdf',
		offset: 1
	},
	'imf-ethiopia-2010': {
		citation:
			'International Monetary Fund, The Federal Democratic Republic of Ethiopia, 2010, Country Report No. 10/339',
		url: 'https://www.imf.org/external/pubs/ft/scr/2010/cr10339.pdf',
		file: '.cache/books/imf-ethiopia-2010.pdf',
		offset: 1
	},
	'imf-ethiopia-2018': {
		citation:
			'International Monetary Fund, The Federal Democratic Republic of Ethiopia, 2018, Country Report No. 18/18',
		url: 'https://www.imf.org/-/media/files/publications/cr/2018/cr1818.pdf',
		file: '.cache/books/imf-ethiopia-2018.pdf',
		offset: 0
	},
	'imf-gambia-2015': {
		citation:
			'International Monetary Fund, The Gambia: 2015 Article IV Consultation, Country Report No. 15/272',
		url: 'https://www.imf.org/external/pubs/ft/scr/2015/cr15272.pdf',
		file: '.cache/books/imf-gambia-2015.pdf',
		offset: 4
	},
	'imf-guinea-2006': {
		citation:
			'International Monetary Fund, Guinea: 2005 Article IV Consultation, Country Report No. 06/37',
		url: 'https://www.imf.org/external/pubs/ft/scr/2006/cr0637.pdf',
		file: '.cache/books/imf-guinea-2006.pdf',
		offset: 0
	},
	'imf-malawi-2023': {
		citation: 'International Monetary Fund, Malawi, 2023, Country Report No. 23/375',
		url: 'https://www.imf.org/-/media/files/publications/cr/2023/english/1mwiea2023002.pdf',
		file: '.cache/books/imf-malawi-2023.pdf',
		offset: 0
	},
	'imf-mdv-2001': {
		citation: 'IMF, Maldives: Staff Report for the 2001 Article IV Consultation',
		url: 'https://www.imf.org/-/media/files/publications/cr/2019/1mdvea2019004.pdf',
		file: '.cache/books/imf-mdv-2001.pdf',
		offset: 0
	},
	'imf-nigeria-2016': {
		citation:
			'International Monetary Fund, Nigeria: 2016 Article IV Consultation, Country Report No. 16/101',
		url: 'https://www.imf.org/external/pubs/ft/scr/2016/cr16101.pdf',
		file: '.cache/books/imf-nigeria-2016.pdf',
		offset: 5
	},
	'imf-nigeria-2021': {
		citation:
			'International Monetary Fund, Nigeria: 2020 Article IV Consultation, Country Report No. 21/33',
		url: 'https://www.imf.org/-/media/files/publications/cr/2021/english/1ngaea2021001.pdf',
		file: '.cache/books/imf-nigeria-2021.pdf',
		offset: 4
	},
	'imf-op-256': {
		citation:
			'International Monetary Fund, Moving to Greater Exchange Rate Flexibility (Occasional Paper 256, 2007), Table 8',
		url: 'https://www.imf.org/external/pubs/ft/op/256/op256.pdf',
		file: '.cache/books/imf-op-256.pdf',
		offset: 9
	},
	'imf-sao-tome-2010': {
		citation: 'International Monetary Fund, São Tomé and Príncipe, 2010, Country Report No. 10/100',
		url: 'https://www.imf.org/external/pubs/ft/scr/2010/cr10100.pdf',
		file: '.cache/books/imf-sao-tome-2010.pdf',
		offset: 1
	},
	'imf-seychelles-2008': {
		citation:
			'International Monetary Fund, Seychelles: 2008 Article IV Consultation, Country Report No. 08/365',
		url: 'https://www.imf.org/external/pubs/ft/scr/2008/cr08365.pdf',
		file: '.cache/books/imf-seychelles-2008.pdf',
		offset: 0
	},
	'imf-south-sudan-2017': {
		citation: 'International Monetary Fund, South Sudan, 2017, Country Report No. 17/73',
		url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1773.pdf',
		file: '.cache/books/imf-south-sudan-2017.pdf',
		offset: 0
	},
	'imf-sudan-2012': {
		citation:
			'International Monetary Fund, Sudan: 2012 Article IV Consultation, Country Report No. 12/298',
		url: 'https://www.imf.org/external/pubs/ft/scr/2012/cr12298.pdf',
		file: '.cache/books/imf-sudan-2012.pdf',
		offset: 1
	},
	'imf-sudan-2020': {
		citation: 'International Monetary Fund, Sudan, 2020, Country Report No. 20/72',
		url: 'https://www.imf.org/-/media/files/publications/cr/2020/english/1sdnea2020001.pdf',
		file: '.cache/books/imf-sudan-2020.pdf',
		offset: 4
	},
	'imf-wp-05-128': {
		citation:
			'International Monetary Fund, Too Much of a Good Thing? Credit Booms in Transition Economies (Working Paper WP/05/128, 2005)',
		url: 'https://www.imf.org/external/pubs/ft/wp/2005/wp05128.pdf',
		file: '.cache/books/imf-wp-05-128.pdf',
		offset: 1
	},
	'imf-zimbabwe-2025': {
		citation: 'International Monetary Fund, Zimbabwe, 2025, Country Report No. 25/282',
		url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1zweea2025001-source-pdf.pdf',
		file: '.cache/books/imf-zimbabwe-2025.pdf',
		offset: 5
	},
	'kase-weekly-2009-02-11': {
		citation: 'Kazakhstan Stock Exchange, weekly bond market report, 5 to 11 February 2009',
		url: 'https://KASE.KZ/files/weekly_reports/en/2009/nbfr02050211.pdf',
		file: '.cache/books/kase-weekly-2009-02-11.pdf',
		offset: 0
	},
	'massoud-willett-egypt-2014': {
		citation:
			'Ali A. Massoud and Thomas D. Willett, “Egypt’s Exchange Rate Regime Policy after the Float”, International Journal of Social Science Studies, vol. 2, no. 4, October 2014',
		url: 'https://research.cgu.edu/economic-policy-studies/wp-content/uploads/sites/25/2016/11/Egypts-Exchaneg-Rate-Regime-Policy-after-the-Float.pdf',
		file: '.cache/books/massoud-willett-egypt-2014.pdf',
		offset: 0
	},
	'nbe-reform-2024': {
		citation:
			'National Bank of Ethiopia, press release on the reform of the foreign exchange regime, 29 July 2024',
		url: 'https://nbe.gov.et/wp-content/uploads/2024/07/FXD012024-FOREIGN-EXCHANGE-PR-English.pdf',
		file: '.cache/books/nbe-reform-2024.pdf',
		offset: 0
	},
	'nbu-ar-2022': {
		citation: 'National Bank of Ukraine, Annual Report 2022',
		url: 'https://bank.gov.ua/admin_uploads/article/annual_report_2022_eng.pdf?v=4',
		file: '.cache/books/nbu-ar-2022.pdf',
		offset: 0
	},
	'rbz-covid-statement-2020': {
		citation: 'Reserve Bank of Zimbabwe, press statement on COVID-19 interventions, 26 March 2020',
		url: 'https://aacb.org/sites/default/files/documentation/Reserve%20Bank%20of%20Zimbabwe%20-%20COVID19__.pdf',
		file: '.cache/books/rbz-covid-statement-2020.pdf',
		offset: 0
	},
	'sdmo-jaarverslag-2016': {
		citation: 'Bureau voor de Staatsschuld (Suriname), Jaarverslag 2016',
		url: 'https://gov.sr/wp-content/uploads/2022/11/Bureau-voor-de-Staatsschuld-Jaarrekening-2016.pdf',
		file: '.cache/books/sdmo-jaarverslag-2016.pdf',
		offset: 2
	},
	'wb-fyrm-psmal': {
		citation:
			'World Bank, FYR Macedonia: Public Sector Management Adjustment Loan (Loan No. 4734-MK)',
		url: 'https://documents1.worldbank.org/curated/en/316771468050668314/pdf/326350rev.pdf',
		file: '.cache/books/wb-fyrm-psmal.pdf',
		offset: 0
	},
	'wb-syria-2022': {
		citation: 'World Bank, Syria Economic Monitor, Winter 2022/23',
		url: 'https://documents1.worldbank.org/curated/en/099720503172334463/pdf/IDU08b76f71b0bfa8045db09e8007c3df330e5fe.pdf',
		file: '.cache/books/wb-syria-2022.pdf',
		offset: 0
	},
	'wb-syria-2023': {
		citation: 'World Bank, Syria Economic Monitor, Summer 2023',
		url: 'https://documents1.worldbank.org/curated/en/099540309012311026/pdf/IDU0a8823acd034ac04efd0abc20842c479023f4.pdf',
		file: '.cache/books/wb-syria-2023.pdf',
		offset: 0
	},
	'wb-ukraine-dpl-2005': {
		citation: 'World Bank, Ukraine: First Development Policy Loan, Report No. 32369-UA (2005)',
		url: 'https://documents1.worldbank.org/curated/en/879921468109449173/pdf/323690rev.pdf',
		file: '.cache/books/wb-ukraine-dpl-2005.pdf',
		offset: 8
	},
	'world-bank-malawi-2022': {
		citation: 'World Bank, Malawi Economic Monitor, 15th edition, 2022',
		url: 'https://documents1.worldbank.org/curated/en/099900006222264015/pdf/P17502000bcd8b0fe08d780fac9104e7ee5.pdf',
		file: '.cache/books/world-bank-malawi-2022.pdf',
		offset: 0
	},
	// End of R-117 BOOKS.
	// R-117: the overviews, which list each year's dated changes of arrangement. The volumes between 1999
	// and 2012, and from 2015, are open only to a person.
	'imf-areaer-2012': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 2012 (overview)',
		url: 'https://www.imf.org/external/pubs/nft/2012/eaer/ar2012.pdf',
		file: '.cache/books/imf-areaer-2012.pdf',
		offset: 11
	},
	'imf-areaer-2013': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 2013 (overview)',
		url: 'https://www.imf.org/external/pubs/nft/2013/areaers/ar2013.pdf',
		file: '.cache/books/imf-areaer-2013.pdf',
		offset: 12
	},
	'imf-areaer-2014': {
		citation:
			'International Monetary Fund, Annual Report on Exchange Arrangements and Exchange Restrictions, 2014 (overview)',
		url: 'https://www.imf.org/external/pubs/nft/2014/areaers/ar2014.pdf',
		file: '.cache/books/imf-areaer-2014.pdf',
		offset: 11
	},
	// R-100: the IMF's press releases Nos. 91–106 of September 18–23, 1949 (the devaluations after
	// sterling's), in the William McChesney Martin Jr. papers on FRASER. Unnumbered: PDF pages.
	'imf-pr-1949-09': {
		citation:
			'International Monetary Fund, Press Releases Nos. 91–106, September 18–23, 1949 (William McChesney Martin Jr. papers, FRASER)',
		url: 'https://fraser.stlouisfed.org/docs/historical/martin/18_01_19490918.pdf',
		file: '.cache/sources/fraser-martin-1949-09-18.pdf',
		ocrPages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
	},
	'imf-ar-1965': {
		citation:
			'International Monetary Fund, Annual Report of the Executive Directors for the fiscal year ended April 30, 1965',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1965.pdf',
		file: '.cache/sources/ar1965.pdf',
		offset: 15
	},
	'imf-djibouti-1996': {
		citation:
			'International Monetary Fund, Djibouti—Statistical Annex (IMF Staff Country Report No. 96/44)',
		url: 'https://www.elibrary.imf.org/view/journals/002/1996/044/article-A001-en.xml',
		file: '.cache/sources/imf-djibouti-stat-annex.1996.issue-044-en.pdf',
		offset: 7
	},
	// Its text layer is damaged; the figure titles and the appendix read well. Cato refuses automated downloads.
	'hanke-gg-2020': {
		citation:
			'Hanke, S. H., Krus, N. and Gawlik, J. (2020). Hyperinflation in the General Government: German-Occupied Poland During World War II. World Economics 21(2), 115–134',
		url: 'https://www.cato.org/sites/cato.org/files/2020-07/hanke-world-economics-spring-2020.pdf',
		file: '.cache/books/hanke-gg-2020.pdf',
		offset: -114
	},
	'imf-bosnia-1996': {
		citation:
			'International Monetary Fund, Bosnia and Herzegovina—Recent Economic Developments (IMF Staff Country Report No. 96/104)',
		url: 'https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml',
		file: '.cache/sources/imf-staff-country-report-bnh-002-article-A001-en.pdf',
		offset: 3
	},
	// South Vietnam's piastre and the royal Lao kip (R-024).
	'imf-ar-1957': {
		citation: 'International Monetary Fund, Annual Report of the Executive Directors, 1957',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1957.pdf',
		file: '.cache/books/imf-ar-1957.pdf',
		offset: 13
	},
	'frb-ifdp-9': {
		citation:
			'Board of Governors of the Federal Reserve System, International Finance Discussion Papers No. 9 (1972)',
		url: 'https://www.federalreserve.gov/pubs/ifdp/1972/9/ifdp9.pdf',
		file: '.cache/books/frb-ifdp-9.pdf',
		offset: 1,
		ocrPages: [5]
	},
	'escap-bulletin-1960-2': {
		citation:
			'United Nations ECAFE, Economic Bulletin for Asia and the Far East, vol. 10, no. 2 (1959)',
		url: 'https://repository.unescap.org/handle/20.500.12870/8001',
		file: '.cache/books/escap-bulletin-1960-2.pdf',
		offset: 2
	},
	'area-handbook-laos-1972': {
		citation: 'Whitaker, D. P., et al., Area Handbook for Laos (DA Pam 550-58, 1972)',
		url: 'https://files.eric.ed.gov/fulltext/ED086636.pdf',
		file: '.cache/books/area-handbook-laos-1972.pdf',
		offset: 11,
		ocrPages: [220]
	},
	// Currency changeovers (R-005). The two laws are scans: read by OCR.
	// The new złoty's exchange of occupation notes, January 1945 (R-024). Printed page 2 is the PDF's first.
	// Poland's official rate of 1946 (R-024). Typescript scan with no text layer.
	'fed-rfd-37-1946': {
		citation:
			'Board of Governors of the Federal Reserve System, Review of Foreign Developments no. 37 (1946), “Poland establishes official exchange rate”',
		url: 'https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf',
		file: '.cache/books/fed-rfd-37-1946.pdf',
		ocrPages: [15, 16]
	},
	// The NBP's rate from September 1947 (R-024), in its supplement to Dziennik Gazeta Prawna.
	'nbp-of-2022-4': {
		citation: 'Narodowy Bank Polski, Obserwator Finansowy no. 4 (March 2022), p. 22',
		url: 'https://g.infor.pl/p/_files/37412000/1-obserwator-finansowy-25-03-2022-nbp-v1-37411805.pdf',
		file: '.cache/books/nbp-of-2022-4.pdf'
	},
	'pl-du-1945-2': {
		citation:
			'Dekret z dnia 6 stycznia 1945 r. o deponowaniu i wymianie banknotów Banku Emisyjnego w Polsce (Dz.U. 1945 nr 1 poz. 2)',
		url: 'https://eli.gov.pl/eli/DU/1945/2/ogl',
		file: '.cache/books/pl-du-1945-2.pdf',
		offset: -1,
		ocrPages: [2]
	},
	'angola-lei-4-95': {
		citation: 'Angola, Lei n.º 4/95, de 1 de Julho, Diário da República, I série, n.º 26',
		url: 'https://files.lex.ao/assembleia-nacional/1995/lei-n-o-4-95-de-01-de-julho/download/lei-n-o-4-95-de-01-de-julho_assembleia-nacional_lex-ao.pdf',
		file: '.cache/books/angola-lei-4-95.pdf',
		offset: 0,
		ocrPages: [1, 2]
	},
	// The central bank's scan, saved from a browser by the user: bcp.gov.py refuses scripts. It has the
	// decree-law's text and a speech on it by the Banco de la República's president, 13 October 1943.
	'lu-memorial-1944-7': {
		citation:
			'Mémorial du Grand-Duché de Luxembourg, no. 7, 14 October 1944: Arrêté grand-ducal du 14 octobre 1944 concernant l’échange monétaire',
		url: 'https://data.legilux.public.lu/file/eli-etat-leg-memorial-1944-7-fr-pdf.pdf',
		file: '.cache/books/lu-memorial-1944-7.pdf',
		offset: -60
	},
	'cu-goc-2020-ex68': {
		citation:
			'Gaceta Oficial de la República de Cuba, Extraordinaria no. 68, 10 December 2020: Decreto-Ley 17/2020',
		url: 'https://www.ucf.edu.cu/wp-content/uploads/2020/12/goc-2020-ex68.pdf',
		file: '.cache/books/cu-goc-2020-ex68.pdf',
		offset: -508
	},
	'cu-goc-2020-ex73': {
		citation:
			'Gaceta Oficial de la República de Cuba, Extraordinaria no. 73, 10 December 2020: Banco Central de Cuba, Resolución 177/2020',
		url: 'https://latablilla.uo.edu.cu/wp-content/uploads/2020/12/goc-2020-ex73.pdf',
		file: '.cache/books/cu-goc-2020-ex73.pdf',
		offset: -1395
	},
	'ee-valuutakomitee-2014': {
		citation: 'Pikk üleminek: Eesti valuutakomitee 1992–2010 (Tallinn: Eesti Pank, 2014)',
		url: 'https://haldus.eestipank.ee/sites/default/files/publication/et/Varia/2015/vk_raamat_est.pdf',
		file: '.cache/books/ee-valuutakomitee-2014.pdf',
		offset: 0
	},
	'at-schillinggesetz-3': {
		citation: 'Austria, Schillinggesetz, StGBl. No. 231/1945, § 3',
		url: 'https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR12041992/NOR12041992.pdf',
		file: '.cache/books/at-schillinggesetz-3.pdf',
		offset: 0
	},
	'fi-sp-vuosikirja-1963': {
		citation: 'Suomen Pankki (1964). Vuosikirja 1963, 44. vuosikerta',
		url: 'https://publications.bof.fi/bitstream/10024/42151/1/SP_Vsk_1963.pdf',
		file: '.cache/books/fi-sp-vuosikirja-1963.pdf',
		offset: 0
	},
	'mk-nbrm-1993': {
		citation: 'National Bank of the Republic of Macedonia, Annual Report 1993',
		url: 'https://www.nbrm.mk/WBStorage/Files/annual_report_1993.pdf',
		file: '.cache/books/mk-nbrm-1993.pdf',
		offset: 0
	},
	've-bcv-aviso-2007': {
		citation: 'Banco Central de Venezuela, notice on the monetary reconversion, March 2007',
		url: 'https://bcv.org.ve/system/files/documentos/aviso140307.pdf',
		file: '.cache/books/ve-bcv-aviso-2007.pdf',
		offset: 0
	},
	'sr-sb-2003-89': {
		citation:
			'Suriname, Wet Vernoeming en Herleiding van Guldensbedragen tot Dollarbedragen, S.B. 2003 no. 89',
		url: 'https://www.dna.sr/media/dvsljckv/sb-2003-no-89.pdf',
		file: '.cache/books/sr-sb-2003-89.pdf',
		offset: 0
	},
	'ws-decimal-currency-1966': {
		citation: 'Samoa, Decimal Currency Act 1966, s. 3(4)',
		url: 'https://mygov.gov.ws/wp-content/uploads/simple-file-list/Decimal-Currency-Act-1966.pdf',
		file: '.cache/books/ws-decimal-currency-1966.pdf',
		offset: 0
	},
	'gn-bcrg-revue-2022': {
		citation:
			'Banque Centrale de la République de Guinée (2022), Revue de la monnaie (pages of the PDF)',
		url: 'https://www.bcrg-guinee.org/wp-content/uploads/2023/02/DIgital_Revue-Monnaie_BCRG_23-04-2022-4-2.pdf',
		file: '.cache/books/gn-bcrg-revue-2022.pdf',
		offset: 0
	},
	'hu-mnb-forint-70': {
		citation: 'Magyar Nemzeti Bank (2016), 70 Years of the Forint',
		url: 'https://www.mnb.hu/letoltes/mnb-70-years-of-the-forint-road-from-hyperinflation-to-price-stability.pdf',
		file: '.cache/books/hu-mnb-forint-70.pdf',
		offset: 2
	},
	'fr-ieom-cfp-2014': {
		citation: 'Institut d’émission d’outre-mer (2014), L’histoire du franc Pacifique, chapter 1',
		url: 'https://www.ieom.fr/IMG/pdf/livre_ieom_f_cfp_10.2014_-_web02_chapitre-1-p1417.pdf',
		file: '.cache/books/fr-ieom-cfp-2014.pdf',
		offset: -13
	},
	'do-ley-monetaria-1528': {
		citation:
			'Dominican Republic, Ley Monetaria No. 1528, Gaceta Oficial 6699, 13 October 1947, art. 20 (pages of the PDF)',
		url: 'https://repositoriocultural.bancentral.gov.do/items/7e76bd2a-7e9c-44a1-af69-8c1be114bc98/full',
		file: '.cache/books/do-ley-monetaria-1528.pdf',
		offset: 0
	},
	'ao-lei-71a-1976': {
		citation:
			'Angola, Lei n.º 71-A/76 (11 November 1976) and Lei n.º 1/77 (7 January 1977), on the kwanza and the exchange of notes',
		url: 'https://www.marxists.org/portugues/tematica/mpla/pdf/98.pdf',
		file: '.cache/books/ao-lei-71a-1976.pdf',
		offset: -2
	},
	'mz-lei-3-1980': {
		citation:
			'Mozambique, Lei n.º 3/80 (16 June 1980), on the exchange of notes, art. 2, in Criação da moeda nacional: o metical (Maputo: CEDIMO)',
		url: 'https://www.mozambiquehistory.net/economy/finance/money/19800616_lei_sobre_troca.pdf',
		file: '.cache/books/mz-lei-3-1980.pdf',
		offset: -12,
		ocrPages: [14],
		ocrLang: 'ita'
	},
	'ee-currency-laws-1927': {
		citation: 'Eesti Pank (1927), Estonian Currency Reform Laws of 1927, Monetary Law',
		url: 'https://www.digar.ee/viewer/en/nlib-digar:301519',
		file: '.cache/books/ee-currency-laws-1927.pdf',
		offset: 2,
		ocrPages: [31, 32]
	},
	'mauri-ethiopia-2008': {
		citation:
			'Mauri, A. (2008). The Re-establishment of Ethiopia’s Monetary and Banking Systems. University of Milan, Working Paper 2008-11',
		url: 'https://air.unimi.it/retrieve/handle/2434/59613/90643/Deas2008_11wp.pdf',
		file: '.cache/books/mauri-ethiopia-2008.pdf',
		offset: 1
	},
	// R-128: Timor's escudo, at 6$25 to the pataca from 2 January 1960.
	'pt-dg-277-1957': {
		citation:
			'Portugal, Decreto n.º 41 428 (monetary reform of Timor), Diário do Governo, 1.ª série, n.º 277, 6 December 1957',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1957/12/27700.pdf',
		file: '.cache/books/pt-dg-277-1957.pdf',
		offset: -1276,
		ocrPages: [1278],
		ocrLang: 'ita',
		// OCR drops accents and runs the two columns together; each checked against the page image.
		fixes: [
			[
				'efectiva a substituigào da pa- de 1$ e $60 serào serrilhadas e terdo: de um lado, os\ntaca de Timor pelo escudo e, com o intuito de facilitar  djstintivos aprovados.para a Ordem do Império, com\na transigào para o novo sistema, manda cunhar moedas a legenda «Repiblica Portuguesa» e a era; do outro,\ndo valor aproximado à pataca actual (6$)',
				'efectiva a substituição da pataca de Timor pelo escudo e, com o intuito de facilitar a transição para o novo sistema, manda cunhar moedas do valor aproximado à pataca actual (6$)'
			],
			[
				'A unidade monetaria da provincia de\nMINISTÉERIO DO ULTRAMAR Timor é o escudo, troc&vel ao par pelo escudo da me-\n. . trépole',
				'A unidade monetária da província de Timor é o escudo, trocável ao par pelo escudo da metrópole'
			],
			[
				'e a actual pataca serà feita à base\n\nPresentemente circulam na provincia notas de 20, do càmbio de ',
				'e a actual pataca será feita à base do câmbio de '
			]
		]
	},
	'pt-dg-287-1959': {
		citation:
			'Portugal, Portaria n.º 17 464 (the escudo in Timor), summary, Diário do Governo, 1.ª série, n.º 287, 15 December 1959',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1959/12/28700.pdf',
		file: '.cache/books/pt-dg-287-1959.pdf',
		offset: -1942,
		ocrPages: [1943],
		ocrLang: 'ita',
		// OCR drops accents and runs the two columns together; each checked against the page image.
		fixes: [
			[
				'Manda pòr em execuglio na provincia ultramar:na de Timor,\nd blicacà inad com inicio em 2 de Janeiro pròximo futuro, o novo regime\na competente ordem de publicagào, assinada e auten- monetàtio aprovado pelo Decreto n.° 41428.',
				'Manda pôr em execução na província ultramarina de Timor, com início em 2 de Janeiro próximo futuro, o novo regime monetário aprovado pelo Decreto n.º 41 428.'
			]
		]
	},
	// R-113, R-100 (2026-12-24). Quotes from scans were read on the page images; the fixes put right the OCR.
	'cbr-cash-1922-1990': {
		citation:
			'Bank of Russia (2007). По страницам архивных фондов Центрального банка Российской Федерации, no. 2: Оборот наличных денег в СССР 1922–1990 гг.',
		url: 'https://www.cbr.ru/Content/Document/File/48232/ArchivalFonds_002.pdf',
		file: '.cache/books/cbr-cash-1922-1990.pdf',
		offset: 0
	},
	'seemhn-romania-2014': {
		citation:
			'Stoenescu, G. V. (ed.) (2014). Romania: from 1880 to 1947. In South-Eastern European Monetary and Economic Statistics from the Nineteenth Century to World War II. Bank of Greece, Bulgarian National Bank, National Bank of Romania, Oesterreichische Nationalbank',
		url: 'https://www.nbs.rs/export/sites/NBS_site/documents/publikacije/konferencije/seemhn_dctf/VI._ROMANIA.pdf',
		file: '.cache/books/seemhn-romania-2014.pdf',
		offset: -242
	},
	'lv-bank-ar-1992': {
		citation: 'Bank of Latvia, Annual Report 1992',
		url: 'https://datnes.latvijasbanka.lv/ar/AR/AR/LB_AR_1992_en.pdf',
		file: '.cache/books/lv-bank-ar-1992.pdf',
		offset: 1
	},
	'svobodnaya-gruzia-1995-100': {
		citation:
			'Свободная Грузия, no. 100 (885), 21 September 1995: the head of state’s decree on the lari',
		url: 'https://dspace.nplg.gov.ge/bitstream/1234/548353/1/Svobodnaia_Gruzia_1995_N100.pdf',
		file: '.cache/books/svobodnaya-gruzia-1995-100.pdf',
		offset: 0
	},
	'svobodnaya-gruzia-1993-58': {
		citation:
			'Свободная Грузия, no. 58 (436), 31 March 1993: the Cabinet’s resolution of 24 March 1993 on the coupons',
		url: 'https://dspace.nplg.gov.ge/bitstream/1234/546810/1/Svobodnaia_Gruzia_1993_N58.pdf',
		file: '.cache/books/svobodnaya-gruzia-1993-58.pdf',
		offset: 0,
		fixes: [['соотно \nшение купона', 'соотношение купона']]
	},
	'zarya-vostoka-1924-525': {
		citation:
			'Заря Востока, no. 525, March 1924: the Council of People’s Commissars’ decree of 7 March 1924 on redeeming the paper roubles',
		url: 'https://dspace.nplg.gov.ge/bitstream/1234/474775/1/Zaria_Vostoka_1924_N525.pdf',
		file: '.cache/books/zarya-vostoka-1924-525.pdf',
		offset: 0
	},
	'mc-journal-7369': {
		citation:
			'Monaco, Ordonnance Souveraine no. 13.827 of 15 December 1998 on the euro, Journal de Monaco, no. 7369, 18 December 1998',
		url: 'https://journaldemonaco.gouv.mc/fr/content/download/89146/2090699/file/JO_1998_J_7369.pdf',
		file: '.cache/books/mc-journal-7369.pdf',
		offset: -1852
	},
	'mc-journal-7371': {
		citation:
			'Monaco, Arrêté Ministériel no. 98-632 of 31 December 1998 on the euro’s rates, Journal de Monaco, no. 7371, 1 January 1999',
		url: 'https://journaldemonaco.gouv.mc/fr/content/download/89238/2092880/file/JO_1999_J_7371.pdf',
		file: '.cache/books/mc-journal-7371.pdf',
		offset: 1
	},
	'iedom-reunion-70': {
		citation:
			'IEDOM, La construction du paysage bancaire : 70 ans de système bancaire à La Réunion',
		url: 'https://www.iedom.fr/IMG/pdf/note_iedom_-_70_ans_de_systeme_bancaire_a_la_reunion.pdf',
		file: '.cache/books/iedom-reunion-70.pdf',
		offset: 2
	},
	'pt-dg-103-1932': {
		citation:
			'Portugal, Decreto n.º 21 189 of 2 May 1932 (the Azores’ island money), Diário do Governo, 1.ª série, n.º 103, May 1932',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1932/05/10300.pdf',
		file: '.cache/books/pt-dg-103-1932.pdf',
		offset: 0,
		ocrPages: [1],
		ocrLang: 'ita',
		fixes: [
			[
				'lei do 3 de Agosto de 1887, consideram-se desde 1 dò',
				'lei de 3 de Agosto de 1887, consideram-se desde 1 de'
			],
			['Julho de 19382 referidos', 'Julho de 1932 referidos'],
			['fazendo-se a deducgào', 'fazendo-se a dedução']
		]
	},
	'pt-dg-127-1958': {
		citation:
			'Portugal, Decreto n.º 41 680 (monetary reform of Portuguese India), Diário do Governo, 1.ª série, n.º 127, 16 June 1958',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1958/06/12700.pdf',
		file: '.cache/books/pt-dg-127-1958.pdf',
		offset: -488,
		ocrPages: [492],
		ocrLang: 'ita',
		fixes: [
			['liquidados na relacào de 6$', 'liquidados na relação de 6$'],
			['entraré em vigor', 'entrará em vigor']
		]
	},
	'pt-dg-165-1928': {
		citation:
			'Portugal, Decreto n.º 15:756 (the angolar), Diário do Governo, 1.ª série, n.º 165, 20 July 1928',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1928/07/16500.pdf',
		file: '.cache/books/pt-dg-165-1928.pdf',
		offset: -1524,
		ocrPages: [1529],
		ocrLang: 'ita',
		fixes: [
			[
				'orcdo d idades da nova moeda (angolares) por',
				'porção de 80 unidades da nova moeda (angolares) por'
			],
			[
				'porno de SO anidades antiga (escudos E dogola)',
				'100 unidades da moeda antiga (escudos de Angola)'
			],
			['de 1928 cessar o est,', 'de 1928 cessará o'],
			['curso forgado das notas', 'curso forçado das notas']
		]
	},
	'bceao-umoa-2': {
		citation: 'BCEAO (2000). Histoire de l’Union Monétaire Ouest Africaine, vol. 2',
		url: 'https://www.bceao.int/sites/default/files/inline-files/TOME-II_Histoire_de_l-UMOA.pdf',
		file: '.cache/books/bceao-umoa-2.pdf',
		offset: 0
	},
	// Pages of the PDF.
	'bct-reglementation': {
		citation: 'Banque Centrale de Tunisie, Réglementation bancaire: recueil de textes',
		url: 'https://www.bct.gov.tn/bct/siteprod/documents/reg_bancaire.pdf',
		file: '.cache/books/bct-reglementation.pdf',
		offset: 0
	},
	// Pages of the PDF.
	'rbz-review-2024-q2': {
		citation: 'Reserve Bank of Zimbabwe, Quarterly Economic Review, June 2024',
		url: 'https://www.rbz.co.zw/documents/quarterly_review/2024/QUARTERLY_ECONOMIC_REVIEW_Q2_2024_1.pdf',
		file: '.cache/books/rbz-review-2024-q2.pdf',
		offset: 0
	},
	// Pages of the PDF.
	'zw-minister-2024-04-10': {
		citation: 'Zimbabwe, Minister of Finance, statement to the National Assembly, 10 April 2024',
		url: 'https://www.veritaszim.net/sites/veritas_d/files/Min%20Statement%20FEDIP%202024-04-10%20-%20New%20Currency.pdf',
		file: '.cache/books/zw-minister-2024-04-10.pdf',
		offset: 0
	},
	'zw-si-33-2019': {
		citation: 'Zimbabwe, Statutory Instrument 33 of 2019',
		url: 'https://www.rbz.co.zw/documents/acts/SIs/RTGS--S.I.-33of-2019.pdf',
		file: '.cache/books/zw-si-33-2019.pdf',
		offset: -372
	},
	'zw-finance-2-2019': {
		citation: 'Zimbabwe, Finance (No. 2) Act, 2019 (No. 7 of 2019)',
		url: 'https://www.veritaszim.net/sites/veritas_d/files/FINANCE%20(No.%202)%20ACT,%202019.pdf',
		file: '.cache/books/zw-finance-2-2019.pdf',
		offset: -448
	},
	// Pages of the extract.
	'fed-bulletin-1945-ethiopia': {
		citation:
			'Ethiopia, Currency and Legal Tender Proclamation of 1945, in “New Currency in Ethiopia”, Federal Reserve Bulletin, October 1945',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/pages/1945-1949/29889_1945-1949.pdf',
		file: '.cache/books/fed-bulletin-1945-ethiopia.pdf',
		offset: 0,
		fixes: [['194s', '1945']]
	},
	// Pages of the PDF.
	'bot-60-2026': {
		citation: 'Bank of Tanzania (2026). 60th Anniversary of the Bank of Tanzania',
		url: 'https://www.bot.go.tz/Publications/Other/The%2050th%20Anniversary%20of%20Bank%20of%20Tanzania/en/2026061710500720.pdf',
		file: '.cache/books/bot-60-2026.pdf',
		offset: 0
	},
	// Two printed pages to a page of the PDF; p. 20 is its 12th. Read on the page images.
	'om-currency-decree-1970': {
		citation:
			'Sultanate of Muscat and Oman, Currency Decree 1390 and Currency (Appointed Day) Decree 1390, 19 April 1970 (English translation; University of Exeter)',
		url: 'https://humanities-collections.exeter.ac.uk/dame/s/en/item/5526',
		file: '.cache/books/om-currency-decree-1970.pdf'
	},
	// Its two pages, taken out of the volume of regulations of 1960–68 (pp. 135–136 of that PDF).
	'in-goa-currency-reg-1962': {
		citation:
			'India, The Goa, Daman and Diu (Currency and Coinage) Regulation, 1962 (no. 6 of 1962), Gazette of India Extraordinary, 9 May 1962',
		url: 'https://lddashboard.legislative.gov.in/sites/default/files/legislative_references/REGULATIONS%201960-1968_0.pdf',
		file: '.cache/books/in-goa-currency-reg-1962.pdf',
		offset: -112
	},
	'ieom-franc-pacifique-2014': {
		citation: 'Institut d’émission d’outre-mer (2014). L’histoire du franc Pacifique, annexe 1',
		url: 'https://www.ieom.fr/IMG/pdf/livre_ieom_f_cfp_10.2014_-_web08_annexe-1-p80a87.pdf',
		file: '.cache/books/ieom-franc-pacifique-2014.pdf',
		offset: -79
	},
	'fr-senat-207-1972': {
		citation: 'France, Sénat, Rapport no. 207 (1971–1972), 18 May 1972',
		url: 'https://www.senat.fr/rap/1971-1972/i1971_1972_0207.pdf',
		file: '.cache/books/fr-senat-207-1972.pdf',
		offset: -1
	},
	'sd-cbos-museum': {
		citation: 'Central Bank of Sudan, Currency museum',
		url: 'https://cbos.gov.sd/sites/default/files/currency_museum_0.pdf',
		file: '.cache/books/sd-cbos-museum.pdf',
		offset: 1
	},
	'bdf-franc-comorien': {
		citation:
			'Banque de France, Historique du Franc des Comores (source: Banque Centrale des Comores)',
		url: 'https://webstat.banque-france.fr/api/datasets/1.0/tableaux_rapports_preetablis/images/468185531b0d252e3411285e7c3b155e',
		file: '.cache/books/bdf-franc-comorien.pdf',
		offset: 0
	},
	// R-100 (2026-12-24): days of single changes. Quoted only.
	'mpra-13191': {
		citation:
			'Reinhart, C. M. (2002). A Modern History of Exchange Rate Arrangements: The Country Histories, 1946–2001 (MPRA Paper 13191)',
		url: 'https://mpra.ub.uni-muenchen.de/13191/1/MPRA_paper_13191.pdf',
		file: '.cache/books/mpra-13191.pdf',
		offset: 1
	},
	'gh-bog-wp-2026-1': {
		citation:
			'Agbledzorwu, G. K. (2026). Evolution of Forex Auctions in Ghana. Bank of Ghana Working Paper WPS/26/001 (PDF pages)',
		url: 'https://www.bog.gov.gh/wp-content/uploads/2026/09/Forex-Auction-Experiences-in-Ghana-2026-1.pdf',
		file: '.cache/books/gh-bog-wp-2026-1.pdf',
		offset: 0
	},
	'icwa-bhb-5': {
		citation:
			'Harrell-Bond, B. (1978). Politics in Ghana, 1978. American Universities Field Staff Reports, 1978/No. 49 (PDF pages)',
		url: 'https://www.icwa.org/wp-content/uploads/2015/09/BHB-5.pdf',
		file: '.cache/books/icwa-bhb-5.pdf',
		offset: 0
	},
	// The bank's own address for it is gone; the Internet Archive's copy of 2026-04-06.
	'oenb-workshops-11-intro': {
		citation:
			'Mooslechner, P., Schmitz, S. W., & Schuberth, H. (2007). From Bretton Woods to the Euro: the Evolution of Austrian Monetary Policy from 1969 to 1999. Workshops: Proceedings of OeNB Workshops 11, 21 ff. Oesterreichische Nationalbank',
		url: 'https://web.archive.org/web/20260406011008/https://www.oenb.at/dam/jcr:ceb8a5e8-aa49-436d-ad5f-ee3759612c9e/mooslechner_schmitz_schuberth_tcm16-57872.pdf',
		file: '.cache/books/oenb-workshops-11-intro.pdf',
		offset: -19
	},
	'dnb-wp-12': {
		citation:
			'Abildgren, K. (2004). A Chronology of Denmark’s Exchange-Rate Policy 1875–2003. Danmarks Nationalbank Working Paper 12',
		url: 'https://www.nationalbanken.dk/media/umxbdsnc/dkval-dnwp-12.pdf',
		file: '.cache/books/dnb-wp-12.pdf',
		offset: 0
	},
	'hkma-brief-4-zh': {
		citation:
			'Hong Kong Monetary Authority, 港元匯率制度簡史 (A short history of the exchange-rate system), background brief no. 4',
		url: 'https://www.hkma.gov.hk/media/gb_chi/publications-and-research/background-briefs/hkmalin/04.pdf',
		file: '.cache/books/hkma-brief-4-zh.pdf',
		offset: -5
	},
	'mof-occupation-1-2': {
		citation:
			'Japan, Ministry of Finance, Policy Research Institute, The Financial History of Japan: The Allied Occupation Period and After, 1945–1971, part 1, ch. 2',
		url: 'https://www.mof.go.jp/english/pri/publication/policy_1945-1971/Part1-Chapter2.pdf',
		file: '.cache/books/mof-occupation-1-2.pdf',
		offset: -53
	},
	'sarb-fx-policy-1974': {
		citation:
			'Diederichs, N., Statement regarding exchange rate policy, 21 June 1974. South African Reserve Bank, Quarterly Bulletin (1974)',
		url: 'https://www.resbank.co.za/content/dam/sarb/publications/quarterly-bulletins/quarterly-bulletin-publications/1974/5428/03Statement-regarding-exchange-rate-policy.pdf',
		file: '.cache/books/sarb-fx-policy-1974.pdf',
		offset: 0
	},
	'se-bankoutskottet-1932-3': {
		citation:
			'Sveriges riksdag, Bankoutskottets utlåtande nr 3 (1932), on the Riksbank’s release from redeeming its notes in gold',
		url: 'https://weburn.kb.se/riks/tv%C3%A5kammarriksdagen/pdf/web/1932/web_utl_1932___bu_3/utl_1932___bu_3.pdf',
		file: '.cache/books/se-bankoutskottet-1932-3.pdf',
		offset: 0
	},
	'krueger-1971': {
		citation:
			'Krueger, A. O. (1971). Turkish Devaluation. METU Studies in Development, 1971(2), 233–256',
		url: 'https://open.metu.edu.tr/bitstream/handle/11511/109172/1971-2%20233-256%20TURKISH%20DEVALUATION.pdf',
		file: '.cache/books/krueger-1971.pdf',
		offset: 0
	},
	'mpra-123160': {
		citation:
			'Bukvić, R., Hadžić, M., & Hinić, B. (1994). Implementation of the Programme of Monetary Reconstruction and Strategy of Economic Recovery of Yugoslavia in the First Six Months of 1994. Republic Bureau of Development, Belgrade (MPRA Paper 123160)',
		url: 'https://mpra.ub.uni-muenchen.de/123160/1/MPRA_paper_123160.pdf',
		file: '.cache/books/mpra-123160.pdf',
		offset: 0
	},
	'ni-bcn-2023': {
		citation:
			'Banco Central de Nicaragua, Preguntas sobre la reducción de la tasa de deslizamiento cambiario (2023)',
		url: 'https://bcn.gob.ni/sites/default/files/aviso_preguntas_reducci%C3%B3n_tasa_deslizamiento.pdf',
		file: '.cache/books/ni-bcn-2023.pdf',
		offset: 0
	},
	'cbn-rdas-2015': {
		citation:
			'Central Bank of Nigeria, press release on closing the RDAS/WDAS foreign exchange window, 18 February 2015',
		url: 'https://www.cbn.gov.ng/Out/2015/CCD/CBN%20Press%20Statement%20180215.pdf',
		file: '.cache/books/cbn-rdas-2015.pdf',
		offset: 0
	},
	'fed-bulletin-1925-06': {
		citation: 'Gold Standard Act, 1925, in the Federal Reserve Bulletin, June 1925',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/pages/1925-1929/26650_1925-1929.pdf',
		file: '.cache/books/fed-bulletin-1925-06.pdf',
		offset: -374,
		fixes: [['17s. lOJ^d.', '17s. 10½d.']]
	},
	// Pages of the PDF.
	'bccb-1961': {
		citation:
			'Board of Commissioners of Currency, British Caribbean Territories (Eastern Group), Report of the Executive Commissioner for 1961',
		url: 'https://www.parliament.gov.gy/documents/documents-laid/20110-report_of_the_executive_commisioner_1961_.pdf',
		file: '.cache/books/bccb-1961.pdf',
		offset: 0
	},
	'pt-dg-122-1911': {
		citation:
			'Portugal, Decreto com força de lei de 22 de maio de 1911 (monetary reform), art. 1, Diário do Governo, n.º 122, 26 May 1911',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1911/05/12200.pdf',
		file: '.cache/books/pt-dg-122-1911.pdf',
		offset: -2178,
		ocrPages: [2185],
		ocrLang: 'ita',
		fixes: [['de 1000 réis, ouro', 'de 1$000 réis, ouro']]
	},
	'pt-dg-219-1913': {
		citation:
			'Portugal, Decreto n.º 141 (monetary system of the African colonies), art. 1, Diário do Governo, n.º 219, 18 September 1913',
		url: 'https://files.diariodarepublica.pt/gratuitos/1s/1913/09/21900.pdf',
		file: '.cache/books/pt-dg-219-1913.pdf',
		offset: -3536,
		ocrPages: [3540],
		ocrLang: 'ita',
		fixes: [
			['colénias portuguesas de Cabo', 'colónias portuguesas de Cabo'],
			['Tomé e Principe, Angol: |', 'Tomé e Príncipe, Angola'],
			['Mocambique, serà', 'Moçambique, será'],
			['portuguesas de Africa seria', 'portuguesas de África seria']
		]
	},
	'vi-national-banks': {
		citation:
			'Peter Huntoon and Steve Schroeder, “Danish and American National Banks in the Virgin Islands”, Paper Money, no. 334 (July/August 2021)',
		url: 'https://s3.amazonaws.com/pmarchives.spmc/pm334-2021-danish-and-american-national-banks-virgin-islands.pdf',
		file: '.cache/books/vi-national-banks.pdf',
		offset: -291
	},
	'se-rskr-1873-97': {
		citation:
			'Sweden, Riksdagens skrivelse 1873:97 (24 May 1873), on the coinage act and the act on the change to it',
		url: 'https://weburn.kb.se/riks/tv%C3%A5kammarriksdagen/pdf/web/1873/web_rskr_1873____97/rskr_1873____97.pdf',
		file: '.cache/books/se-rskr-1873-97.pdf',
		offset: -32
	},
	'ni-conversion-1912': {
		citation: 'Nicaragua, Ley de Conversión Monetaria (20 March 1912), art. 1',
		url: 'https://www.leybook.com/doc/22428/pdf',
		file: '.cache/books/ni-conversion-1912.pdf',
		offset: 0
	},
	'ni-tipo-cambio-1913': {
		citation:
			'Nicaragua, Decreto Ejecutivo of 28 February 1913 (official rate for the conversion), art. 2',
		url: 'https://www.leybook.com/doc/22426/pdf',
		file: '.cache/books/ni-tipo-cambio-1913.pdf',
		offset: 0
	},
	'ps-currency-order-1927': {
		citation:
			'The Palestine Currency Order, 1927, art. 4, London Gazette, no. 33250 (22 February 1927)',
		url: 'https://www.thegazette.co.uk/London/issue/33250/page/1184/data.pdf',
		file: '.cache/books/ps-currency-order-1927.pdf',
		offset: -1183
	},
	'es-leyes-monetarias-1868': {
		citation:
			'Spain, Decreto of 19 October 1868, arts. 1 and 10, reprinted in “Leyes monetarias de 1868 y 1946”, Revista de Economía Política, vol. III (1951)',
		url: 'https://www.cepc.gob.es/sites/default/files/2021-12/31418recp007149.pdf',
		file: '.cache/books/es-leyes-monetarias-1868.pdf',
		offset: -144
	},
	'es-funcas-peseta': {
		citation:
			'José María Serrano Sanz, “150 años de la peseta”, Cuadernos de Información Económica, no. 267 (November/December 2018)',
		url: 'https://www.funcas.es/wp-content/uploads/Migracion/Articulos/FUNCAS_CIE/267art08.pdf',
		file: '.cache/books/es-funcas-peseta.pdf',
		offset: -64
	},
	'mt-act-20-1971': {
		citation: 'Malta, Central Bank of Malta (Amendment) (No. 2) Act, 1971 (Act XX of 1971)',
		url: 'https://parlament.mt/media/139113/act-no-20-of-1971-central-bank.pdf',
		file: '.cache/books/act-no-20-of-1971-central-bank.pdf',
		offset: 0
	},
	// The scan's text layer is unreadable, so the two pages cited are read by OCR.
	'sd-cbos-2007': {
		citation:
			'Central Bank of Sudan, announcement on the introduction of the new national currency and withdrawal of the old currency, annex to State Bank of Pakistan, EPD Circular Letter No. 07 of 2007 (20 April 2007)',
		url: 'https://www.sbp.org.pk/assets/documents/circulars/EPD-2007-CL7-Annex.pdf',
		file: '.cache/books/EPD-2007-CL7-Annex.pdf',
		offset: 0,
		ocrPages: [3, 5],
		// Checked against the page images; paragraph 2 on p. 5 repeats the date.
		fixes: [
			['introduced on, 10/04/2007 AD', 'introduced on 10/01/2007 AD'],
			['(Le. lem old Sudaiucse pounds)', '(i.e. ten old Sudanese pounds)']
		]
	},
	'py-regimen-1943': {
		citation:
			'El régimen monetario orgánico de la República del Paraguay (Asunción: Editorial Guarania, 1943), with Decree-Law No. 655 of 5 October 1943',
		url: 'https://www.bcp.gov.py/documents/20117/0/El+r%C3%A9gimen+monetario+org%C3%A1nico+del+Py.pdf/9572f61a-8eda-0568-1d52-1af631134437',
		file: '.cache/books/py-regimen-1943.pdf',
		offset: -2
	},
	'jora-1964-30': {
		citation:
			'Journal officiel de la République algérienne, 10 avril 1964, n° 30: Loi n° 64-111 du 10 avril 1964 instituant l’unité monétaire nationale',
		url: 'https://joradp.dz/FTP/Jo-Francais/1964/F1964030.pdf',
		file: '.cache/books/jora-1964-30.pdf',
		offset: -436,
		ocrPages: [443]
	},
	'bceao-wamu-2': {
		citation: 'BCEAO, History of the West African Monetary Union, vol. II',
		url: 'https://www.bceao.int/sites/default/files/inline-files/Vol.-II_History-of-WAMU.pdf',
		file: '.cache/books/bceao-wamu-2.pdf',
		offset: 0
	},
	'bog-ar-2007': {
		citation: 'Bank of Ghana, Annual Report 2007',
		url: 'https://www.bog.gov.gh/wp-content/uploads/2019/07/AnnRep-2007.pdf',
		file: '.cache/books/bog-ar-2007.pdf',
		offset: 2
	},
	// Liberia's market rates, 1986–94 (R-016): Executive Board papers from the IMF's archives catalogue, and
	// the US Bureau of Mines. Read on the page images; the fixes put right slips in the text layer.
	'imf-liberia-sr-1987': {
		citation:
			'International Monetary Fund, Liberia: Staff Report for the 1987 Article IV Consultation (15 July 1987)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/82210.PDF',
		file: '.cache/books/imf-liberia-sr-1987.pdf',
		offset: 2
	},
	'imf-liberia-sr-1988': {
		citation:
			'International Monetary Fund, Liberia: Staff Report for the 1988 Article IV Consultation (SM/88/141, 5 July 1988)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/92889.PDF',
		file: '.cache/books/imf-liberia-sr-1988.pdf',
		offset: 1,
		fixes: [
			['LS1.3', 'L$1.3'],
			['US$l', 'US$1']
		]
	},
	'imf-liberia-red-1988': {
		citation:
			'International Monetary Fund, Liberia: Recent Economic Developments (SM/88/154, 21 July 1988)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/118796.PDF',
		file: '.cache/books/imf-liberia-red-1988.pdf',
		offset: 9
	},
	'imf-liberia-red-1989': {
		citation:
			'International Monetary Fund, Liberia: Recent Economic Developments (SM/89/257, 6 December 1989)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/89704.PDF',
		file: '.cache/books/imf-liberia-red-1989.pdf',
		offset: 10,
		fixes: [['US$l', 'US$1']]
	},
	'imf-liberia-ebs-93-142': {
		citation:
			'International Monetary Fund, Liberia: Overdue Financial Obligations to the Fund, Status Report (EBS/93/142, 23 August 1993)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/56534.PDF',
		file: '.cache/books/imf-liberia-ebs-93-142.pdf',
		offset: 2
	},
	'imf-liberia-ebs-94-165': {
		citation:
			'International Monetary Fund, Liberia: Overdue Financial Obligations to the Fund, Further Review (EBS/94/165, 19 August 1994)',
		url: 'https://stoprdcom01e2.blob.core.windows.net/allfiles/IG/Production%20Hosting/Adlib/Public%20Documents/EB/31613.PDF',
		file: '.cache/books/imf-liberia-ebs-94-165.pdf',
		offset: 2,
		fixes: [['43:l', '43:1']]
	},
	'usbm-myb-1990-africa': {
		citation: 'US Bureau of Mines, Minerals Yearbook 1990, vol. III, Mineral Industries of Africa',
		url: 'https://search.library.wisc.edu/digital/AM42DNFFQNI2X29B',
		file: '.cache/books/usbm-myb-1990-africa.pdf',
		offset: 9
	},
	'usbm-myb-1991-africa': {
		citation: 'US Bureau of Mines, Minerals Yearbook 1991, vol. III, Mineral Industries of Africa',
		url: 'https://archive.org/details/pub_usgov-minerals-yearbook_1991_3africa',
		file: '.cache/books/usbm-myb-1991-africa.pdf',
		offset: 10
	},
	// Liberia's rates, 1985–99 (R-016). Scans without text: read by OCR.
	'imf-cr-00-50': {
		citation:
			'International Monetary Fund, Liberia: Selected Issues and Statistical Appendix (IMF Staff Country Report No. 00/50)',
		url: 'https://www.imf.org/-/media/websites/imf/imported-full-text-pdf/external/pubs/ft/scr/2000/_cr0050.pdf',
		file: '.cache/books/imf-cr-00-50.pdf',
		offset: 1,
		ocrPages: [18]
	},
	// The Soviet ruble's auction rate in 1991 (R-062). Printed p. 72 is PDF p. 77.
	'wb-p-5834-ru': {
		citation:
			'World Bank, Report and Recommendation of the President … on a Proposed Rehabilitation Loan … to the Russian Federation (Report No. P-5834-RU, 22 July 1992)',
		url: 'https://documents1.worldbank.org/curated/en/455701468303876760/pdf/multi0page.pdf',
		file: '.cache/books/wb-p-5834-ru.pdf',
		offset: 5
	},
	'imf-cr-00-52': {
		citation:
			'International Monetary Fund, Liberia: Staff Report (IMF Staff Country Report No. 00/52)',
		url: 'https://www.imf.org/external/pubs/ft/scr/2000/cr0052.pdf',
		file: '.cache/books/imf-cr-00-52.pdf',
		offset: 1,
		ocrPages: [20]
	},
	// Poland's and Hungary's controlled rates (R-003).
	'wb-poland-1987': {
		citation:
			'World Bank, Poland: Reform, Adjustment, and Growth, vol. I: The Main Report (A World Bank Country Study, 1987)',
		url: 'https://documents1.worldbank.org/curated/en/962151468297307753/pdf/PUB6736000Pola0Main0report00010of02.pdf',
		file: '.cache/books/wb-poland-1987.pdf',
		offset: 19
	},
	'marer-1985': {
		citation: 'Marer, P. (1985). Dollar GNPs of the U.S.S.R. and Eastern Europe. World Bank',
		url: 'https://documents1.worldbank.org/curated/en/356581468742460389/pdf/multi-page.pdf',
		file: '.cache/books/marer-1985.pdf',
		offset: 18
	},
	'asea-dueker-1995': {
		citation:
			'Asea, P. K., & Dueker, M. J. (1995). Non-Monotonic Long Memory Dynamics in Black-Market Exchange Rates (Federal Reserve Bank of St. Louis Working Paper 1995-003A)',
		url: 'https://s3.amazonaws.com/real.stlouisfed.org/wp/1995/1995-003.pdf',
		file: '.cache/books/asea-dueker-1995.pdf',
		offset: 3
	},
	// Taiwan's multiple rates, 1951–58 (R-011).
	'wb-fe-11': {
		citation:
			'International Bank for Reconstruction and Development, Economic Report on China (Taiwan) (Report No. FE-11, 1959)',
		url: 'https://documents1.worldbank.org/curated/en/542851468304871069/pdf/FE110Green0Cov0a00Taiwan00Box02664B.pdf',
		file: '.cache/books/wb-fe-11.pdf',
		offset: 9
	},
	// Spain's rates, 1880–1975 (R-002).
	'bde-estudios-66': {
		citation:
			'Martínez-Ruiz, E., & Nogues-Marco, P. (2014). Crisis cambiarias y políticas de intervención en España, 1880-1975 (Banco de España, Estudios de Historia Económica 66)',
		url: 'https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/EstudiosHistoriaEconomica/Fic/roja66.pdf',
		file: '.cache/books/bde-estudios-66.pdf',
		offset: 2
	},
	// Albania and Bulgaria after the war (R-014).
	'bank-of-albania-history': {
		citation: 'Bank of Albania, Historia e Bankës Qendrore në Shqipëri (2003)',
		url: 'https://www.bankofalbania.org/rc/doc/Historia_e_Bankes_Qendrore_ne_Shqiperi_2047_1_6451.pdf',
		file: '.cache/books/bank-of-albania-history.pdf',
		offset: 0
	},
	'frb-1947-10': {
		citation:
			'Federal Reserve Bulletin, October 1947 (the Bank for International Settlements’ annual report)',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1940s/frb_101947.pdf',
		file: '.cache/books/frb-1947-10.pdf',
		offset: -1196
	},
	// Czechoslovakia's rates by kind, 1970–90 (R-010).
	'wb-czechoslovakia-1991': {
		citation:
			'World Bank, Czechoslovakia: Transition to a Market Economy (A World Bank Country Study, 1991)',
		url: 'https://documents1.worldbank.org/curated/en/197971468746734285/pdf/multi-page.pdf',
		file: '.cache/books/wb-czechoslovakia-1991.pdf',
		offset: 30
	},
	// The Bundesbank's notes on each currency in its exchange-rate statistics (R-062, R-024). Revised
	// from time to time, so pages can move: this copy is of 2025-11-05. Cited by PDF page.
	// R-024, 2026-12-24.
	// Transnistria's rouble (R-162, 2026-12-25). The bulletins are zip files on the bank's site.
	'prb-history': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Денежные знаки Приднестровской Молдавской Республики [chronology of the money of Transnistria]',
		url: 'https://www.cbpmr.net/data/History.pdf',
		file: '.cache/books/prb-history.pdf',
		offset: 0
	},
	'prb-vestnik-8-2000': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Вестник, no. 1 (8), January 2000',
		url: 'https://www.cbpmr.net/data/prbvp08.zip',
		file: '.cache/books/prb-vestnik-8-2000.pdf',
		offset: 0
	},
	'prb-vestnik-10-2000': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Вестник, no. 10, 2000',
		url: 'https://www.cbpmr.net/data/prbvp10.zip',
		file: '.cache/books/prb-vestnik-10-2000.pdf',
		offset: 0
	},
	'prb-vestnik-20-2001': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Вестник, no. 20 (1’2001)',
		url: 'https://www.cbpmr.net/data/prbvp20.zip',
		file: '.cache/books/prb-vestnik-20-2001.pdf',
		offset: 0
	},
	'prb-vestnik-32-2002': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Вестник, no. 32, 2002',
		url: 'https://www.cbpmr.net/data/prbvp32.zip',
		file: '.cache/books/prb-vestnik-32-2002.pdf',
		offset: 0
	},
	'prb-vestnik-228-2018': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Вестник, no. 5’2018 (228), “Макроэкономика”',
		url: 'https://www.cbpmr.net/data/prbvd228-5.pdf',
		file: '.cache/books/prb-vestnik-228-2018.pdf',
		offset: -30
	},
	'prb-fx-2004-2007': {
		citation:
			'Приднестровский республиканский банк (Transnistrian Republican Bank). Производные показатели валютного курса в 2004–2007 гг. [rates of exchange]',
		url: 'https://www.cbpmr.net/data/ppvk_2004_2007_d.pdf',
		file: '.cache/books/prb-fx-2004-2007.pdf',
		offset: 0
	},
	'sl-figures-2010': {
		citation:
			'Republic of Somaliland, Ministry of National Planning and Development. Somaliland in Figures, edition 8 (2010)',
		url: 'https://slministryofplanning.org/documents/Somaliland-infigures-Edition8-2010.pdf',
		file: '.cache/books/sl-figures-2010.pdf',
		offset: 0
	},
	'sl-figures-2015': {
		citation:
			'Republic of Somaliland, Ministry of National Planning and Development. Somaliland in Figures 2015',
		url: 'https://slministryofplanning.org/documents/SomalilandInfigures2015.pdf',
		file: '.cache/books/sl-figures-2015.pdf',
		offset: 4
	},
	'door-living-costs-2026': {
		citation:
			'DOOR Center (2026). Rising Living Costs in Somaliland: Summary Report. Hargeisa, November 2026',
		url: 'https://assets.zyrosite.com/YRqEaTsZ7G2rCq2x/rising-living-costs-in-somaliland-summary-report-OCUiLq930qwTNQDi.pdf',
		file: '.cache/books/door-living-costs-2026.pdf',
		offset: 0
	},
	'wb-transnistria-1998': {
		citation:
			'World Bank (1998). Republic of Moldova: Economic Review of the Transnistria Region. Report no. 17886-MD',
		url: 'https://documents1.worldbank.org/curated/en/492631468773991051/pdf/multi0page.pdf',
		file: '.cache/books/wb-transnistria-1998.pdf',
		offset: 10
	},
	'edvinsson-2010-ch5': {
		citation:
			'Edvinsson, R. (2010). “Foreign exchange rates in Sweden 1658–1803”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden, vol. 1). Stockholm: Ekerlids and Sveriges Riksbank',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/5.pdf',
		file: '.cache/books/edvinsson-2010-ch5.pdf',
		offset: -237
	},
	'lobell-2010-ch6': {
		citation:
			'Lobell, H. (2010). “Foreign exchange rates 1804–1914”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden, vol. 1). Stockholm: Ekerlids and Sveriges Riksbank',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/6.pdf',
		file: '.cache/books/lobell-2010-ch6.pdf',
		offset: -290
	},
	'zivkovic-1985': {
		citation:
			'Živković, P. (1985). “Pariteti dubrovačkog novca u srednjem vijeku”, Anali Zavoda za povijesne znanosti Hrvatske akademije znanosti i umjetnosti u Dubrovniku 22–23',
		url: 'https://hrcak.srce.hr/243090',
		file: '.cache/books/zivkovic-1985.pdf',
		offset: -30
	},
	'vinaver-1959': {
		citation:
			'Vinaver, V. (1959). “Kursevi moneta u Dubrovniku XVIII veka (I dio)”, Anali Zavoda za povijesne znanosti Hrvatske akademije znanosti i umjetnosti u Dubrovniku 6–7',
		url: 'https://hrcak.srce.hr/file/376614',
		file: '.cache/books/vinaver-1959.pdf',
		offset: -232
	},
	'vinaver-1962': {
		citation:
			'Vinaver, V. (1962). “Kursevi moneta u Dubrovniku XVIII veka (II dio)”, Anali Zavoda za povijesne znanosti Hrvatske akademije znanosti i umjetnosti u Dubrovniku 8–9',
		url: 'https://hrcak.srce.hr/clanak/376950',
		file: '.cache/books/vinaver-1962.pdf',
		offset: -480
	},
	'bolzon-2014': {
		citation:
			'Bolzon, I. (2014). Fedeli alla linea: Il CLN dell’Istria, il governo italiano e la Zona B del TLT, 1946–1966 (doctoral thesis, Università degli Studi di Udine)',
		url: 'https://air.uniud.it/retrieve/e27ce0c5-6c94-055e-e053-6605fe0a7873/10990_529_TESI%20DOTTORATO.pdf',
		file: '.cache/books/bolzon-2014.pdf',
		offset: 6
	},
	'hnb-money-croatia': {
		citation:
			'Kolar-Dimitrijević, M. (2018). The History of Money in Croatia, 1527–1941. Zagreb: Croatian National Bank',
		url: 'https://hnb.hr/documents/20182/121504/The-History-of-Money-in-Croatia.pdf',
		file: '.cache/books/hnb-money-croatia.pdf',
		offset: 2
	},
	'bundesbank-metadata': {
		citation: 'Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025)',
		url: 'https://www.bundesbank.de/resource/blob/710190/2df8b7d11fede7eb7ec63b1fd9ee86ec/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf',
		file: '.cache/books/bundesbank-metadata.pdf',
		offset: 0
	},
	// R-011: Israel's formal rates weighted by transactions, and the trade values that combine them.
	// The Mughal rupee's weight and fineness (R-042), CC BY 4.0.
	'haider-2024': {
		citation:
			'Haider, N. (2024). Money and the Monetary Economy in the Ā’īn-i Akbarī of Abū al-Fażl. Journal of Asian and African Studies, Supplement 3',
		url: 'https://tufs.repo.nii.ac.jp/record/2000323/files/jaas-supp003003.pdf',
		file: '.cache/books/haider-2024.pdf',
		offset: -32
	},
	// Act XVII of 1835, quoted (R-042).
	'morse-1910-1': {
		citation:
			'Morse, H. B. (1910). The International Relations of the Chinese Empire, vol. 1: The Period of Conflict, 1834–1860. London: Longmans, Green',
		url: 'https://archive.org/details/internationalrel01mors',
		file: '.cache/books/morse-1910-1.pdf',
		offset: 66
	},
	'roldan-2004': {
		citation:
			'Roldán de Montaud, I. (2004). La banca de emisión en Cuba (1856–1898). Estudios de Historia Económica 44. Madrid: Banco de España',
		url: 'https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/EstudiosHistoriaEconomica/Fic/roja44.pdf',
		file: '.cache/books/roldan-2004.pdf',
		offset: -2
	},
	'thurston-1890': {
		citation:
			'Thurston, E. (1890). History of the Coinage of the Territories of the East India Company in the Indian Peninsula. Madras: Government Press',
		url: 'https://archive.org/details/india.history.resource.89602',
		file: '.cache/books/thurston-1890.pdf',
		offset: 6
	},
	// Bengal's sicca rupee, Table IX (R-042). Google's scan, no text layer; plates make the offset
	// 17 from Table IX on (11 for the opening pages).
	// The pound Scots against sterling, 1561–1598, from the prices proclamations gave English
	// coins (R-040). Out of copyright; printed page p is PDF page p + 224.
	// How the Spanish dollar was written: ps and p in Spanish America, $ among English speakers from
	// the 1770s (R-059). Public domain in the US (1929); printed page p is PDF page p + 24.
	'cajori-1929-2': {
		citation: 'Cajori, F. (1929). A History of Mathematical Notations, vol. 2. Chicago: Open Court',
		url: 'https://archive.org/details/historyofmathema027671mbp',
		file: '.cache/books/cajori-1929-2.pdf',
		offset: 24
	},
	// Its introduction is numbered in roman numerals: cited by the scan's page (p. lv is 77, p. xc 112).
	'cochran-patrick-1876-1-intro': {
		citation:
			'Cochran-Patrick, R. W. (1876). Records of the Coinage of Scotland, from the Earliest Period to the Union, vol. 1, introduction (cited by the scan’s page). Edinburgh: Edmonston and Douglas',
		url: 'https://archive.org/details/recordsofcoinage01cochuoft',
		file: '.cache/books/cochran-patrick-1876-1.pdf',
		offset: 0
	},
	'cochran-patrick-1876-1': {
		citation:
			'Cochran-Patrick, R. W. (1876). Records of the Coinage of Scotland, from the Earliest Period to the Union, vol. 1. Edinburgh: Edmonston and Douglas',
		url: 'https://archive.org/details/recordsofcoinage01cochuoft',
		file: '.cache/books/cochran-patrick-1876-1.pdf',
		offset: 224
	},
	'prinsep-1834': {
		citation:
			'Prinsep, J. (1834). Useful Tables, Forming an Appendix to the Journal of the Asiatic Society, part 1: Coins, Weights, and Measures of British India. Calcutta: Baptist Mission Press',
		url: 'https://archive.org/details/usefultablesfor00pringoog',
		file: '.cache/books/prinsep-1834.pdf',
		offset: 17
	},
	/**
	 * The same scan's first part, on the Musulman system (printed pp. 17–18 are PDF pp. 28–29):
	 * the Mughal rupee's assays (R-042). Its own entry because the tables' offset differs.
	 */
	'prinsep-1834-mughal': {
		citation:
			'Prinsep, J. (1834). Useful Tables, Forming an Appendix to the Journal of the Asiatic Society, part 1: Coins, Weights, and Measures of British India. Calcutta: Baptist Mission Press, pp. 17–18',
		url: 'https://archive.org/details/usefultablesfor00pringoog',
		file: '.cache/books/prinsep-1834.pdf',
		offset: 11
	},
	'morales-sachs-1990': {
		citation:
			'Morales, J. A. and Sachs, J. D. (1990). The Emergence of Hyperinflation, 1982–85. In Sachs, J. D. (ed.), Developing Country Debt and Economic Performance, vol. 2. University of Chicago Press',
		url: 'https://www.nber.org/system/files/chapters/c8938/c8938.pdf',
		file: '.cache/research/R-174/oth/c8938.pdf',
		offset: -223
	},
	'wagner-diaz-2008': {
		citation:
			'Wagner, G. and Díaz, J. (2008). Inflación y tipo de cambio: Chile 1810–2005. Pontificia Universidad Católica de Chile, Documento de Trabajo 328',
		url: 'https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf',
		file: '.cache/research/R-174/oth/uc328.pdf',
		offset: 3
	},
	'michaely-1971': {
		citation:
			'Michaely, M. (1971). Israel’s Foreign Exchange Rate System. Maurice Falk Institute for Economic Research in Israel',
		url: 'https://en.falk.huji.ac.il/sites/default/files/falk/files/foratesystem.pdf',
		file: '.cache/books/michaely-1971.pdf',
		offset: 20
	},
	// R-014. Exchange rates of the 1940s.
	'un-syb-1948': {
		citation: 'United Nations (1949). Statistical Yearbook 1948, table 140',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1948',
		file: '.cache/books/un-syb-1948.pdf',
		offset: 1
	},
	// R-014. The quotes were read on the page images.
	'ch-stj-1918': {
		citation: 'Eidg. Statistisches Bureau (1919). Statistisches Jahrbuch der Schweiz 1918. Berne',
		url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/346115/master',
		file: '.cache/books/ch-stj-1918.pdf',
		offset: 8
	},
	'ch-stj-1919': {
		citation: 'Eidg. Statistisches Bureau (1920). Statistisches Jahrbuch der Schweiz 1919. Berne',
		url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/346117/master',
		file: '.cache/books/ch-stj-1919.pdf',
		offset: 7
	},
	'ch-stj-1920': {
		citation: 'Eidg. Statistisches Bureau (1921). Statistisches Jahrbuch der Schweiz 1920. Berne',
		url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/346119/master',
		file: '.cache/books/ch-stj-1920.pdf',
		offset: 7
	},
	// The Estonian mark, 1919–27 (R-014). The tables were read on the page images. Free to read at DIGAR.
	'eesti-majandus-1921-01': {
		citation: 'Eesti marga wabakurs, Eesti Majandus (Tallinn), no. 1, January 1921',
		url: 'https://www.digar.ee/arhiiv/et/perioodika/27782',
		file: '.cache/books/eesti-majandus-1921-01.pdf'
	},
	'ee-statistika-1922-03': {
		citation:
			'Riigi Statistika Keskbüroo, Eesti Statistika: kuukiri (Recueil mensuel), 1922, no. 3–4',
		url: 'https://www.digar.ee/arhiiv/et/perioodika/29763',
		file: '.cache/books/ee-statistika-1922-03.pdf',
		offset: 1
	},
	'ee-statistika-1922-09': {
		citation:
			'Riigi Statistika Keskbüroo, Eesti Statistika: kuukiri (Recueil mensuel), 1922, no. 9–11',
		url: 'https://www.digar.ee/arhiiv/et/perioodika/29766',
		file: '.cache/books/ee-statistika-1922-09.pdf',
		offset: 2
	},
	'ee-statistika-1928-02': {
		citation:
			'Riigi Statistika Keskbüroo, Eesti Statistika: kuukiri (Recueil mensuel), February 1928',
		url: 'https://www.digar.ee/arhiiv/et/download/134558',
		file: '.cache/books/ee-statistika-1928-02.pdf',
		offset: -62
	},
	'ssb-aarbok-1923': {
		citation:
			'Det Statistiske Centralbyrå (1924). Statistisk årbok for Kongeriket Norge 1923. Oslo',
		url: 'https://www.ssb.no/a/histstat/aarbok/1923.pdf',
		file: '.cache/books/ssb-aarbok-1923.pdf',
		offset: 30
	},
	'ssb-aarbok-1924': {
		citation:
			'Det Statistiske Centralbyrå (1925). Statistisk årbok for Kongeriket Norge 1924. Oslo',
		url: 'https://www.ssb.no/a/histstat/aarbok/1924.pdf',
		file: '.cache/books/ssb-aarbok-1924.pdf',
		offset: 30
	},
	'ssb-aarbok-1926-27': {
		citation:
			'Det Statistiske Centralbyrå (1927). Statistisk årbok for Kongeriket Norge 1926 og 1927. Oslo',
		url: 'https://www.ssb.no/a/histstat/aarbok/1926-1927.pdf',
		file: '.cache/books/ssb-aarbok-1926-27.pdf',
		offset: 20
	},
	// R-014: three theses on the money of the First World War, read on their page images.
	'djoulizibaritch-1925': {
		citation:
			'Djoulizibaritch, D. (1925). Le dinar serbe: l’évolution financière de la Serbie depuis 1914. Paris (thesis)',
		url: 'https://archive.org/details/IA41547423_0059',
		file: '.cache/books/djoulizibaritch-1925.pdf',
		offset: 16
	},
	'balan-1925': {
		citation: 'Balan, A. G. (1925). Les fluctuations du change roumain depuis 1914. Paris (thesis)',
		url: 'https://archive.org/details/IA41547423_0049',
		file: '.cache/books/balan-1925.pdf',
		offset: 2
	},
	'beyda-1921': {
		citation: 'Sidbon Beyda, B. (1921). La question monétaire au Maroc. Paris (thesis)',
		url: 'https://archive.org/details/IA41552825_0042',
		file: '.cache/books/beyda-1921.pdf',
		offset: 2
	},
	'jankovich-1925': {
		citation: 'Jankovich, B. (1925). A papirpénz inflációja és értéke. Közgazdasági Szemle',
		url: 'https://real.mtak.hu/241807/',
		file: '.cache/books/jankovich-1925.pdf',
		offset: -2
	},
	'karnups-lv-1920-40': {
		citation:
			'Karnups, V. P. Economic and financial developments in Latvia (1920–1940). Riga: Latvijas Banka',
		url: 'https://www.bank.lv/images/stories/pielikumi/publikacijas/citaspublikacijas/Karnups_EN.pdf',
		file: '.cache/books/karnups-lv-1920-40.pdf',
		offset: -23
	},
	'lon-course-1946': {
		citation:
			'League of Nations (1946). The Course and Control of Inflation: A Review of Monetary Experience in Europe after World War I',
		url: 'https://deriv.nls.uk/dcn23/1903/1716/190317167.23.pdf',
		file: '.cache/books/lon-course-1946.pdf',
		offset: 8
	},
	'yoo-2008': {
		citation: 'Yoo, J. (2008). Korea’s Rapid Export Expansion: When and How It Started. KDI School',
		url: 'https://mes.re.kr/aFiles/2017/monthly_1493707686.pdf',
		file: '.cache/books/yoo-2008.pdf',
		offset: 1
	},
	'bcb-historia-monetaria-t2': {
		citation:
			'Banco Central de Bolivia, Historia monetaria de Bolivia, vol. 2: Del régimen monetario liberal al nuevo modelo económico, 1875–2013',
		url: 'https://archive.org/details/historia-monetaria-de-bolivia-t-2',
		file: '.cache/books/bcb-historia-monetaria-t2.pdf',
		offset: 2
	},
	'boc-dollar-1854-1914': {
		citation:
			'Powell, J. (2005). A History of the Canadian Dollar. Ottawa: Bank of Canada. Chapter “The Canadian Dollar under the Gold Standard (1854–1914)”',
		url: 'https://www.bankofcanada.ca/wp-content/uploads/2010/07/1854-1914.pdf',
		file: '.cache/books/boc-dollar-1854-1914.pdf',
		offset: -32
	},
	'un-syb-1955': {
		citation: 'United Nations (1955). Statistical Yearbook 1955',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1955',
		file: '.cache/books/un-syb-1955.pdf',
		offset: 0
	},
	// The publisher's own scan, on Western Washington University's repository (R-043). Printed page
	// p is PDF page p + 52.
	// Printed page p is PDF page p - 174. The PDF names neither its journal nor its year.
	// The publisher's free preview of 93 pages: the front matter and pp. 1–55.
	'crusafont-2013': {
		citation:
			'Crusafont, M., Balaguer, A. M. & Grierson, P. (2013). Medieval European Coinage 6: The Iberian Peninsula. Cambridge: Cambridge University Press',
		url: 'https://www.cambridge.org/9780521260145',
		file: '.cache/books/crusafont-2013-preview.pdf',
		offset: 36
	},
	// Printed page p is PDF page p - 280.
	'hansen-rong-2013': {
		citation:
			'Hansen, V. and Rong, X. (2013). How the Residents of Turfan used Textiles as Money, 273–796 CE. Journal of the Royal Asiatic Society 23 (2), 281–305',
		url: 'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20XINJIANG%20RONG.pdf',
		file: '.cache/books/hansen-rong-2013.pdf',
		offset: -280
	},
	'radic-2016': {
		citation:
			'Radić, V. R. (2016). Новац српске деспотовине. Doctoral thesis, University of Belgrade',
		url: 'https://fedorabg.bg.ac.rs/fedora/get/o:15800/bdef:Content/get',
		file: '.cache/books/radic-2016.pdf',
		offset: 12
	},
	'kluge-2008': {
		citation:
			'Kluge, B. (2008). Die Münzprägung in Brandenburg-Preußen von den Anfängen um 1150 bis zum Ende des Königreiches Preußen 1918. Das Kabinett 10, Berlin, 213–277',
		url: 'https://www.klugenumismatik.de/pdfs/3_Brandenburg-Preussen/169a.pdf',
		file: '.cache/books/kluge-2008.pdf',
		offset: -212
	},
	'huffman-1995': {
		citation:
			'Huffman, J. P. (1995). Documentary Evidence of Anglo-German Currency Movement in the Central Middle Ages: Cologne and English Sterling. British Numismatic Journal, 65, 32–45',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1995_BNJ_65_5.pdf',
		file: '.cache/books/huffman-1995.pdf',
		offset: -31
	},
	'diepenbach-1940': {
		citation:
			'Diepenbach, W. (1940). Ein mittelalterlicher Münzfund am Fuße der rheinseitigen Stadtmauer zu Mainz. Deutsche Münzblätter, 453/454',
		url: 'https://sbc.org.pl/Content/661786/PDF/Gd37-1940-453_454-0001.pdf',
		file: '.cache/books/diepenbach-1940.pdf',
		offset: -128
	},
	'zamanillo-1988': {
		citation:
			'Zamanillo Arizabalo, M. Á. (1988). Circulación monetaria y sistemas de pago en Navarra en los siglos X a XIII. Príncipe de Viana, Anejo 8, 239–245',
		url: 'https://www.culturanavarra.es/uploads/files/Anejo%208/APV8_25_239-245.pdf',
		file: '.cache/books/zamanillo-1988.pdf',
		offset: -238
	},
	'carrasco-2011': {
		citation:
			'Carrasco, J. (2011). El impuesto del monedaje en el reino de Navarra (ca. 1243–1355): fiscalidad, demografía, historia monetaria. Príncipe de Viana 252, 55–161',
		url: 'https://www.culturanavarra.es/uploads/files/04_Carrasco%20RPV%20252%20WEB.pdf',
		file: '.cache/books/carrasco-2011.pdf',
		offset: -54
	},
	// No offset: the quotes are in the catalogue at the end, nos. 93–94.
	'moneda-navarra-2001': {
		citation: 'La moneda en Navarra (Gobierno de Navarra and Caja Navarra, 2001), catalogue',
		url: 'https://www.fundacioncajanavarra.es/wp-content/uploads/sites/2/2026/08/navarra__la-moneda-en-navarra.pdf',
		file: '.cache/books/moneda-navarra-2001.pdf'
	},
	'ibanez-navarra-2': {
		citation:
			'Ibáñez Artica, M. Catálogo numismático de Navarra II: Monetarios (Dialnet, article 78976)',
		url: 'https://dialnet.unirioja.es/descarga/articulo/78976.pdf',
		file: '.cache/books/dialnet-78976.pdf',
		offset: -174
	},
	'bracey-kushan-production': {
		citation: 'Bracey, R. A Model of Kushan Coin Production (the author’s draft, c. 2015)',
		url: 'https://www.researchgate.net/publication/282333415_A_Model_of_Kushan_Coin_Production',
		file: '.cache/books/bracey-kushan-production.pdf',
		offset: 0
	},
	'bracey-oddy-2010': {
		citation:
			'Bracey, R., & Oddy, W. A. (2010). The Analysis of Kushan Period Gold Coins by Specific Gravity. Gandharan Studies 4 (the authors’ copy, with its own page numbers)',
		url: 'https://www.academia.edu/2078793/The_Analysis_of_Kushan_Period_Gold_Coins_by_Specific_Gravity',
		file: '.cache/books/bracey-oddy-2010.pdf',
		offset: 0
	},
	// A scan without a text layer, read by OCR. Printed page p is PDF page p - 274.
	'oddy-cribb-1998': {
		citation:
			'Oddy, W. A., & Cribb, J. (1998). Debasement and Sequence of Late Kushana Gold Coins. In A. K. Jha & S. Garg (Eds.), Ex Moneta: Essays on Numismatics in Honour of Dr David W. MacDowall',
		url: 'https://www.academia.edu/31680094',
		file: '.cache/books/cribb-oddy-1998.pdf',
		offset: -274
	},
	// Printed page p is PDF page p - 127.
	'tandon-swabi-2023': {
		citation:
			'Tandon, P. (2023). A Hoard of Kushan Gold Coins from Swabi. In H. Wang & R. Bracey (Eds.), Look at the Coins! Oxford: Archaeopress',
		url: 'https://coinindia.com/Swabi%20Hoard.pdf',
		file: '.cache/books/tandon-swabi-2023.pdf',
		offset: -127
	},
	'bracey-kushan-2016': {
		citation:
			'Bracey, R. (2016). Kushan Dynasty iv. Coinage of the Kushans. Encyclopædia Iranica (PDF of the online article)',
		url: 'https://www.iranicaonline.org/articles/kushan-dynasty-04',
		file: '.cache/books/iranica-kushan-coinage.pdf',
		offset: 0
	},
	'peng-1994': {
		citation:
			'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.). Center for East Asian Studies, Western Washington University',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		file: '.cache/books/PengXinwei_A_MonetaryHistoryofChinacomplete.pdf',
		offset: 52,
		// Footnote marks the text layer reads as "^®" inside a sentence.
		fixes: [
			['silver.^® Evidently', 'silver. Evidently'],
			['silver.^® By the end', 'silver. By the end']
		]
	},
	// The same book, whose numbering runs one page behind before the plates of Tang coins.
	'peng-1994-early': {
		citation:
			'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.). Center for East Asian Studies, Western Washington University',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		file: '.cache/books/PengXinwei_A_MonetaryHistoryofChinacomplete.pdf',
		offset: 51
	},
	// A scan without a text layer, read by OCR. Printed page p is PDF page p + 62.
	'china-compendium': {
		citation:
			'National Bureau of Statistics of China, Department of Comprehensive Statistics (2010). China Compendium of Statistics 1949–2008 (Xin Zhongguo liushi nian tongji ziliao huibian). China Statistics Press',
		url: 'https://openlibrary.org/works/OL23455322W',
		file: '.cache/books/china-compendium-2010.pdf',
		offset: 62,
		ocrPages: [24]
	},
	// The 1974 reprint, on Western Washington University's repository. Printed page p is PDF page p + 17.
	'ten-great-years': {
		citation:
			'State Statistical Bureau (1960). Ten Great Years: Statistics of the Economic and Cultural Achievements of the People’s Republic of China. Foreign Languages Press (reprinted 1974, Center for East Asian Studies, Western Washington University)',
		url: 'https://mabel.wwu.edu/do/3a80e827-09b3-4306-9db9-a639492269c6',
		file: '.cache/books/ten-great-years-1960.pdf',
		offset: 17
	},
	// On Western Washington University's repository. Printed page p is PDF page p + 15.
	'price-of-rice': {
		citation:
			'Cheung, S. (2008). The Price of Rice: Market Integration in Eighteenth-Century China. Center for East Asian Studies, Western Washington University',
		url: 'https://mabel.wwu.edu/do/95cab2cf-37dd-4763-be6d-40db0734a9ee',
		file: '.cache/books/price-of-rice-2008.pdf',
		offset: 15
	},
	// Shanghai's gazetteer (R-039); cited by PDF page.
	'shanghai-gazetteer': {
		citation: '上海通志 (Shanghai Gazetteer), Shanghai Municipal People’s Government, chapter 16',
		url: 'https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf',
		file: '.cache/books/shanghai-gazetteer.pdf',
		offset: 0
	},
	// Trajan's denarii assayed by synchrotron (R-047). Zenodo record 7997691 gives CC BY 4.0; the PDF
	// carries the publisher's copyright notice, so it is quoted, not extracted.
	'rodrigues-2011': {
		citation:
			'Rodrigues, M., Cappa, F., Schreiner, M., Ferloni, P., Radtke, M., Reinholz, U., Woytek, B., & Alram, M. (2011). Further metallurgical analyses on silver coins of Trajan (AD 98–117). Journal of Analytical Atomic Spectrometry, 26, 984–991',
		url: 'https://zenodo.org/records/7997691',
		file: '.cache/books/rodrigues-2011.pdf',
		offset: -983
	},
	// Exchange controls after 1998 (R-004). imf.org refuses scripted downloads: save these by hand
	// from the URLs into .cache/books/. Each offset is for the staff report, whose pages are cited.
	'imf-cr-17-80': {
		citation:
			'International Monetary Fund, Nigeria: 2017 Article IV Consultation (IMF Country Report No. 17/80)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1780.pdf',
		file: '.cache/books/imf-cr-17-80.pdf',
		offset: 5
	},
	// R-004: Libya 2016–2019 and Turkmenistan 2017–2019.
	'wb-mpo-lby-2020': {
		citation: 'World Bank, Libya (Macro Poverty Outlook, October 2020)',
		url: 'https://thedocs.worldbank.org/en/doc/314751603047345007-0280022020/original/10mpoam20libyalbykcm.pdf',
		file: '.cache/books/wb-mpo-lby-2020.pdf',
		offset: -163
	},
	// R-008: how far Burundi's official rate is from the market's.
	// R-008. Read from a copy in the user's cache. Printed p. 5 is PDF p. 14.
	'afdb-eri-2025': {
		citation:
			'African Development Bank Group (2025), State of Eritrea: Interim Country Strategy Paper (2025–2027)',
		url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/eritrea_interim_country_strategy_paper_2025-2027.pdf',
		file: '.cache/books/afdb-eritrea-2025.pdf',
		offset: 9
	},
	'wb-mpo-bdi-2026-10': {
		citation: 'World Bank, Macro Poverty Outlook, October 2026: Burundi',
		url: 'https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-bdi.pdf',
		file: '.cache/books/wb-mpo-bdi-2026-10.pdf',
		offset: 0
	},
	'wb-mpo-eth-2026-10': {
		citation: 'World Bank, Macro Poverty Outlook, October 2026: Ethiopia',
		url: 'https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-eth.pdf',
		file: '.cache/books/wb-mpo-eth-2026-10.pdf',
		offset: 0
	},
	// R-008: Turkmenistan's parallel market. The PDFs print no page numbers.
	'ebrd-tr-2020-tkm': {
		citation: 'EBRD, Transition Report 2020–21, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2020/country-assessments-2020-21/central-asia/Transition-Report-2020-21-Turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2020-tkm.pdf',
		offset: 0
	},
	'ebrd-tr-2021-tkm': {
		citation: 'EBRD, Transition Report 2021–22, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2021/country-assessments-2021-22/central-asia/Transition-Report-2021-22-Turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2021-tkm.pdf',
		offset: 0
	},
	'ebrd-tr-2022-tkm': {
		citation: 'EBRD, Transition Report 2022–23, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2022/country-assessments-2022-23/central-asia/Transition-Report-2022-23-Turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2022-tkm.pdf',
		offset: 0
	},
	'ebrd-tr-2023-tkm': {
		citation: 'EBRD, Transition Report 2023–24, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2023/country-assessments-2023-24/central-asia/Transition-Report-2023-24-Turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2023-tkm.pdf',
		offset: 0
	},
	// R-008: Burma's parallel market.
	'wb-mmr-2025-12': {
		citation: 'World Bank, Myanmar Economic Monitor, December 2025: Surviving, Not Thriving',
		url: 'https://documents1.worldbank.org/curated/en/099120625204042781/pdf/P507203-7c4662b6-c1d8-4c3c-9b0c-d4835f2763cb.pdf',
		file: '.cache/books/wb-mmr-2025-12.pdf',
		offset: 10
	},
	'wb-mmr-2026-12': {
		citation:
			'World Bank, Myanmar Economic Monitor, December 2026: Navigating a Higher-Cost Economy',
		url: 'https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf',
		file: '.cache/books/wb-mmr-2026-12.pdf',
		offset: 11
	},
	'ebrd-tr-2018-tkm': {
		citation: 'EBRD, Transition Report 2018–19, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/documents/oce/transition-report-201819-turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2018-tkm.pdf',
		offset: 0
	},
	'ebrd-tr-2019-tkm': {
		citation: 'EBRD, Transition Report 2019–20, country assessment: Turkmenistan',
		url: 'https://www.ebrd.com/documents/oce/transition-report-201920-turkmenistan.pdf',
		file: '.cache/books/ebrd-tr-2019-tkm.pdf',
		offset: 0
	},
	// R-005: the new zaïre's start date.
	'iso-4217-67': {
		citation: 'ISO 4217 Maintenance Agency, Amendment Number 67 (1993)',
		url: 'https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl_currency_iso_amendment_67.pdf',
		file: '.cache/books/iso-4217-67.pdf',
		offset: 0
	},
	'imf-cr-18-117': {
		citation:
			'International Monetary Fund, Republic of Uzbekistan: 2018 Article IV Consultation (IMF Country Report No. 18/117)',
		url: 'https://www.imf.org/-/media/Files/Publications/CR/2018/cr18117.ashx',
		file: '.cache/books/imf-cr-18-117.pdf',
		offset: 5
	},
	'imf-cr-19-92': {
		citation:
			'International Monetary Fund, Nigeria: 2019 Article IV Consultation (IMF Country Report No. 19/92)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2019/1ngaea2019001.pdf',
		file: '.cache/books/imf-cr-19-92.pdf',
		offset: 5
	},
	'imf-cr-21-33': {
		citation:
			'International Monetary Fund, Nigeria: 2020 Article IV Consultation (IMF Country Report No. 21/33)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2021/english/1ngaea2021001.pdf',
		file: '.cache/books/imf-cr-21-33.pdf',
		offset: 4
	},
	'imf-cr-22-33': {
		citation:
			'International Monetary Fund, Nigeria: 2021 Article IV Consultation (IMF Country Report No. 22/33)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2022/english/1ngaea2022001.pdf',
		file: '.cache/books/imf-cr-22-33.pdf',
		offset: 4
	},
	'imf-cr-23-93': {
		citation:
			'International Monetary Fund, Nigeria: 2022 Article IV Consultation (IMF Country Report No. 23/93)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2023/english/1ngaea2023001.pdf',
		file: '.cache/books/imf-cr-23-93.pdf',
		offset: 4
	},
	// Printed in roman numerals at the front: cited by its PDF page.
	'wb-nigeria-2023-06': {
		citation: 'World Bank, Nigeria Development Update, June 2023: Seizing the opportunity',
		url: 'https://documents1.worldbank.org/curated/en/099062623065078024/pdf/P17990608d087c05f0868f041fca331108b.pdf',
		file: '.cache/books/wb-nigeria-development-update-2023-06.pdf',
		offset: 0
	},
	'imf-cr-22-92': {
		citation:
			'International Monetary Fund, Argentina: Staff Report for the 2022 Article IV Consultation and Request for an Extended Arrangement (IMF Country Report No. 22/92)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2022/english/1argea2022001.pdf',
		file: '.cache/books/imf-cr-22-92.pdf',
		offset: 5
	},
	// R-008: market rates by the year.
	'masaoud-almhjobe-2021': {
		citation:
			'Masaoud & Almhjobe (2021). The parallel market for foreign exchange: the Libyan dinar against the US dollar. Sebha University Journal of Pure & Applied Sciences, 20(4)',
		url: 'https://sebhau.edu.ly/journal/jopas/article/view/1666',
		file: '.cache/books/masaoud-almhjobe-2021.pdf',
		offset: -32
	},
	'imf-cr-17-73': {
		citation:
			'International Monetary Fund, Republic of South Sudan: 2016 Article IV Consultation (IMF Country Report No. 17/73)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1773.pdf',
		file: '.cache/books/imf-cr-17-73.pdf',
		offset: 5
	},
	'imf-cr-22-266': {
		citation:
			'International Monetary Fund, Republic of South Sudan: 2022 Article IV Consultation (IMF Country Report No. 22/266)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2022/english/1ssdea2022001.pdf',
		file: '.cache/books/imf-cr-22-266.pdf',
		offset: 5
	},
	// R-008, R-021. Read from a copy in the user's cache; its file has a text layer.
	'kdi-2024-06': {
		citation:
			'Lee, S., Nam, J. & Choi, J. Y. (2024). 북한의 시장가격체계 분석과 정책적 시사점 (Market Price System in North Korea: Policy Perspectives). KDI Research Monograph 2024-06',
		url: 'https://www.kdi.re.kr/research/reportView?pub_no=18854',
		file: '.cache/books/kdi-18854-2.pdf',
		offset: 13
	},
	// R-093. Read from a copy in the user's cache; its scan has a text layer.
	'bezanson-1951': {
		citation:
			'Bezanson, A. (1951). Prices and Inflation during the American Revolution: Pennsylvania, 1770–1790. University of Pennsylvania Press',
		url: 'https://archive.org/details/pricesinflationd0000anne',
		file: '.cache/books/bezanson-prices-inflation-american-revolution-1951.pdf',
		offset: 18
	},
	// R-021. Read from a copy in the user's cache.
	'bok-2026-32': {
		citation:
			'Lim, S. (2026). 최근 북한 시장의 물가·환율 급등 배경과 시사점 (The recent surge in North Korea’s market prices and exchange rate). BOK 이슈노트 No. 2026-32, Bank of Korea',
		url: 'https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=11067249&menuNo=200433',
		file: '.cache/books/bok-issue-note-2026-32.pdf',
		offset: 0
	},
	'kdi-review-2026-01': {
		citation:
			'Nam, J. (2026). 2025년 북한 시장 환율⋅물가 평가 및 전망 (North Korea’s market exchange rates and prices in 2025). KDI 북한경제리뷰, January 2026',
		url: 'https://www.kdi.re.kr/research/monNorth?pub_no=19058',
		file: '.cache/books/kdi-review-2026-01.pdf',
		offset: 5
	},
	'imf-cr-26-150': {
		citation:
			'International Monetary Fund, Burundi: 2026 Article IV Consultation (IMF Country Report No. 26/150)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1bdiea2026001.pdf',
		file: '.cache/books/imf-cr-26-150.pdf',
		offset: 4
	},
	'imf-cr-19-153': {
		citation:
			'International Monetary Fund, Republic of South Sudan: 2019 Article IV Consultation (IMF Country Report No. 19/153)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2019/1ssdea2019001.pdf',
		file: '.cache/books/imf-cr-19-153.pdf',
		offset: 5
	},
	'imf-cr-21-246': {
		citation:
			'International Monetary Fund, Republic of South Sudan: First Review under the Staff-Monitored Program (IMF Country Report No. 21/246)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2021/english/1ssdea2021002.pdf',
		file: '.cache/books/imf-cr-21-246.pdf',
		offset: 3
	},
	'imf-cr-25-189': {
		citation:
			'International Monetary Fund, The Federal Democratic Republic of Ethiopia: Selected Issues (IMF Country Report No. 25/189)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025003-source-pdf.pdf',
		file: '.cache/books/imf-cr-25-189.pdf',
		offset: 1
	},
	'imf-cr-25-188': {
		citation:
			'International Monetary Fund, The Federal Democratic Republic of Ethiopia: 2025 Article IV Consultation (IMF Country Report No. 25/188)',
		url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025002-source-pdf.pdf',
		file: '.cache/books/imf-cr-25-188.pdf',
		offset: 5
	},
	'fed-bms-1914-1941': {
		citation:
			'Board of Governors of the Federal Reserve System, Banking and Monetary Statistics, 1914–1941',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38',
		file: '.cache/sources/BMS14-41_complete.pdf',
		offset: -1
	},
	'fed-bms-1943-part-2': {
		citation:
			'Board of Governors of the Federal Reserve System, Banking and Monetary Statistics, Part II (1943)',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38',
		file: '.cache/sources/bms_pt2_1943.pdf'
	},
	'fed-bms-1941-1970': {
		citation:
			'Board of Governors of the Federal Reserve System, Banking and Monetary Statistics, 1941–1970',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1941-1970-41',
		file: '.cache/sources/BMS41-70_complete.pdf'
	},
	// Roman money and prices (M5). Free copies: open access, or from the author or publisher.
	'scheidel-2008': {
		citation:
			'Scheidel, W. (2008). Real wages in Roman Egypt: A contribution to recent work on pre-modern living standards (Princeton/Stanford Working Papers in Classics)',
		url: 'https://www.ancientportsantiques.com/wp-content/uploads/Documents/AUTHORS/Scheidel2008-Wages.pdf',
		file: '.cache/books/scheidel-2008-real-wages-roman-egypt.pdf',
		offset: 0
	},
	'harper-2016': {
		citation:
			'Harper, K. (2016). People, plagues, and prices in the Roman world: The evidence from Egypt. Journal of Economic History, 76(3), 803–839',
		url: 'https://doi.org/10.1017/S0022050716000826',
		file: '.cache/books/harper-2016-people-plagues-prices.pdf',
		offset: -802
	},
	'kelly-2021': {
		citation:
			'Kelly, P. V. (2021). Third-century price inflation reassessed. Theoretical Roman Archaeology Journal, 4(1), 5',
		url: 'https://doi.org/10.16995/traj.4338',
		file: '.cache/books/kelly-2021-third-century-price-inflation.pdf',
		offset: 0
	},
	'kropff-2016': {
		citation:
			'Kropff, A. (2016). An English translation of the Edict on Maximum Prices, also known as the Price Edict of Diocletian (Version 2.1)',
		url: 'https://kark.uib.no/antikk/dias/priceedict.pdf',
		file: '.cache/books/kropff-2016-edict.pdf',
		offset: 0
	},
	// The English penny before 1209: free PDFs of the British Numismatic Journal (© the British
	// Numismatic Society) and the Numismatic Chronicle (© the Royal Numismatic Society).
	'naismith-2010': {
		citation:
			'Naismith, R. (2010). The coinage of Offa revisited. British Numismatic Journal, 80, 76–106',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2010_BNJ_80_4.pdf',
		file: '.cache/books/naismith-2010.pdf',
		offset: -74
	},
	'lyon-1969': {
		citation:
			'Lyon, S. (1969). Historical problems of Anglo-Saxon coinage (3): Denominations and weights. British Numismatic Journal, 38, 204–222',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1969_BNJ_38_18.pdf',
		file: '.cache/books/lyon-1969.pdf',
		offset: -203
	},
	'mackay-2015': {
		citation:
			'MacKay, W. A. (2015). The coinage of Burgred of Mercia 852–874. British Numismatic Journal, 85, 101–237',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2015_BNJ_85_3.pdf',
		file: '.cache/books/mackay-2015.pdf',
		offset: -100
	},
	'mackay-2019': {
		citation:
			'MacKay, W. A. (2019). The London Monogram coinage of Alfred the Great and the Danelaw. British Numismatic Journal, 89, 19–60',
		url: 'https://www.britnumsoc.org/images/Annual_BNJ/2019v89/02.pdf',
		file: '.cache/books/mackay-2019.pdf',
		offset: -18
	},
	'blunt-1974': {
		citation:
			'Blunt, C. E. (1974). The coinage of Athelstan, 924–939: A survey. British Numismatic Journal, 42, 35–158',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1974_BNJ_42_6.pdf',
		file: '.cache/books/blunt-1974.pdf',
		offset: -34
	},
	// Edgar's reform of c. 973 (R-044). Printed p. 52 is PDF p. 18.
	// What labourers were paid at Westminster, 1342–48 (R-034). Printed p. 78 is PDF p. 89. © 2020,
	// the publisher's preview; figures cited as facts.
	'ayers-2020': {
		citation:
			'Ayers, T. (ed.), with M. Jurkowski (2020). The Fabric Accounts of St Stephen’s Chapel, Westminster, 1292–1396, vol. I. London Record Society; Boydell Press',
		url: 'https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf',
		file: '.cache/books/ayers-2020.pdf',
		offset: 11
	},
	// The florin's price in silver, 1292–1323 (R-077). Turner: printed p. 118 is PDF p. 228. The Patent
	// Rolls: printed p. 205 is PDF p. 219. Schäfer: the introduction's starred pages, p. 127* being PDF
	// p. 145; the scan has no text layer, and its 3 and 8 are alike, so digits were read by eye.
	'turner-1841': {
		citation:
			'Turner, T. H. (ed.) (1841). Manners and Household Expenses of England in the Thirteenth and Fifteenth Centuries. London: Roxburghe Club',
		url: 'https://archive.org/details/cu31924027939820',
		file: '.cache/books/turner-1841.pdf',
		offset: 110,
		fixes: [['Ixviij.', 'lxviij.']]
	},
	'patent-rolls-1313': {
		citation:
			'Calendar of the Patent Rolls: Edward II, 1313–1317 (1898). London: Public Record Office',
		url: 'https://archive.org/details/calendarofpaten02grea',
		file: '.cache/books/patent-rolls-1313.pdf',
		offset: 14
	},
	'schafer-1911': {
		citation:
			'Schäfer, K. H. (1911). Die Ausgaben der apostolischen Kammer unter Johann XXII. Paderborn: Schöningh, introduction (starred pages)',
		url: 'https://archive.org/details/dieausgabendera00schgoog',
		file: '.cache/books/schafer-1911.pdf',
		offset: 18,
		fixes: [
			[
				'6 s, venet. gross. = 8 fi., 24 venet. gross. = 1 fi.',
				'6 s. venet. gross. = 3 fl., 24 venet. gross. = 1 fl.'
			],
			['2 s, venet. gross. arg. = 1 fi.', '2 s. venet. gross. arg. = 1 fl.'],
			['(24 venet.) = 1 fi.', '(24 venet.) = 1 fl.']
		]
	},
	// Rogers' decennial averages of labourers' day wages (R-034). Public domain; the University of
	// Toronto scans. Printed p. 524 is PDF p. 550 in vol. IV, p. 673 PDF p. 699 in vol. V. The
	// text layer garbles the tables' fractions, so their figures are read from the page images and
	// only the headings and prose are quoted.
	// Rogers vols. I and II (1866): printed p. 321 of vol. I is PDF p. 343 (Toronto's scan); printed
	// p. 273 of vol. II is PDF p. 295 (Cornell's scan).
	'rogers-1866': {
		citation:
			'Rogers, J. E. T. (1866). A History of Agriculture and Prices in England, vol. I, 1259–1400. Oxford: Clarendon Press',
		url: 'https://archive.org/details/historyofagricul01rogeuoft',
		file: '.cache/books/rogers-1866.pdf',
		offset: 22
	},
	'rogers-1866-2': {
		citation:
			'Rogers, J. E. T. (1866). A History of Agriculture and Prices in England, vol. II, 1259–1400. Oxford: Clarendon Press',
		url: 'https://archive.org/details/cu31924052143736',
		file: '.cache/books/rogers-1866-2.pdf',
		offset: 22
	},
	'rogers-1882': {
		citation:
			'Rogers, J. E. T. (1882). A History of Agriculture and Prices in England, vol. IV, 1401–1582. Oxford: Clarendon Press',
		url: 'https://archive.org/details/historyofagricul04rogeuoft',
		file: '.cache/books/rogers-1882.pdf',
		offset: 26
	},
	'rogers-1887': {
		citation:
			'Rogers, J. E. T. (1887). A History of Agriculture and Prices in England, vol. V, 1583–1702. Oxford: Clarendon Press',
		url: 'https://archive.org/details/historyofagricul05rogeuoft',
		file: '.cache/books/rogers-1887.pdf',
		offset: 26
	},
	// Vol. VII (1902), edited by Rogers' son after his death: the entries for 1703–1793 with no
	// averages (R-083). Printed p. 493 is PDF p. 513.
	// Bowley (1900): the table of agricultural wages is a fold-out at the end (PDF p. 167, no
	// printed page), so its figures are read from the page image and the prose is quoted.
	// Printed p. 25 is PDF p. 39.
	'bowley-1900': {
		citation:
			'Bowley, A. L. (1900). Wages in the United Kingdom in the Nineteenth Century. Cambridge: Cambridge University Press',
		url: 'https://archive.org/details/wagesinunitedkin00bowl',
		file: '.cache/books/bowley-1900.pdf',
		offset: 14
	},
	// Bowley's Prices and Wages in the United Kingdom, 1914–1920 (Carnegie Endowment, 1921; the
	// University of Toronto's scan). Printed p. 172 is PDF p. 198.
	'bowley-1921': {
		citation:
			'Bowley, A. L. (1921). Prices and Wages in the United Kingdom, 1914–1920. Oxford: Clarendon Press (Carnegie Endowment for International Peace)',
		url: 'https://archive.org/details/priceswagesinuni00bowluoft',
		file: '.cache/books/bowley-1921.pdf',
		offset: 26
	},
	// The Board of Trade's 17th Abstract of Labour Statistics (HMSO, 1916; the University of
	// Southampton's scan). Printed p. 67 is PDF p. 91.
	'bot-abstract-1916': {
		citation:
			'Board of Trade (1916). Seventeenth Abstract of Labour Statistics of the United Kingdom (Cd. 8131). London: HMSO',
		url: 'https://archive.org/details/op1256333-1001',
		file: '.cache/books/bot-abstract-1916.pdf',
		offset: 24
	},
	// MAFF's report on safety, health, welfare and wages in agriculture to 30 September 1961 (HMSO,
	// 1962; the University of Southampton's scan). Printed pages are PDF pages.
	'maff-1962': {
		citation:
			'Ministry of Agriculture, Fisheries and Food (1962). Safety, Health, Welfare and Wages in Agriculture: report of proceedings under the Agricultural Wages Act, 1948, to 30 September 1961. London: HMSO',
		url: 'https://archive.org/details/op1265993-1001',
		file: '.cache/books/maff-1962.pdf',
		offset: 0
	},
	// Defra and the Welsh Assembly Government's Report on Wages in Agriculture, 2009 (TSO, 2011).
	// Printed p. 17 is PDF p. 19.
	'defra-2011': {
		citation:
			'Defra and Welsh Assembly Government (2011). Report on Wages in Agriculture, 1 January to 31 December 2009. London: The Stationery Office',
		url: 'https://www.gov.uk/government/publications/report-on-wages-in-agriculture-1-january-to-31-december-2009',
		file: '.cache/books/defra-2011.pdf',
		offset: 2
	},
	// Curtler's Short History of English Agriculture (Clarendon Press, 1909; the University of
	// Toronto's scan). Printed p. 348 is PDF p. 360.
	// Radner, "Hired labour in the Neo-Assyrian Empire" (SAAB 16, 2007), LMU Munich's open-access
	// copy. Printed p. 194 is PDF p. 10.
	// Pakkanen, "Building accounts, monumental construction projects and labour rates in the
	// Classical and Hellenistic periods" (Archaeopress, 2023): the author's final version in Royal
	// Holloway's repository, numbered from 1 like its PDF pages.
	// Rasmussen, "The economy of priestly perquisites in ancient Greek cult", C&M Supplementum 2
	// (2024), CC BY 3.0. Printed p. 34 is PDF p. 18.
	// West, "The cost of living in Roman Egypt", Classical Philology 11 (1916): JSTOR's Early
	// Journal Content on the Internet Archive. Printed p. 297 is PDF p. 6 (a JSTOR cover leads).
	'west-1916': {
		citation:
			'West, L. C. (1916). The cost of living in Roman Egypt. Classical Philology, 11(3), 293–314',
		url: 'https://archive.org/details/jstor-261854',
		file: '.cache/books/west-1916.pdf',
		offset: -291
	},
	'rasmussen-2024': {
		citation:
			'Rasmussen, A. H. (2024). The economy of priestly perquisites in ancient Greek cult. Classica et Mediaevalia, Supplementum 2, 17–53',
		url: 'https://tidsskrift.dk/classicaetmediaevalia/en/article/view/152429/195060',
		file: '.cache/books/rasmussen-2024.pdf',
		offset: -16
	},
	'pakkanen-2023': {
		citation:
			'Pakkanen, J. (2023). Building accounts, monumental construction projects and labour rates in the Classical and Hellenistic periods. In S. Barker et al. (Eds.), From Concept to Monument. Oxford: Archaeopress (author’s final version)',
		url: 'https://pure.royalholloway.ac.uk/ws/portalfiles/portal/56341214/Pakkanen-2023-author-final-version.pdf',
		file: '.cache/books/pakkanen-2023.pdf',
		offset: 0
	},
	// Farber, An Examination of Prices and Wages in Babylonia, ca. 2000–1600 B.C.E. (PhD
	// dissertation, University of Chicago, 2021), Knowledge@UChicago. Printed p. 155 is PDF p. 166.
	// Jursa, "Labor in Babylonia in the first millennium BC", in Steinkeller and Hudson (eds.),
	// Labor in the Ancient World (ISLET, 2015), pp. 345–396; the user's copy. Printed p. 359 is
	// PDF p. 15.
	// Cameron, Persepolis Treasury Tablets (OIP 65, University of Chicago, 1948), ISAC's free PDF.
	// Printed p. 36 is PDF p. 54. Its OCR garbles fractions, so the wage rows are cited with read().
	'englund-2011': {
		citation:
			'Englund, R. K. (2011). Accounting in proto-cuneiform. In K. Radner & E. Robson (eds), The Oxford Handbook of Cuneiform Culture, pp. 32–50. Oxford: Oxford University Press',
		url: 'https://cdli.earth/files-up/publications/englund2011a.pdf',
		file: '.cache/books/englund-2011.pdf',
		offset: -31
	},
	'englund-2012': {
		citation:
			'Englund, R. K. (2012). Equivalency values and the command economy of the Ur III period in Mesopotamia. In J. K. Papadopoulos & G. Urton (eds), The Construction of Value in the Ancient World, pp. 427–458. Los Angeles: Cotsen Institute of Archaeology Press',
		url: 'https://cdli.earth/files-up/publications/englund2012a.pdf',
		file: '.cache/books/englund-2012.pdf',
		offset: -426
	},
	'rathbone-vonreden-2015': {
		citation:
			'Rathbone, D. & von Reden, S. (2015). Mediterranean grain prices in classical antiquity. In R. J. van der Spek, B. van Leeuwen & J. L. van Zanden (eds.), A History of Market Performance: From Ancient Babylonia to the Modern World (Routledge), ch. 8, pp. 149–235',
		url: 'https://www.taylorfrancis.com/chapters/edit/10.4324/978131585237-10/mediterranean-grain-prices-classical-antiquity-dominic-rathbone-sitta-von-reden',
		// The chapter's text from the e-book (the user's copy), set as a PDF for checking; its
		// tables are images there, transcribed by eye and cited unchecked.
		file: '.cache/books/rathbone-vonreden-2015-ch8.pdf'
	},
	'ross-2023': {
		citation:
			'Ross, J. & Bettenay, L. (2023). Gold and silver: relative values in the ancient past. Cambridge Archaeological Journal 34(3), 403–420 (CC BY 4.0)',
		url: 'https://doi.org/10.1017/S0959774323000355',
		file: '.cache/books/ross-2023.pdf',
		offset: -402
	},
	'kleber-2016': {
		citation:
			'Kleber, K. (2016). The Kassite gold and the post-Kassite silver standards revisited. In K. Kleber & R. Pirngruber (eds.), Silver, Money and Credit: A Tribute to Robartus J. van der Spek (PIHANS 128), pp. 39–60. Leiden: Nederlands Instituut voor het Nabije Oosten',
		url: 'https://www.nino-leiden.nl/publication/silver-money-and-credit',
		file: '.cache/books/kleber-2016.pdf',
		offset: -32
	},
	'gelb-1991': {
		citation:
			'Gelb, I. J., Steinkeller, P. & Whiting, R. M. (1991). Earliest Land Tenure Systems in the Near East: Ancient Kudurrus (Oriental Institute Publications 104). Chicago: The Oriental Institute',
		url: 'https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/oip104_text.pdf',
		file: '.cache/books/gelb-1991.pdf',
		offset: 18
	},
	'hallock-1969': {
		citation:
			'Hallock, R. T. (1969). Persepolis Fortification Tablets (Oriental Institute Publications 92). Chicago: University of Chicago Press',
		url: 'https://isac.uchicago.edu/research/publications/oip/oip-92-persepolis-fortification-tablets',
		file: '.cache/books/hallock-1969.pdf',
		offset: 10
	},
	'cameron-1948': {
		citation:
			'Cameron, G. G. (1948). Persepolis Treasury Tablets (Oriental Institute Publications 65). Chicago: University of Chicago Press',
		url: 'https://isac.uchicago.edu/node/3228',
		file: '.cache/books/cameron-1948.pdf',
		offset: 18
	},
	// Jursa et al., Aspects of the Economic History of Babylonia in the First Millennium BC (AOAT 377,
	// Ugarit-Verlag, 2010), read from a copy in the user's cache. The scan has two printed pages to a
	// PDF page (pp. 442–443 are PDF p. 230), which no single offset describes, so quotes are looked
	// for anywhere in it.
	'jursa-2010': {
		citation:
			'Jursa, M., et al. (2010). Aspects of the Economic History of Babylonia in the First Millennium BC (AOAT 377). Münster: Ugarit-Verlag',
		url: 'https://keibi.uni-tuebingen.de/Record/KEI00122053',
		file: '.cache/books/jursa-2010.pdf',
		fixes: [
			['Iitres', 'litres'],
			['ofbarley', 'of barley']
		]
	},
	'indec-2016': {
		citation:
			'INDEC (14 January 2016). Consideraciones sobre el uso de Índices de Precios al Consumidor alternativos. Buenos Aires: Instituto Nacional de Estadística y Censos',
		url: 'https://www.indec.gob.ar/ftp/cuadros/economia/consideraciones_IPC_alternativos.pdf',
		file: '.cache/books/indec-ipc-alternativos-2016.pdf',
		offset: 0
	},
	'de-zwart-2013': {
		citation:
			'Zwart, P. de (2013). Real wages at the Cape of Good Hope: a long-term perspective, 1652–1912. Tijdschrift voor Sociale en Economische Geschiedenis, 10(2), 28–58',
		url: 'https://doi.org/10.18352/tseg.198',
		file: '.cache/books/de-zwart-2013.pdf',
		offset: -27
	},
	'hubmann-jobst-maier-2020': {
		citation:
			'Hubmann, G., Jobst, C., & Maier, M. (2020). A new long-run consumer price index for Austria (1800–2018). Monetary Policy & the Economy, Q3/20, 61–88. Oesterreichische Nationalbank',
		url: 'https://www.oenb.at/dam/jcr:ca9a17b8-4fa3-4165-927b-b5e802a2d2e4/06_MOP_Q3_20_A-new-long-run-consumer-price-index.pdf',
		file: '.cache/books/hubmann-jobst-maier-2020.pdf',
		offset: -60
	},
	'jursa-2015': {
		citation:
			'Jursa, M. (2015). Labor in Babylonia in the first millennium BC. In P. Steinkeller and M. Hudson (Eds.), Labor in the Ancient World (pp. 345–396). Dresden: ISLET',
		url: 'https://www.academia.edu/12080742/Labor_in_Babylonia_in_the_First_Millennium_BC',
		file: '.cache/books/jursa-2015.pdf',
		offset: -344
	},
	// Banaji, Agrarian Change in Late Antiquity (Oxford University Press, 2001; paperback 2007).
	// Printed p. 66 is PDF p. 85.
	'banaji-2001': {
		citation:
			'Banaji, J. (2001). Agrarian Change in Late Antiquity: Gold, Labour, and Aristocratic Dominance. Oxford: Oxford University Press',
		url: 'https://doi.org/10.1093/acprof:oso/9780199216574.001.0001',
		file: '.cache/books/banaji-2001.pdf',
		offset: 19
	},
	'farber-2021': {
		citation:
			'Farber, H. M. (2021). An examination of prices and wages in Babylonia, ca. 2000–1600 B.C.E. (PhD dissertation). University of Chicago',
		url: 'https://knowledge.uchicago.edu/records/nzeh6-a4a58',
		file: '.cache/books/farber-2021.pdf',
		offset: 11
	},
	'radner-2007': {
		citation:
			'Radner, K. (2007). Hired labour in the Neo-Assyrian Empire. State Archives of Assyria Bulletin, 16, 185–226',
		url: 'https://epub.ub.uni-muenchen.de/25020/1/oa_25020.pdf',
		file: '.cache/books/radner-2007.pdf',
		offset: -184
	},
	'curtler-1909': {
		citation:
			'Curtler, W. H. R. (1909). A Short History of English Agriculture. Oxford: Clarendon Press',
		url: 'https://archive.org/details/shorthistoryofen00curtuoft',
		file: '.cache/books/curtler-1909.pdf',
		offset: 12
	},
	'rogers-1902': {
		citation:
			'Rogers, J. E. T. (1902). A History of Agriculture and Prices in England, vol. VII, 1703–1793, part I. Oxford: Clarendon Press',
		url: 'https://archive.org/details/historyofagricul07rogeuoft',
		file: '.cache/books/rogers-1902.pdf',
		offset: 20
	},
	'metcalf-northover-1986': {
		citation:
			'Metcalf, D. M., & Northover, J. P. (1986). Interpreting the alloy of the later Anglo-Saxon coinage. British Numismatic Journal, 56, 35–63',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1986_BNJ_56_5.pdf',
		file: '.cache/books/metcalf-northover-1986.pdf',
		offset: -34
	},
	// R-044. Read from a copy in the user's cache; its file has a text layer. Printed p. 153 is PDF p. 177.
	'naismith-2017': {
		citation:
			'Naismith, R. (2017). Medieval European Coinage 8: Britain and Ireland c. 400–1066. Cambridge: Cambridge University Press',
		url: 'https://www.cambridge.org/9780521260169',
		file: '.cache/books/naismith-mec8-2017.pdf',
		offset: 24
	},
	'metcalf-1992': {
		citation:
			'Metcalf, D. M. (1992). The Rome (Forum) hoard of 1883. British Numismatic Journal, 62, 63–96',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1992_BNJ_62_4.pdf',
		file: '.cache/books/metcalf-1992.pdf',
		offset: -62
	},
	// Printed p. 144 is PDF p. 282. Out of copyright. OCR garbles the small capitals.
	'grueber-keary-1893': {
		citation:
			'Grueber, H. A., & Keary, C. F. (1893). A Catalogue of English Coins in the British Museum: Anglo-Saxon Series, vol. II, Wessex and England to the Norman Conquest. London: Trustees of the British Museum',
		url: 'https://archive.org/details/catalogueofengli02brit',
		file: '.cache/books/grueber-keary-1893.pdf',
		offset: 138,
		ocrPages: [144, 158],
		fixes: [
			['Desermrtion or Cora', 'Description of Coins'],
			['Drsenrerion of Corns', 'Description of Coins']
		]
	},
	// The Archaeology Data Service's copy: the journal's own site refuses AI agents (robots.txt).
	'kruse-tate-1992': {
		citation:
			'Kruse, S. E., & Tate, J. (1992). XRF analysis of Viking Age silver ingots. Proceedings of the Society of Antiquaries of Scotland, 122, 295–328',
		url: 'https://archaeologydataservice.ac.uk/archiveDS/archiveDownload?t=arch-352-1/dissemination/pdf/vol_122/122_295_328.pdf',
		file: '.cache/books/kruse-tate-1992.pdf',
		offset: -294
	},
	// Printed p. 17 is PDF p. 59. CC BY-NC-ND 4.0; figures cited as facts.
	'lyon-2012': {
		citation:
			'Lyon, S. (2012). Minting in Winchester: an introduction and statistical analysis. In Y. Harvey, The Winchester Mint and Coins and Related Finds from the Excavations of 1961–71 (Winchester Studies 8, ed. M. Biddle). Oxford University Press; facsimile, Archaeopress, 2023',
		url: 'https://www.archaeopress.com/Archaeopress/download/9781803270128',
		file: '.cache/books/lyon-2012.pdf',
		offset: 42
	},
	'lyon-2006': {
		citation:
			'Lyon, S. (2006). Silver weight and minted weight in England c. 1000–1320, with a discussion of Domesday terminology, Edwardian farthings, and the origin of English troy. British Numismatic Journal, 76, 227–241',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2006_BNJ_76_9.pdf',
		file: '.cache/books/lyon-2006.pdf',
		offset: -226
	},
	'nightingale-2008': {
		citation:
			'Nightingale, P. (2008). English medieval weight-standards revisited. British Numismatic Journal, 78, 177–193',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2008_BNJ_78_7.pdf',
		file: '.cache/books/nightingale-2008.pdf',
		offset: -176
	},
	'allen-2005': {
		citation:
			'Allen, M. (2005). The weight standard of the English coinage 1158–1279. Numismatic Chronicle, 165, 227–233',
		url: 'https://www.royalnumismaticsociety.org/NC_Offprints/NC165/NC165_16_Allen.pdf',
		file: '.cache/books/allen-2005.pdf',
		offset: -226
	},
	// Google's scan, for its text layer (Table V's rows are in sources/wailly-1857.txt).
	'wailly-1857': {
		citation:
			'Wailly, N. de (1857). Mémoire sur les variations de la livre tournois depuis le règne de saint Louis jusqu’à l’établissement de la monnaie décimale. Imprimerie impériale',
		url: 'https://archive.org/details/bub_gb_FOUZAAAAYAAJ',
		file: '.cache/books/wailly-1857.pdf',
		offset: 8
	},
	// The British Academy's free PDF (© British Academy 1999, all rights reserved; short quotes).
	// Printed page p is PDF page p − 32.
	'eyre-1999': {
		citation:
			'Eyre, C. J. (1999). The village economy in Pharaonic Egypt. Proceedings of the British Academy, 96, 33–60',
		url: 'https://www.thebritishacademy.ac.uk/documents/3872/96p033.pdf',
		file: '.cache/books/eyre-1999.pdf',
		offset: -32
	},
	// Leiden's repository file of the thesis' chapter 6, which numbers its own pages from 1 on PDF page 3.
	'morfini-2019': {
		citation:
			'Morfini, I. (2019). Necropolis journal: Daily records of events in an ancient Egyptian artisans’ community (doctoral thesis, Leiden University), chapter 6, “The study of the journals”',
		url: 'https://hdl.handle.net/1887/68810',
		file: '.cache/books/morfini-2019-ch6.pdf',
		offset: 2
	},
	// Munro's own copy on the University of Toronto site. The tables follow page 43 unnumbered:
	// PDF pages 47–49 are counted as pages 44–46.
	'edvinsson-2010': {
		citation:
			'Edvinsson, R. (2010). “The multiple currencies of Sweden–Finland 1534–1803”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden I, Sveriges Riksbank), ch. 4',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/4.pdf',
		file: '.cache/books/edvinsson-2010-ch4.pdf',
		offset: -132
	},
	'ehrenkreutz-1959': {
		citation:
			'Ehrenkreutz, A. S. (1959). Studies in the monetary history of the Near East in the Middle Ages: the standard of fineness of some types of dinars. JESHO 2(2), 128–161',
		url: 'https://www.jstor.org/stable/3596018',
		file: '.cache/books/ehrenkreutz-1959.pdf',
		offset: -126
	},
	'goitein-1967': {
		citation:
			'Goitein, S. D. (1967). A Mediterranean Society, vol. I: Economic Foundations. Berkeley: University of California Press, Appendix D, “The Exchange Rate of Gold and Silver Money”',
		url: 'https://archive.org/details/mediterraneansoc0001goit_u3j2',
		file: '.cache/books/goitein-1967-1.pdf',
		offset: 36
	},
	'iranica-dinar': {
		citation: 'Bates, M. L., “Dinar. ii. In Islamic Persia”, Encyclopædia Iranica',
		url: 'https://www.iranicaonline.org/articles/dinar/dinar-ii-in-islamic-persia/',
		file: '.cache/books/iranica-dinar.pdf'
	},
	'iranica-dirham': {
		citation: 'Bates, M. L., “Dirham. ii. In the Islamic Period”, Encyclopædia Iranica',
		url: 'https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/',
		file: '.cache/books/iranica-dirham.pdf'
	},
	'bacharach-1973': {
		citation:
			'Bacharach, J. L. (1973). The dinar versus the ducat. International Journal of Middle East Studies, 4(1), 77–96',
		url: 'https://www.cambridge.org/core/journals/international-journal-of-middle-east-studies/article/diner-versus-the-ducat/235FC7AF8D4DC061BB5EE60CAEBBC4C1',
		file: '.cache/books/bacharach-1973.pdf',
		offset: -75,
		// The scan's text layer reads the middle dot as a hyphen or apostrophe, and ā as d.
		fixes: [
			['4-25 grams', '4.25 grams'],
			['3-41 grams', '3.41 grams'],
			["Qayitbay \n3'37", 'Qayitbay 3.37'],
			['mithqdl', 'mithqal'],
			['3-51 grams', '3.51 grams'],
			['below 3-40 g,', 'below 3.40 g,'],
			// ī as t.
			['leading amtrs', 'leading amīrs'],
			['648/117I-1250', '648/1171-1250']
		]
	},
	'munro-2009': {
		citation:
			'Munro, J. H. (2009). Coinage and monetary policies in Burgundian Flanders during the late-medieval “bullion famines”, 1384–1482 (Working Paper 361, Department of Economics, University of Toronto), Table 1A, “The Flemish silver groot: silver contents and values, 1300–1482”',
		url: 'https://www.economics.utoronto.ca/public/workingPapers/tecipa-361.pdf',
		file: '.cache/books/munro-2009.pdf',
		offset: 3
	},
	'devroey-2015': {
		citation:
			'Devroey, J.-P. (2015). Activité monétaire, marchés et politique à l’âge des empereurs carolingiens. Revue belge de numismatique et de sigillographie, 161, 177–232',
		url: 'https://dipot.ulb.ac.be/dspace/bitstream/2013/220435/4/RBN2015.pdf',
		file: '.cache/books/devroey-2015.pdf',
		offset: -175
	},
	// One PDF of Laiou (ed.), The Economic History of Byzantium (archive.org, CC BY-NC-ND): plates
	// between the chapters shift its page numbers, so a key per chapter.
	// The akçe and the kuruş by their silver, 1326–1843 (R-041).
	'pamuk-2000': {
		citation:
			'Pamuk, Ş. (2000). A monetary history of the Ottoman Empire. Cambridge University Press',
		url: 'https://openlibrary.org/books/OL381540M',
		file: '.cache/books/pamuk-2000.pdf',
		offset: 26,
		// Its fonts map ç, ı, fi, fl and the en dash to other characters.
		fixes: [
			['cË', 'ç'],
			['CË', 'Ç'],
			['õ', 'ı'],
			['®', 'fi'],
			['¯', 'fl'],
			['±', '–'],
			['``', '“'],
			["''", '”']
		]
	},
	/** Vol. 2 of the thesis (ORA, DOI 10.5287/ora-447rv5zwe): printed p. 440 is PDF p. 169. */
	'jonson-2014-2': {
		citation:
			'Jonson, T. (2014). A Numismatic History of the Early Islamic Precious Metal Coinage of North Africa and the Iberian Peninsula, vol. 2. DPhil thesis, University of Oxford',
		url: 'https://ora.ox.ac.uk/objects/uuid:0106e465-930c-43f4-9174-28ae143c9609',
		file: '.cache/books/jonson-2014-2.pdf',
		offset: -271
	},
	/** Antiquity 97 (396), pp. 1564–1580: printed p. 1564 is PDF p. 1. */
	'seeger-1978': {
		citation:
			'Seeger, M. L. (1978). Media of exchange in 16th century New Spain and the Spanish response. The Americas, 35(2), 168–184',
		url: 'https://doi.org/10.2307/980902',
		file: '.cache/books/media-of-exchange-new-spain.pdf',
		offset: -167
	},
	'bullock-1900': {
		citation:
			'Bullock, C. J. (1900). Essays on the Monetary History of the United States. New York: Macmillan',
		url: 'https://archive.org/details/essaysonmonetary00bulluoft',
		file: '.cache/books/bullock-1900.pdf',
		offset: 16,
		// The scan's text splits the figure; p. 39 prints "1100".
		fixes: [['at  11 00,', 'at  1100,']]
	},
	// Open access (CC BY 4.0) on SSOAR: Metz's summary of his 1990 book on the Lower Rhine's money.
	// Frankfurt's royal and city mint, its heller and its money of account (R-091, R-079). Copyright; published
	// freely online by the Verein für hessische Geschichte, so short quotations only.
	'schneider-2010': {
		citation:
			'Schneider, K. (2010). Turnosen, Englische und Heller – Frankfurts Währung im 15. und 16. Jahrhundert. Zeitschrift des Vereins für hessische Geschichte 115, 101–125',
		url: 'https://www.vhghessen.de/inhalt/zhg/ZHG_115/Schneider_Turnosen.pdf',
		file: '.cache/books/schneider-2010.pdf',
		offset: -100
	},
	// The silver of the pounds of Catalonia, Valencia and Majorca, and the kings' changes to it (R-125).
	'feliu-1991': {
		citation:
			'Feliu, G. (1991). L’equivalent metàl·lic d’algunes monedes de compte a l’edat moderna. Acta Numismàtica 21–23, 455–475',
		url: 'https://revistes.iec.cat/index.php/actnum/article/download/155320/152760/186969',
		file: '.cache/books/feliu-1991.pdf',
		offset: -454
	},
	'mateos-royo-2011': {
		citation:
			'Mateos Royo, J. A. (2011). Política estatal y circulación monetaria en la Corona de Aragón durante el siglo XVII: la depreciación de la moneda de plata. Studia Historica: Historia Moderna 33, 203–234',
		url: 'https://revistas.usal.es/index.php/Studia_Historica/article/download/9114/9352',
		file: '.cache/books/mateos-royo-2011.pdf',
		offset: -202
	},
	'metz-1991': {
		citation:
			'Metz, R. (1991). Coins, Moneys of Account and Price Movements: The Lower Rhine Region in a European Context, 1350–1800. Historical Social Research 16 (1), 60–82',
		url: 'https://doi.org/10.12759/hsr.16.1991.1.60-82',
		file: '.cache/books/metz-1991.pdf',
		offset: -58
	},
	// The Shanghai tael's silver: "Convention Currency", 525 grains of pure silver (R-079).
	'morse-1908': {
		citation:
			'Morse, H. B. (1908). The Trade and Administration of the Chinese Empire. London: Longmans, Green',
		url: 'https://archive.org/details/tradeadministra00mors',
		file: '.cache/books/morse-1908.pdf',
		offset: 38,
		// The scan's text layer: a space after an opening quotation mark.
		fixes: [['is  "  Con- ', 'is  "Con- ']]
	},
	// Pisa's denaro and Florence's money of account before the florin (R-079). Open access
	// (CC BY-NC-ND), read from a copy in the user's cache.
	// Open access. A typescript with a text layer; pp. 32, 35 and 36 were also read as page images (R-130).
	'posvar-1981': {
		citation:
			'Pošvář, J. (1981). Vývoj mincovního práva v Čechách do tolarových mincovních řádů (1520–1528). Právněhistorické studie, 24',
		url: 'https://karolinum.cz/data/clanek/17504/PHS_24_1_0019.pdf',
		file: '.cache/books/posvar-1981.pdf',
		offset: -18
	},
	'locatelli-2025': {
		citation:
			'Locatelli, S. (2025). The Florentine Florin: The Politics and Culture of Money in the Middle Ages. Manchester: Manchester University Press',
		url: 'https://library.oapen.org/handle/20.500.12657/101219',
		file: '.cache/books/florin-9781526158147.pdf',
		offset: 19,
		// The typesetting puts a zero-width space after each hyphen where a line may break.
		fixes: [['-\u200b', '-']]
	},
	// Garampi, quoted in the essay on Faenza's coins: Lucca's money a seventh below Pisa's in 1319,
	// 1348 and 1355 (R-079). The scan's own text layer reads the long s as f; read by OCR in old Italian.
	'zanetti-1779': {
		citation:
			'Zanetti, G. A. (1779). Nuova raccolta delle monete e zecche d’Italia, vol. II (“Delle monete di Faenza”). Bologna: Lelio dalla Volpe',
		url: 'https://archive.org/details/nuovaraccoltadel02zane',
		file: '.cache/books/zanetti-1779-2.pdf',
		offset: 42,
		ocrPages: [416],
		ocrLang: 'ita_old',
		// OCR's slips on p. 416, and the ",," that opens each line of a quotation in the print (read as
		// "5»", "3»", "»"), left out as transcriptions do.
		fixes: [
			['Piſa,\n5» è Lucca', 'Piſa,\ne Lucca'],
			[
				'In appreſlo però qual-\n3» che leggier mutazione ſl andò',
				'In appreſſo però qual-\nche leggier mutazione ſi andò'
			],
			[
				'negli anni 13to.\n» 1348. e 1333 la Moneta Luccheſe era deteriorata dal valor? deila Piſana\n5 per circa',
				'negli anni 1319.\n1348. e 1355 la Moneta Luccheſe era deteriorata dal valore della Piſana\nper circa'
			]
		]
	},
	// The florin at 3 Pisan lire in 1340 (R-079). The scan's own text layer reads the long s as f;
	// read by OCR in old Italian.
	// R-125: Milan's edicts on its coins.
	'gridario-osuna-1672': {
		citation:
			'Gridario dell’eccellentissimo signor Don Gaspar Tellez Giron duca d’Ossuna, Governatore, e Capitano generale dello Stato di Milano, edict of 23 September 1672',
		url: 'https://www.google.com/books/edition/_/5G0DLiKHPVsC?gbpv=1&pg=PA81',
		// Pages 81–83: 81 from the screen of Google's viewer, as the Biblioteca Digitale Lombarda's copy skips
		// pp. 80–81, and 82–83 from that copy. The fixes put right OCR's slips on p. 81, from the page image.
		file: '.cache/books/gridario-osuna-1672.pdf',
		offset: -80,
		ocrPages: [81, 82, 83],
		ocrLang: 'ita_old',
		fixes: [
			[
				'Er perche hi nconolce cccc lino ul valore, a che € giuiia il carlo delle mourte d oro y & ar=',
				'Et perche si riconosce eccessiuo il valore, à che è giunto il corso delle monete d’oro, & ar-'
			],
			[
				'il l:iippos o a Cailo di giuito pilo a une 6. 19, mancta comclopra,',
				'Il Filippo, ò sia Carlo di giusto peso à lire 6. 10. moneta comesopra,'
			],
			[
				'Il lucatone di Milano, Vencua z Parma, Fiaccuar, Saugia , c Nantoua di pgiullo pelo lire\n7. 5: moneta come ſopra,',
				'Il Ducatone di Milano, Venetia, Parma, Piacenza, Sauoia, e Mantoua di giusto peso lire 7. 5. moneta come sopra.'
			]
		]
	},
	'gridario-ligne-1678': {
		citation:
			'Gridario dell’eccellentissimo signor Claudio Lamoraldo principe de Ligne, Governatore, e Capitano generale dello Stato di Milano, edict of 2 April 1678',
		url: 'https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-13830',
		// Pages 118–120, from the page images of the Biblioteca Digitale Lombarda.
		file: '.cache/books/gridario-ligne-1678.pdf',
		offset: -117,
		ocrPages: [118, 119, 120],
		ocrLang: 'ita_old',
		fixes: [
			[
				'Eril Filippo» è ij Carlo di giuſto peſo è lire fette»',
				'Et il Filippo, ò sij Carlo di giuſto peſo à lire ſette,'
			],
			["h 2. d'Aprile 1678", 'li 2. d’Aprile 1678']
		]
	},
	// R-125: what Milan's edicts had its silver coins pass for, 1583–1737, from an old manuscript. The scan's
	// text layer garbles the table on p. 221: the fixes restore the rows quoted, from the page
	// image. The volume is paged in several runs; the offset is for this one.
	'argelati-1750-2': {
		citation:
			'Argelati, F. (ed.) (1750). De monetis Italiae variorum illustrium virorum dissertationes, vol. II. Milan: Regia Curia',
		url: 'https://archive.org/details/demonetisitaliae02unse',
		file: '.cache/books/argelati-1750-2.pdf',
		offset: 12,
		fixes: [
			['1672 25. Setrembre \n. - 1. \n6. 10.', '1672 23. Settembre - - - l. 6. 10. --'],
			['1678. 2. Aprile - - \n• » 1. \n7.', '1678. 2. Aprile - - - - l. 7. --. --']
		]
	},
	// Sitoni's list of the values each edict set, in the volume's first run of pages; the fixes as above.
	'argelati-1750-2-sitoni': {
		citation:
			'Sitoni, G., “Observationes monetariae”, in Argelati, F. (ed.) (1750), De monetis Italiae variorum illustrium virorum dissertationes, vol. II. Milan: Regia Curia',
		url: 'https://archive.org/details/demonetisitaliae02unse',
		file: '.cache/books/argelati-1750-2.pdf',
		offset: 8,
		fixes: [
			[
				'Ducatone dVgenro di Mila¬ \nno in pefo di onze una, din. 2. \ngran 7., ed un fello, novamen- \nte ffampato.lire 5. fs.15.',
				'Ducatone d’argento di Milano in peso di onze una, din. 2. gran 7., ed un sesto, novamente stampato - - - - - lire 5. ss.15.'
			],
			[
				'1(557 29. Giugno per Grida \nec. (2) \nFilippi d’argento di Milano \nper Grida a fol 26. - - lire $. fs. 6.',
				'1657 29. Giugno per Grida ec. (2) Filippi d’argento di Milano per Grida a fol 26. - - lire 5. ss. 6.'
			]
		]
	},
	'carli-1754': {
		citation:
			'Carli, G. R. (1754). Delle monete e dell’instituzione delle zecche d’Italia, vol. I. L’Aia [Venice]',
		url: 'https://archive.org/details/dellemoneteedell01carl',
		file: '.cache/books/carli-1754-1.pdf',
		offset: 24,
		ocrPages: [345],
		ocrLang: 'ita_old',
		// OCR's slips on p. 345, from the page image.
		fixes: [
			['nel MCCOCXL il Fiorino', 'nel MCCCXL il Fiorino'],
			['tre: come nel MCCOCXXRXVIII', 'tre ; come nel MCCCXXXVIII'],
			['La notizia fi ricava', 'La notizia ſi ricava'],
			['Giureconſulto Barzolo', 'Giureconſulto Bartolo'],
			['re IIl l’uno', 're III l’uno']
		]
	},
	// R-001: South Africa's official inflation rates. Quoted only.
	'statssa-cpi-history': {
		citation: 'Statistics South Africa, CPI History (Statistical release P0141), table B2, 2026',
		url: 'https://www.statssa.gov.za/publications/P0141/CPIHistory.pdf',
		file: '.cache/books/statssa-cpi-history.pdf',
		offset: 0
	},
	// R-115: yearly prices, quoted only. The UN's are cited by PDF page.
	'un-syb-14': {
		citation: 'United Nations, Statistical Yearbook (14th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB14.pdf',
		file: '.cache/books/un-syb-14.pdf',
		offset: 0
	},
	'un-syb-23': {
		citation: 'United Nations, Statistical Yearbook (23rd issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB23.pdf',
		file: '.cache/books/un-syb-23.pdf',
		offset: 0
	},
	'un-syb-26': {
		citation: 'United Nations, Statistical Yearbook (26th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB26.pdf',
		file: '.cache/books/un-syb-26.pdf',
		offset: 0
	},
	'un-syb-33': {
		citation: 'United Nations, Statistical Yearbook (33rd issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB33.pdf',
		file: '.cache/books/un-syb-33.pdf',
		offset: 0
	},
	'bcn-50-anios': {
		citation: 'Banco Central de Nicaragua, 50 años de Estadísticas Macroeconómicas 1960–2009',
		url: 'https://www.bcn.gob.ni/sites/default/files/documentos/informe_50_anios.pdf',
		file: '.cache/books/bcn-50-anios.pdf',
		offset: 9,
		// Tables whose text layer gives each number one digit at a time.
		ocrPages: [42]
	},
	'bsl-2023': {
		citation:
			'Bank of Sierra Leone, Annual Macroeconomic and Financial Stability Statistics, March 2023',
		url: 'https://bsl.gov.sl/BSL%20Annual%20Macroeconomic%20and%20Financial%20Stability%20Statistics%20MARCH%202023.pdf',
		file: '.cache/books/bsl-2023.pdf',
		offset: 0
	},
	'bsl-ar-2015': {
		citation: 'Bank of Sierra Leone, Annual Report 2015',
		url: 'https://bsl.gov.sl/BSL%20ANNUAL%20REPORT%20-%202015.pdf',
		file: '.cache/books/bsl-ar-2015.pdf',
		offset: 0
	},
	// R-011: the Austrian schilling's rates in 1949–50. Quoted only.
	// The exchange rates of central and eastern Europe in 1935–1954 (R-125).
	'bis-ar-1936': {
		citation: 'Bank for International Settlements, 6th Annual Report, 1936',
		url: 'https://www.bis.org/publications/annual-report-1936.pdf',
		file: '.cache/books/bis-ar-1936.pdf',
		offset: -2
	},
	'bis-ar-1937': {
		citation: 'Bank for International Settlements, 7th Annual Report, 1937',
		url: 'https://www.bis.org/publications/annual-report-1937.pdf',
		file: '.cache/books/bis-ar-1937.pdf',
		offset: -2
	},
	'bis-ar-1940': {
		citation: 'Bank for International Settlements, 10th Annual Report, 1940',
		url: 'https://www.bis.org/publications/annual-report-1940.pdf',
		file: '.cache/books/bis-ar-1940.pdf',
		offset: -2
	},
	'bis-ar-1941': {
		citation: 'Bank for International Settlements, 11th Annual Report, 1941',
		url: 'https://www.bis.org/publications/annual-report-1941.pdf',
		file: '.cache/books/bis-ar-1941.pdf',
		offset: -2
	},
	'bis-ar-1942': {
		citation: 'Bank for International Settlements, 12th Annual Report, 1942',
		url: 'https://www.bis.org/publications/annual-report-1942.pdf',
		file: '.cache/books/bis-ar-1942.pdf',
		offset: -2
	},
	'bis-ar-1954': {
		citation: 'Bank for International Settlements, 24th Annual Report, 1954',
		url: 'https://www.bis.org/publications/annual-report-1954.pdf',
		file: '.cache/books/bis-ar-1954.pdf',
		offset: 6
	},
	'chiaruttini-2018-lira': {
		citation:
			'Chiaruttini, M. S. (2018), The Lira: Token of National (Dis)union (1814–74) (EUI Working Paper HEC 2018/01)',
		url: 'https://cadmus.eui.eu/bitstreams/1f3be579-2d64-51b2-87ca-393523d524a5/download',
		file: '.cache/books/chiaruttini-2018-lira.pdf',
		offset: 6
	},
	'pegrari-brescia': {
		citation:
			'Pegrari, M., “Le reti del credito e della finanza dalla Repubblica di Venezia all’Unità” (Ateneo di Brescia)',
		url: 'https://www.ateneo.brescia.it/controlpanel/uploads/altre-pubblicazioni/A-II-10%20Pegrari.pdf',
		file: '.cache/books/pegrari-brescia.pdf',
		offset: -266
	},
	'nbp-wp-366': {
		citation:
			'Allen, W. A. (2024), The Hilton Young mission of ‘money doctors’ from Britain to Poland, 1923–1924 (NBP Working Paper No. 366)',
		url: 'https://static.nbp.pl/publikacje/materialy-i-studia/366_en.pdf',
		file: '.cache/books/nbp-wp-366.pdf',
		offset: 1,
		ocrPages: [14]
	},
	'sousa-unificacao-monetaria': {
		citation: 'Sousa, R. Martins de, “A unificação monetária em Portugal” (ISEG/UTL)',
		url: 'https://repositorio.ulisboa.pt/server/api/core/bitstreams/9a4032d2-77ae-4125-a3a6-680369d14302/content',
		file: '.cache/books/sousa-unificacao-monetaria.pdf',
		offset: 0
	},
	'nbs-central-banking-2013': {
		citation:
			'Národná banka Slovenska (2013), Dejiny centrálneho bankovníctva na Slovensku – A History of Central Banking in Slovakia',
		url: 'https://nbs.sk/dokument/1504c480-51d3-4291-a759-34fa956ff962/stiahnut/?force=true',
		file: '.cache/books/nbs-central-banking-2013.pdf',
		offset: 0
	},
	'gazzetta-ufficiale-1939-178': {
		citation: 'Gazzetta Ufficiale del Regno d’Italia, no. 178, 1 August 1939 (law no. 1046)',
		url: 'https://www.gazzettaufficiale.it/eli/gu/1939/08/01/178/sg/pdf',
		file: '.cache/books/gazzetta-ufficiale-1939-178.pdf',
		offset: -3544
	},
	'matic-2023': {
		citation: 'Matić, B. (2023), “Jedan neobjavljen otkov 1 kune iz 1941. godine”',
		url: 'https://hrcak.srce.hr/file/463469',
		file: '.cache/books/matic-2023-kuna.pdf',
		offset: -107
	},
	'volpi-2019': {
		citation:
			'Volpi, A. (2019), “Come finanziare il debito pubblico. Discussioni e operazioni nella Toscana del 1849”, Rassegna storica toscana LXV(1), pages as numbered in the University of Pisa’s copy',
		url: 'https://arpi.unipi.it/handle/11568/1029770',
		file: '.cache/books/volpi-2019.pdf',
		offset: 0
	},
	'de-matteo-2004': {
		citation:
			'De Matteo, L. (2004), “Gli sviluppi del sistema creditizio”, Storia economica 7(2–3)',
		url: 'https://www.storiaeconomica.it/pdf/2004.2-3.369.pdf',
		file: '.cache/books/de-matteo-2004.pdf',
		offset: -364
	},
	'dk-nationalbank-200-app': {
		citation: 'Danmarks Nationalbank, Danmarks Nationalbank 1818–2018, web appendix (2018)',
		url: 'https://www.nationalbanken.dk/media/14xdu45n/nationalbanken-1818-2018-webappendix-en.pdf',
		file: '.cache/books/dk-nationalbank-200-app.pdf',
		offset: 0
	},
	'bis-ar-1950': {
		citation: 'Bank for International Settlements, 20th Annual Report, 1950',
		url: 'https://www.bis.org/publications/annual-report-1950.pdf',
		file: '.cache/books/bis-ar-1950.pdf',
		offset: -1
	},
	'bis-ar-1951': {
		citation: 'Bank for International Settlements, 21st Annual Report, 1951',
		url: 'https://www.bis.org/publications/annual-report-1951.pdf',
		file: '.cache/books/bis-ar-1951.pdf',
		offset: 0
	},
	'un-syb-20': {
		citation: 'United Nations, Statistical Yearbook (20th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB20.pdf',
		file: '.cache/books/un-syb-20.pdf',
		offset: 0
	},
	'un-syb-22': {
		citation: 'United Nations, Statistical Yearbook (22nd issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB22.pdf',
		file: '.cache/books/un-syb-22.pdf',
		offset: 0
	},
	'un-syb-1979': {
		citation: 'United Nations, Statistical Yearbook 1979/80 (31st issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB31.pdf',
		file: '.cache/books/un-syb-1979.pdf',
		offset: 0
	},
	'un-syb-35': {
		citation: 'United Nations, Statistical Yearbook (35th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB35.pdf',
		file: '.cache/books/un-syb-35.pdf',
		offset: 0
	},
	// R-021: East Germany's cost of living. Quoted only. The yearbook's page is a single-page scan.
	'destatis-yb-1990': {
		citation: 'Statistisches Bundesamt, Statistisches Jahrbuch 1990, p. 667',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1990/pdf/514402342_0667.pdf',
		file: '.cache/books/destatis-yb-1990-667.pdf',
		offset: -666,
		ocrPages: [667]
	},
	// R-007: the free shops' price index, 1949–51, from East Germany; a single page.
	'destatis-yb-1953': {
		citation: 'Statistisches Bundesamt, Statistisches Jahrbuch 1953',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1953/pdf/514402342_0619.pdf',
		file: '.cache/books/destatis-yb-1953-579.pdf',
		offset: -578
	},
	// R-007: a table of Venezuela's GDP at the prices of the year and of 1984.
	'decorso-2018': {
		citation:
			'De Corso Sicilia, G. B. (2018). El PIB y la población de Venezuela desde el periodo tardo colonial hasta 2014. tiempo&economía 5 (1), 9–39',
		url: 'https://revistas.utadeo.edu.co/index.php/TyE/article/download/1283/1306',
		file: '.cache/books/decorso-2018.pdf',
		offset: -8
	},
	// Uruguay's rates of trade, 1945–59 (R-014). Open to read; quoted only.
	'zunino-2009': {
		citation:
			'Zunino, G. (2009). Racionalidad de la política cambiaria en el período 1931–1959. Sextas Jornadas, Asociación Uruguaya de Historia Económica',
		url: 'https://www.audhe.org.uy/sextas_jornadas/Zunino_Racionalidad_Politica_Cambiaria_1931_1959.pdf',
		file: '.cache/books/zunino-2009.pdf',
		offset: 0
	},
	'garcia-repetto-2017': {
		citation:
			'Garcia Repetto, U. (2017). El contralor de exportaciones e importaciones en Uruguay (1941–1959). Revista Uruguaya de Historia Económica 7 (11), 43–72',
		url: 'https://audhe.org.uy/images/stories/upload/Revista/Revista_11/n%2011%20garca%20repetto.pdf',
		file: '.cache/books/garcia-repetto-2017.pdf',
		offset: -42
	},
	// R-007, R-160: Cuba's prices, 1872–97, and its food prices, 1903–57.
	'santamaria-2000': {
		citation:
			'Santamaría García, A. (2000). Precios y salarios reales en Cuba, 1872–1914. Revista de Historia Económica 18 (2), 339–376',
		url: 'https://e-archivo.uc3m.es/bitstream/handle/10016/2146/RHE-2000-XVIII-2-Santamaria.pdf?sequence=1',
		file: '.cache/books/santamaria-2000.pdf',
		offset: -338
	},
	'destatis-fs17-1991-12': {
		citation: 'Statistisches Bundesamt, Fachserie 17, Reihe 7, December 1991',
		url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00080904/FS-17-7-M-1991-12.pdf',
		file: '.cache/books/destatis-fs17-1991-12.pdf',
		offset: 0
	},
	'destatis-fs17-1992': {
		citation: 'Statistisches Bundesamt, Fachserie 17, Reihe 7, 1992',
		url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00063737/FS-17-7-J-1992.pdf',
		file: '.cache/books/destatis-fs17-1992.pdf',
		offset: 0
	},
	'un-syb-37': {
		citation: 'United Nations, Statistical Yearbook (37th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB37.pdf',
		file: '.cache/books/un-syb-37.pdf',
		offset: 0
	},
	'un-syb-53': {
		citation: 'United Nations, Statistical Yearbook (53rd issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB53.pdf',
		file: '.cache/books/un-syb-53.pdf',
		offset: 0
	},
	'un-syb-1983': {
		citation: 'United Nations, Statistical Yearbook 1983/84 (34th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB34.pdf',
		file: '.cache/books/un-syb-1983.pdf',
		offset: 0
	},
	'un-syb-1997': {
		citation: 'United Nations, Statistical Yearbook 1997 (44th issue)',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB44.pdf',
		file: '.cache/books/un-syb-1997.pdf',
		offset: 0
	},
	'cepal-1997-98': {
		citation: 'CEPAL, Estudio económico de América Latina y el Caribe 1997–1998',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/294118bd-9ee7-4e8f-8245-3bc09832fe82/content',
		file: '.cache/books/cepal-1997-98.pdf',
		offset: 0
	},
	// R-115: official average inflation, quoted only. Read from a copy in the user's cache.
	'cbsl-aer-2025': {
		citation: 'Central Bank of Sri Lanka, Annual Economic Review 2025, 2026',
		url: 'https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/aer/2025/en/Full_Text.pdf',
		file: '.cache/books/cbsl-aer-2025.pdf',
		offset: 26
	},
	'wb-mwi-2020': {
		citation:
			'World Bank, Malawi Economic Monitor: From Crisis Response to a Strong Recovery, July 2020',
		url: 'https://documents.worldbank.org/curated/en/835161595529532367',
		file: '.cache/books/wb-mwi-2020.pdf',
		offset: 9
	},
	'wb-gha-2019': {
		citation: 'World Bank, Fourth Ghana Economic Update: Enhancing Financial Inclusion, June 2019',
		url: 'https://documents.worldbank.org/curated/en/395721560318628665',
		file: '.cache/books/wb-gha-2019.pdf',
		offset: 14
	},
	'gn-ihpc-2015': {
		citation:
			'Institut National de la Statistique (Guinée), Indice harmonisé des prix à la consommation, décembre 2015',
		url: 'https://www.stat-guinee.org/images/Documents/Publications/INS/infra_annuelles/IHPC/IHPC_Dec_2015.pdf',
		file: '.cache/books/gn-ihpc-2015-12.pdf',
		offset: 0
	},
	'bceao-prix-2019': {
		citation:
			'Banque Centrale des États de l’Afrique de l’Ouest, Rapport sur l’évolution des prix à la consommation dans l’UEMOA en 2019 et perspectives',
		url: 'https://www.bceao.int/sites/default/files/2020-03/Rapport%20annuel%20sur%20l%27%C3%A9volution%20des%20prix%20%C3%A0%20la%20consommation%20dans%20l%27UEMOA%20en%202019.pdf',
		file: '.cache/books/bceao-prix-2019.pdf',
		offset: 1
	},
	'zimstat-2023-01': {
		citation: 'ZIMSTAT, Consumer Price Index, January 2023',
		url: 'https://zimstat.co.zw/wp-content/uploads/Macro/Prices/CPI/2023/CPI_01_2023.pdf',
		file: '.cache/books/zimstat-cpi-2023-01.pdf',
		offset: 0
	},
	'zimstat-2023-02': {
		citation: 'ZIMSTAT, Weighted Consumer Price Index, February 2023',
		url: 'https://zimstat.co.zw/wp-content/uploads/Macro/Prices/CPI/2023/CPI_02_2023.pdf',
		file: '.cache/books/zimstat-cpi-2023-02.pdf',
		offset: 0
	},
	// R-076: Jamaica's exchange on London. Out of copyright.
	'bullion-report-1810': {
		citation:
			'Great Britain, House of Commons (1810). Report, together with Minutes of Evidence, and Accounts, from the Select Committee on the High Price of Gold Bullion',
		url: 'https://archive.org/details/cu31924030185361',
		file: '.cache/books/bullion-report-1810.pdf',
		offset: 4,
		// Its long s is read as f, and the figures garbled: checked against the page image.
		fixes: [
			[
				"the exchange has\nfince\ndeclined,\nand, by my laft advices,\n' it was -at ten\nper\ncent.\nor^^. 154. currency\nfor £, 100,\n:fterling",
				'the exchange has since declined, and, by my last advices, it was at ten per cent. or £. 154. currency for £. 100. sterling'
			]
		]
	},
	'stewart-1823': {
		citation: 'Stewart, J. (1823). A View of the Past and Present State of the Island of Jamaica',
		url: 'https://archive.org/details/b29308732',
		file: '.cache/books/stewart-jamaica-1823.pdf',
		offset: 20
	},
	'martin-1839': {
		citation: 'Martin, R. M. (1839). Statistics of the Colonies of the British Empire',
		url: 'https://archive.org/details/statisticsofcolo00mart_0',
		file: '.cache/books/martin-statistics-1839.pdf',
		offset: 22
	},
	// R-120: Rome, Malta, Sicily and Turin. The text layer garbles fractions; read from the page images.
	// R-139: p. 49 (Bremen) and pp. 152–153 (Geneva), checked on the page images; the fixes restore
	// the fractions and drop the margin notes the text layer runs into the sentences.
	'kelly-cambist-1821': {
		citation:
			'Kelly, P. (1821). The Universal Cambist, and Commercial Instructor (2nd ed., Vol. 1). London',
		url: 'https://archive.org/details/b22012060_0001',
		file: '.cache/books/kelly-cambist-1821.pdf',
		offset: 46,
		fixes: [
			[
				'to 25 German Asen, or 18|\nValue ot\nEnglish Grains of fine gold',
				'to 25 German Asen, or 18½\nEnglish Grains of fine gold'
			],
			[
				'Rills of exchange are commonly paid in Brunswick',
				'Bills of exchange are commonly paid in Brunswick'
			],
			['1 Livre equals 3§ Florins', '1 Livre equals 3½ Florins'],
			[
				'is a real coin worth\n3\nI.ivres, or 10^ Florins.',
				'is a real coin worth\n3\nLivres, or 10½ Florins.'
			],
			[
				'and the Ecu, 346£ Value of\nEnglish Grains of fine silver',
				'and the Ecu, 346½\nEnglish Grains of fine silver'
			]
		]
	},
	// R-132: the fineness of Naples's silver. The text layer garbles "sterlini dieciotto"; read from the page image.
	'prammatiche-1804-v7': {
		citation:
			'Nuova collezione delle prammatiche del Regno di Napoli (1804), vol. 7. Naples: Stamperia Simoniana',
		url: 'https://archive.org/details/bub_gb_A9m2H-WMJAoC',
		file: '.cache/books/nuova-collezione-prammatiche-7.pdf',
		offset: 1
	},
	// R-122: the Montenegrin perper. The copy has no pages 1–4.
	'fabris-2015': {
		citation:
			'Fabris, N. (2015). The History of Money in Montenegro. Journal of Central Banking Theory and Practice, 4(1), 5–18',
		url: 'https://reference-global.com/article/10.1515/jcbtp-2015-0001',
		file: '.cache/books/fabris-2015.pdf',
		offset: -4
	},
	'galiani-1915': {
		citation: 'Galiani, F. (1915). Della moneta (ed. F. Nicolini). Bari: Laterza',
		url: 'https://archive.org/details/dellamoneta00galiuoft',
		file: '.cache/books/galiani-moneta-1915.pdf',
		offset: 10
	},
	// R-131: assays of Naples's coins. The text layer garbles the figures; read from the page image.
	'kelly-cambist-1821-v2': {
		citation:
			'Kelly, P. (1821). The Universal Cambist, and Commercial Instructor (2nd ed., Vol. 2). London',
		url: 'https://archive.org/details/b22012060_0002',
		file: '.cache/books/kelly-cambist-1821-v2.pdf',
		offset: 28
	},
	// R-136: Colombia's parallel moneys, 1850–1923 (a table of yearly rates, image-checked), the essays it
	// draws on, and a Paris thesis on Paraguay's paper money.
	'mejia-parra-2022': {
		citation:
			'Mejía, J., & Parra-Montoya, J. (2022). Currency in Colombia, 1850–1923. Investigaciones de Historia Económica 18, 136–141',
		url: 'https://doi.org/10.33231/j.ihe.2022.02.001',
		file: '.cache/books/mejia-parra-2022.pdf',
		offset: -135
	},
	// R-007: chapter 3 of the same book, whose printed pages are ten behind the PDF's there.
	'meisel-1994': {
		citation:
			'Meisel, A. (1994). Inflación y mercados cambiarios durante la Regeneración y la Guerra de los Mil Días. In F. Sánchez (Ed.), Ensayos de historia monetaria y bancaria de Colombia. Bogotá: Tercer Mundo',
		url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf',
		file: '.cache/books/sanchez-1994.pdf',
		offset: 10
	},
	// R-007: what a coffee farm in Antioquia paid for its workers' food, 1896–1918. Open access, CC BY-NC-ND 4.0.
	'palacios-2009': {
		citation:
			'Palacios, M. (2009). El café en Colombia, 1850–1970: una historia económica, social y política (4th ed.). México: El Colegio de México',
		url: 'https://archive.org/details/el-cafe-en-colombiab-1850-1970',
		file: '.cache/books/palacios-2009.pdf',
		offset: 2
	},
	// R-020: scans of the UN's surveys and yearbooks. The figures were read on the page images.
	'un-wes-1955': {
		citation: 'United Nations (1956). World Economic Survey 1955. New York',
		url: 'https://archive.org/details/world-economic-and-social-survey_1955',
		file: '.cache/books/un-wes-1955.pdf',
		offset: 14
	},
	'un-wes-1957': {
		citation: 'United Nations (1958). World Economic Survey 1957. New York',
		url: 'https://archive.org/details/world-economic-and-social-survey_1957',
		file: '.cache/books/un-wes-1957.pdf',
		offset: 18
	},
	'un-syb-1957': {
		citation: 'United Nations (1957). Statistical Yearbook 1957, table 150',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1957_9',
		file: '.cache/books/un-syb-1957.pdf',
		offset: 0
	},
	'un-syb-1959': {
		citation: 'United Nations (1960). Statistical Yearbook 1959, table 151',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1959_11',
		file: '.cache/books/un-syb-1959.pdf',
		offset: 4
	},
	'un-wes-1960': {
		citation: 'United Nations (1961). World Economic Survey 1960. New York',
		url: 'https://web.archive.org/web/20240825191730/https://www.un.org/en/development/desa/policy/wess/wess_archive/searchable_archive/1960_WESS_Full.PDF',
		file: '.cache/books/un-wes-1960.pdf',
		offset: 12
	},
	'ces-ro-2023': {
		citation:
			'Romania (2023). Bill on the public pension system, annex 7: average gross and net monthly pay, 1938–2022',
		url: 'https://www.ces.ro/newlib/PDF/proiecte/2023/Lege-sistem-public-pensii-Anexa-7.pdf',
		file: '.cache/books/ces-ro-2023.pdf'
	},
	'sanchez-1994': {
		citation:
			'Ocampo, J. A. (1994). Regímenes monetarios variables en una economía preindustrial: Colombia 1850–1933. In F. Sánchez (Ed.), Ensayos de historia monetaria y bancaria de Colombia. Bogotá: Tercer Mundo',
		url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf',
		file: '.cache/books/sanchez-1994.pdf',
		offset: 12
	},
	'campos-1918': {
		citation:
			'Campos, A. R. (1918). La question monétaire du Paraguay (thesis, University of Paris)',
		url: 'https://archive.org/details/IA41547105_0077',
		file: '.cache/books/campos-1918.pdf',
		offset: 2
	},
	'chalmers-1893': {
		citation: 'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO',
		url: 'https://archive.org/details/historyofcurrenc00chaluoft',
		file: '.cache/books/chalmers-1893.pdf',
		offset: 12,
		// The scan's text layer: a footnote mark read as j, 8 as K, and spaced or braced pence.
		fixes: [
			['Peior  to  the  year  1750', 'Prior  to  the  year  1750'],
			['Sir  Ealph  Woodford', 'Sir  Ralph  Woodford'],
			['coins  in.  the', 'coins  in  the'],
			['cowriesj  were', 'cowries  were'],
			['In  1K59  Governor', 'In  1859  Governor'],
			['6  d.  per  "  head  "  of', '6d.  per  "head"  of'],
			['silver  unit  {3d.);', 'silver  unit  (3d.);'],
			// Read from the page images (R-079): pp. 126, 127, 213, 230, 337 and 338.
			['coins,  in  1 798  the', 'coins,  in  1798  the'],
			['but  the  "  rix-dollar,"  a', 'but  the  "rix-dollar,"  a'],
			['issued  "  goods  "  to', 'issued  "goods"  to'],
			['all  salaries,  &c,  in', 'all  salaries,  &c.,  in'],
			['first  paper-mone}:  in', 'first  paper-money  in'],
			['3£  Arcot  rupees  or  45  fanams', '3½  Arcot  rupees  or  45  fanams'],
			['contained  166*477  grains', 'contained  166.477  grains'],
			['7th  January  ISIS', '7th  January  1818'],
			// Read from the page image: p. 59.
			['in  "  dollars  and  cents,"', 'in  "dollars  and  cents,"'],
			['being  4  s.  2d.', 'being  4s.  2d.']
		]
	},
	'fragner-1987': {
		citation:
			'Fragner, B. G. (1987, updated 2016). Ašrafī. Encyclopædia Iranica, vol. II, fasc. 8, pp. 797–798 (pages as in Iranica’s online PDF)',
		url: 'https://www.iranicaonline.org/articles/asrafi-term-used-from-the-mid-15th-century-for-a-gold-coin-first-minted-in-mamluk-egypt-in-810-1407-08-the-name-probably-r/',
		file: '.cache/books/asrafi-b-fragner.pdf',
		offset: -796
	},
	'merkel-2023': {
		citation:
			'Merkel, S. W., Oravisjärvi, T., & Kershaw, J. (2023). Sources of early Islamic silver: lead isotope analysis of dirhams. Antiquity, 97(396), 1564–1580',
		url: 'https://doi.org/10.15184/aqy.2023.165',
		file: '.cache/books/merkel-2023.pdf',
		offset: -1563
	},
	'blet-lemarquand-2010': {
		citation:
			'Blet-Lemarquand, M., Bompaire, M., & Morrisson, C. (2010). Platine et plomb dans les monnaies d’or mérovingiennes : nouvelles perspectives analytiques. Revue numismatique, 166, 175–198',
		url: 'https://www.persee.fr/doc/numi_0484-8942_2010_num_6_166_2934',
		file: '.cache/books/blet-lemarquand-2010.pdf',
		offset: -172
	},
	'grierson-doc3-1973': {
		citation:
			'Grierson, P. (1973). Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 3: Leo III to Nicephorus III, 717–1081, part 1. Washington: Dumbarton Oaks',
		url: 'https://archive.org/details/docoins-3',
		file: '.cache/books/grierson-doc3-1973.pdf',
		offset: 12
	},
	'grierson-doc5-1999': {
		citation:
			'Grierson, P. (1999). Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 5: Michael VIII to Constantine XI, 1258–1453, part 1. Washington: Dumbarton Oaks',
		url: 'https://archive.org/details/docoins-5',
		file: '.cache/books/grierson-doc5-1999.pdf',
		offset: 16,
		fixes: [['fractions ofa half', 'fractions of a half']]
	},
	// Open on the Internet Archive (CC BY-NC-ND 4.0). Printed page p is PDF page p + 14.
	'hendy-doc4-1999': {
		citation:
			'Hendy, M. F. (1999). Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 4: Alexius I to Michael VIII, 1081–1261, part 1. Washington: Dumbarton Oaks',
		url: 'https://archive.org/details/docoins-4',
		file: '.cache/books/hendy-doc4-1999.pdf',
		offset: 14
	},
	'patmos-1-1980': {
		citation:
			'Vranousi, E. L. (ed.) (1980). Βυζαντινά έγγραφα της Μονής Πάτμου, Α΄: Αυτοκρατορικά. Athens: Εθνικόν Ίδρυμα Ερευνών (CC BY-NC-ND 4.0)',
		url: 'https://helios.eie.gr/helios/handle/10442/7361',
		// The EIE's scan with its text layer (the user's download); printed page = PDF page − 181
		// for the documents (the introduction's starred pages are not cited).
		file: '.cache/books/patmos-1-1980.pdf',
		offset: 181
	},
	'patmos-2-1980': {
		citation:
			'Nystazopoulou-Pelekidou, M. (ed.) (1980). Βυζαντινά έγγραφα της Μονής Πάτμου, Β΄: Δημοσίων λειτουργών. Athens: Εθνικόν Ίδρυμα Ερευνών (CC BY-NC-ND 4.0)',
		url: 'https://helios.eie.gr/helios/handle/10442/7359',
		// The EIE's scan with its text layer (the user's download); printed page = PDF page − 25.
		file: '.cache/books/patmos-2-1980.pdf',
		offset: 25
	},
	'morrisson-cheynet-2002': {
		citation:
			'Morrisson, C., & Cheynet, J.-C. (2002). Prices and wages in the Byzantine world. In A. E. Laiou (Ed.), The economic history of Byzantium (Vol. 2, pp. 815–878). Dumbarton Oaks',
		url: 'https://archive.org/details/laiou-economic-history-of-byzantium',
		file: '.cache/books/laiou-2002-ehb.pdf',
		offset: 114
	},
	'morrisson-2002': {
		citation:
			'Morrisson, C. (2002). Byzantine money: Its production and circulation. In A. E. Laiou (Ed.), The economic history of Byzantium (Vol. 3, pp. 909–966). Dumbarton Oaks',
		url: 'https://archive.org/details/laiou-economic-history-of-byzantium',
		file: '.cache/books/laiou-2002-ehb.pdf',
		offset: 128
	},
	'marussi-2022': {
		citation:
			'Marussi, G., Crosera, M., Prenesti, E., Cristofori, D., Callegher, B., & Adami, G. (2022). A multi-analytical approach on silver-copper coins of the Roman Empire to elucidate the economy of the 3rd century A.D. Molecules, 27(20), 6903',
		url: 'https://doi.org/10.3390/molecules27206903',
		file: '.cache/books/marussi-2022.pdf',
		offset: 0
	},
	'duncan-jones-1976': {
		citation:
			'Duncan-Jones, R. P. (1976). The price of wheat in Roman Egypt under the Principate. Chiron, 6, 241–262',
		url: 'https://publications.dainst.org/journals/chiron/1456/5805',
		file: '.cache/books/duncan-jones-1976-price-of-wheat.pdf',
		offset: -239
	},
	'butcher-ponting-2011': {
		citation:
			'Butcher, K., & Ponting, M. (2011). The denarius in the first century. In N. Holmes (Ed.), Proceedings of the XIVth International Numismatic Congress, Glasgow 2009 (Vol. 1, pp. 557–568)',
		url: 'https://wrap.warwick.ac.uk/id/eprint/37877',
		file: '.cache/books/butcher-ponting-2011-denarius-first-century.pdf',
		offset: -556
	},
	// The Royal Numismatic Society's free offprint (copyright; short quotes). Printed page p is PDF page p − 60.
	'butcher-ponting-2012': {
		citation:
			'Butcher, K., & Ponting, M. (2012). The beginning of the end? The denarius in the second century. Numismatic Chronicle, 172, 63–83',
		url: 'https://royalnumismaticsociety.org/NC_Offprints/NC172/NC172_Offprint_120222_Butcher.pdf',
		file: '.cache/books/butcher-ponting-2012.pdf',
		offset: -60
	},
	// Self-published; no licence stated. Its tables 3 and 6 average Le Gentilhomme's assays (1962).
	'pannekeet-antoninianus': {
		citation:
			'Pannekeet, C. G. J. (n.d.). A theory on how the denarius disappeared and the debasement of the antoninianus (self-published)',
		url: 'https://www.pietrocaliceti.com/intranet/libretti/30-A_theory_on_how_the_denarius_disappeared.pdf',
		file: '.cache/books/pannekeet-antoninianus.pdf'
	},
	// Free from Ohio State's repository.
	'caley-mcbride-1956': {
		citation:
			'Caley, E. R., & McBride, H. D. (1956). Chemical composition of antoniniani of Trajan Decius, Trebonianus Gallus, and Valerian. Ohio Journal of Science, 56(5), 285–289',
		url: 'https://kb.osu.edu/items/52f01cfb-0590-5a54-963f-6513d564d984',
		file: '.cache/books/caley-mcbride-1956.pdf',
		offset: -284
	},
	// Free on eScholarship, all rights reserved; short quotes. Printed page p is PDF page p + 2.
	'vymazalova-2016': {
		citation: 'Vymazalová, H. (2016). Ration system. UCLA Encyclopedia of Egyptology, 1(1)',
		url: 'https://escholarship.org/uc/item/8g74r617',
		file: '.cache/books/vymazalova-2016.pdf',
		offset: 2
	},
	// Public domain. Roman-numbered pages, so quotes are looked for anywhere in it; p. XXIV is PDF page 28.
	'prou-1892': {
		citation:
			'Prou, M. (1892). Introduction au catalogue des monnaies mérovingiennes de la Bibliothèque nationale. Rollin et Feuardent',
		url: 'https://tpsalomonreinach.mom.fr/files/original/2d877e616a0f67884204e679f77b21d691d39ac0.pdf',
		file: '.cache/books/prou-1892.pdf'
	},
	'wood-ponting-butcher-2023': {
		citation:
			'Wood, J. R., Ponting, M., & Butcher, K. (2023). Mints not mines: A macroscale investigation of Roman silver coinage. Internet Archaeology, 61',
		url: 'https://doi.org/10.11141/ia.61.10',
		file: '.cache/books/wood-ponting-butcher-2023-mints-not-mines.pdf'
	},
	'eu-3180-78': {
		citation: 'Council Regulation (EEC) No 3180/78',
		url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj',
		file: '.cache/sources/CELEX_31978R3180_EN_TXT.pdf'
	},
	'lon-yearbook-1929': lon('1929', '191215144', 6),
	'lon-yearbook-1930-31': lon('1930/31', '191225742', 6),
	'lon-yearbook-1931-32': lon('1931/32', '191253851', 6),
	'lon-yearbook-1932-33': lon('1932/33', '191253854', 8),
	'lon-yearbook-1933-34': lon('1933/34', '191253857', 8),
	'lon-yearbook-1934-35': lon('1934/35', '191253860', 10),
	'lon-yearbook-1935-36': lon('1935/36', '191253863', 6),
	'lon-yearbook-1936-37': lon('1936/37', '191253866', 6),
	'lon-yearbook-1937-38': lon('1937/38', '191253869', 4),
	'lon-yearbook-1938-39': lon('1938/39', '191253872', 8),
	'lon-yearbook-1939-40': lon('1939/40', '191253875', 4),
	'lon-yearbook-1940-41': lon('1940/41', '191253878', 4),
	'lon-yearbook-1941-42': lon('1941/42', '191253881', 86),
	'lon-yearbook-1942-44': lon('1942/44', '191253905', 6),
	// R-139: the Sicilian tarì before 1735. Google's text layer; its slips in the quoted lines are put right
	// against the page images (pp. 334, 335 and 339 image-checked).
	'bianchini-sicilia-v1': {
		citation:
			'Bianchini, L. (1841). Della storia economico-civile di Sicilia, vol. 1. Palermo: Francesco Lao',
		url: 'https://archive.org/details/bub_gb_OtUTwxJCsS4C',
		file: '.cache/books/bianchini-sicilia-1841-v1.pdf',
		offset: 10,
		fixes: [
			['es,si a dodici', 'essi a dodici'],
			['nel i545\nla', 'nel 1545\nla'],
			['Nel l565', 'Nel 1565'],
			['poi nel\ni6oy', 'poi nel\n1609'],
			['si adoUÒ di', 'si adottò di'],
			['norazione\ndel\n1645', 'norazione\ndel\n1545'],
			['sette , con', 'sette, con'],
			['tari.\n11\npeso', 'tari.\nIl\npeso'],
			['otice due', 'once due'],
			['trappcsi', 'trappesi'],
			['once\nilieci e\nsteriini', 'once\ndieci e\nsterlini'],
			['nel\n11732\ngiunse a ven—\nlisci', 'nel\n1732\ngiunse a ven-\ntisei'],
			['anche\n1’ oncia', 'anche\nl’oncia']
		]
	},
	// R-139: the mark penningar, 1277–1533. The Riksbank's copy; PDF page 1 is printed page 67.
	// R-200: standards before 1800. Printed page p is PDF page p plus the offset.
	'leyten-2004': {
		citation:
			'Leyten, J. (2004). Gold coins of Samudra-Pasai and Acheh. Jaarboek voor Munt- en Penningkunde, 91',
		url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf',
		file: '.cache/books/leyten-2004.pdf',
		offset: 18
	},
	'chen-silver-2026': {
		citation:
			'Chen, T., Li, J., Pang, C. and Zi, Y. (2026). A Thirst for Silver (Graduate Institute, Geneva, HEIDWP24-2026)',
		url: 'https://repository.graduateinstitute.ch/record/322177/files/HEIDWP24-2026.pdf',
		file: '.cache/books/chen-silver-2026.pdf',
		offset: 0
	},
	'album-2011': {
		citation: 'Album, S. (2011). Checklist of Islamic Coins, 3rd edition',
		url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		file: '.cache/books/album-2011.pdf',
		offset: 4
	},
	'mikolajczyk-1980': {
		citation:
			'Mikołajczyk, A. (1980). Obieg pieniężny w Polsce środkowej w wiekach od XVI do XVIII. Acta Archaeologica Lodziensia, 28',
		url: 'https://bazhum.muzhp.pl/media/texts/acta-archaeologica-lodziensia/1980-numer-28/acta_archaeologica_lodziensia-r1980-t-n28-s7-159.pdf',
		file: '.cache/books/mikolajczyk-1980.pdf',
		offset: -5
	},
	'francisco-olmos-2003': {
		citation:
			'Francisco Olmos, J. M. de (2003). La moneda de la Castilla bajo medieval. Universidad Complutense de Madrid',
		url: 'https://www.ucm.es/data/cont/docs/446-2013-08-22-11%20mone.pdf',
		file: '.cache/books/francisco-olmos-2003.pdf',
		offset: -276
	},
	'desimoni-1887': {
		citation:
			'Desimoni, C. Le prime monete d’argento della zecca di Genova ed il loro valore (1139–1493). Atti della Società Ligure di Storia Patria, 19',
		url: 'https://memoriedigitaliliguri.it/Docs/Biblioteca_Digitale/SB/619ed2f0c43179836ebfd1c242eb3493/Estratti/3a352aa28744431693ae230d23eabd61.pdf',
		file: '.cache/books/desimoni-1887.pdf',
		offset: -176
	},
	'gianazza-2013': {
		citation:
			'Gianazza, L. (2013). La zecca di Milano (961 – metà sec. XIII). Bollettino di Numismatica online, Materiali 12',
		url: 'https://www.sibrium.org/wp-content/uploads/BdNonline_Materiali_12_2013.pdf',
		file: '.cache/books/gianazza-2013.pdf',
		offset: 0
	},
	'edvinsson-2010-ch3': {
		citation:
			'Edvinsson, R., Franzén, B., & Söderberg, J. (2010). “Swedish payment systems 995–1534”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden I, Sveriges Riksbank), ch. 3',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf',
		file: '.cache/books/edvinsson-2010-ch3.pdf',
		offset: -66
	},
	// R-139: the Portuguese libra. The thesis's scan has an OCR text layer: the fixes restore what the
	// page images show. PDF page = printed page + 1.
	'henriques-2008': {
		citation:
			'Henriques, A. M. B. de M. de Castro (2008). State Finance, War and Redistribution in Portugal, 1249–1527 (doctoral thesis, University of York)',
		url: 'https://etheses.whiterose.ac.uk/14207/1/508450.pdf',
		file: '.cache/books/henriques-2008.pdf',
		offset: 1,
		fixes: [
			['g Ag per I.', 'g Ag per l.'],
			['Ag per I ..', 'Ag per l..'],
			['real pre to,', 'real preto,'],
			['reckoning in I. s. and d.', 'reckoning in l. s. and d.'],
			['De uss libras e meia', 'De três libras e meia'],
			['Maio real cruzado', 'Meio real cruzado'],
			['real de tres libras', 'real de três libras'],
			['~.159', '0.159']
		]
	},
	// R-139: the real preto of 3½ libras.
	'coimbra-1958': {
		citation:
			'Coimbra, Á. da V. Noções de numismática ibérica (III). Revista de História (São Paulo), 35, 239–',
		url: 'https://revistas.usp.br/revhistoria/article/download/107066/105636/189351',
		file: '.cache/books/coimbra-1958.pdf',
		offset: -238
	},
	// R-142: tobacco at Rock Creek warehouse.
	'willis-2007': {
		citation:
			'Willis, M. W. (2007). A Family Affair: Tobacco Inspection in Lower Frederick County, 1749–1769. Maryland Historical Magazine, 102(2)',
		url: 'https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000407/pdf/msa_sc_5881_1_407.pdf',
		file: '.cache/books/willis-2007.pdf',
		offset: 2
	},
	'mal-og-vog': {
		citation: 'Þjóðskjalasafn Íslands. Mál og vog: mælieiningar, gjaldmiðlar og mynt',
		url: 'https://heimildir.is/wp-content/uploads/MalVog.pdf',
		file: '.cache/books/mal-og-vog.pdf',
		offset: 1
	},
	'kalinski-dwilewicz': {
		citation:
			'Kaliński, J. and Dwilewicz, Ł. (2014). The Transferable Rouble and ‘Socialist Integration’: What Kind of Relationship?',
		url: 'https://doi.org/10.5771/9783845254227_169',
		file: '.cache/books/kalinski-dwilewicz.pdf',
		offset: -168
	},
	'lenid-island-2020': {
		citation:
			'Kristinsdóttir, K. (2020). Lénið Ísland 1541–1683: valdsmenn á Bessastöðum og skjalasafn þeirra. Doctoral thesis, University of Iceland',
		url: 'https://opinvisindi.is/server/api/core/bitstreams/a22357c1-8781-454a-919a-f61a926704d0/content',
		file: '.cache/books/lenid-island-2020.pdf',
		offset: -4
	}
} as const satisfies Record<string, Book>;
export type BookId = keyof typeof BOOKS;
/** Each book's pages as text (pdf_text.py's output), by id. */
export const BOOK_CACHE = resolve(root, '.cache/books');

/** A passage on a printed page of a book or paper in BOOKS. */
export const book = (id: BookId, page: number, quote: string | string[]): Citation => ({
	citation: `${BOOKS[id].citation}, p. ${page}`,
	url: BOOKS[id].url,
	quote,
	book: id,
	page
});

/** A passage in a book in BOOKS that has no printed pages to cite (an e-book), found anywhere in it. */
export const bookText = (id: BookId, quote: string | string[]): Citation => ({
	citation: BOOKS[id].citation,
	url: BOOKS[id].url,
	quote,
	book: id
});

export const wiki = (article: string, quote: string | string[]): Citation => ({
	citation: `Wikipedia, “${article}”`,
	url: `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`,
	quote,
	article
});

/** A document opened and read by hand: its passage isn't checked again when the data is built. */
export const read = (citation: string, url: string, quote: string | string[]): Citation => ({
	citation,
	url,
	quote
});

/**
 * Lemkin, Axis Rule in Occupied Europe (1944), read by hand in a borrowed copy on archive.org
 * (R-095, 2026-12-16): its passages aren't checked again when the data is built.
 */
export const LEMKIN_1944 = {
	citation:
		'Lemkin, R. (1944). Axis Rule in Occupied Europe: Laws of Occupation, Analysis of Government, Proposals for Redress. Washington: Carnegie Endowment for International Peace',
	url: 'https://archive.org/details/axisruleinoccupi0000raph'
};
export const lemkin = (page: number, quote: string | string[]): Citation =>
	read(`${LEMKIN_1944.citation}, p. ${page}`, LEMKIN_1944.url, quote);

/**
 * Books and laws read from their page images for the missing American currencies (R-129): their text
 * layers are poor, so the quotes aren't checked again when the data is built.
 */
export const novaScotia1864 = (page: number, quote: string | string[]): Citation =>
	read(
		`The Revised Statutes of Nova Scotia, third series (Halifax, 1864), p. ${page}`,
		archive('cu31924016981379'),
		quote
	);
export const mccullough1983 = (page: number, quote: string | string[]): Citation =>
	read(
		`McCullough, A. B. (1983). Currency Conversion in British North America, 1760–1900. Archivaria 16, p. ${page}`,
		'https://archivaria.ca/index.php/archivaria/article/view/12649',
		quote
	);
export const mccullough1984 = (page: number, quote: string | string[]): Citation =>
	read(
		`McCullough, A. B. (1984). Money and Exchange in Canada to 1900. Toronto: Dundurn, p. ${page}`,
		archive('moneyexchangeinc0000mccu'),
		quote
	);
export const graham1988 = (page: number, quote: string | string[]): Citation =>
	read(
		`Graham, R. J., Kennedy, E. K. & Becker, J. R. (1988). The Currency and Medals of Prince Edward Island. Willowdale: Numismatic Education Society of Canada, p. ${page}`,
		archive('currencymedalsof0000grah'),
		quote
	);
export const stipriaan1993 = (page: number, quote: string | string[]): Citation =>
	read(
		`van Stipriaan, A. (1993). Surinaams contrast: roofbouw en overleven in een Caraïbische plantagekolonie, 1750–1863. Leiden: KITLV, p. ${page}`,
		archive('oapen-20.500.12657-34669'),
		quote
	);
export const eyma1802 = (page: number, quote: string | string[]): Citation =>
	read(
		`Eyma, W. H. (December 1802), letter, in Oudschans Dentz, F. (1941). Een blik op den toestand van Suriname in 1802. De West-Indische Gids, p. ${page}`,
		archive('DLOC-DIG-NWIG-00025'),
		quote
	);
/**
 * Butlin's history of early Australian money: read in the University of Sydney's e-text of 2002, whose own
 * page numbers are given. In copyright, so cited for facts with short quotes (R-129).
 */
export const butlin1953 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Butlin, S. J. (1953). Foundations of the Australian Monetary System 1788–1851. Melbourne University Press; University of Sydney Library e-text (2002), p. ${page}`,
		'https://ses.library.usyd.edu.au/bitstream/handle/2123/7702/sup0003.pdf',
		quote
	);
/** Little's study of Tonga's currency board: free to reproduce without a fee, if credited (R-129). */
export const little2017 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Little, C. C. (2017). The Tongan Board of Commissioners of Currency (1935–1989): Not an Orthodox Currency Board. Studies in Applied Economics 89. Johns Hopkins University, ${typeof page === 'string' && page.includes('–') ? 'pp.' : 'p.'} ${page}`,
		'https://jscholarship.library.jhu.edu/handle/1774.2/44562',
		quote
	);
/**
 * Eckfeldt and Du Bois of the US Mint: assays of the coins of all nations. Read on the page images (R-136).
 */
export const eckfeldt1842 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Eckfeldt, J. R., & Du Bois, W. E. (1842). A Manual of Gold and Silver Coins of All Nations. Philadelphia: Assay Office of the Mint, p. ${page}`,
		archive('manualofgoldsilv00eckfuoft'),
		quote
	);
export const eckfeldt1852 = (page: number, quote: string | string[]): Citation =>
	read(
		`Eckfeldt, J. R., & Du Bois, W. E. (1852). New Varieties of Gold and Silver Coins, Counterfeit Coins, and Bullion (3rd ed.). New York: G. P. Putnam, p. ${page}`,
		archive('newvarietiesgol00boisgoog'),
		quote
	);
/**
 * Flatt's study of Peru's debased coin, from the American Numismatic Society's open text, which has no page
 * numbers (it begins on p. 191). CC BY-NC, so cited for facts with short quotes (R-136).
 */
export const flatt1988 = (quote: string | string[]): Citation =>
	read(
		'Flatt, H. P. (1988). Moneda Feble in Peru, 1830–1867. In W. L. Bischoff (Ed.), The Coinage of El Perú. New York: American Numismatic Society, pp. 191 ff.',
		'https://numismatics.org/digitallibrary/ark:/53695/nnan75697',
		quote
	);
/** Dargent's history of Peru's money, vol. 2: the Republic. In copyright; facts with short quotes (R-136). */
export const dargent2021 = (page: number, quote: string | string[]): Citation =>
	read(
		`Dargent Chamot, E. (2021). La moneda en el Perú: 450 años de historia, vol. 2, La República. Lima, p. ${page}`,
		'https://www.tesorillo.com/articulos/libro/Peru_vol_2.pdf',
		quote
	);
/** The US consuls' reports on trade, 1856. Read on the page images (R-136). */
export const commercialRelations1856 = (
	vol: 1 | 2 | 3,
	page: number,
	quote: string | string[]
): Citation =>
	read(
		`US Department of State (1856). Report on the Commercial Relations of the United States with All Foreign Nations, vol. ${vol}. Washington, p. ${page}`,
		archive(`commercialrelations0${vol}statrich`),
		quote
	);
/** García's history of Santo Domingo, part 7: 1848 to 1861. Read on the page images (R-136). */
export const garciaCompendio = (page: number, quote: string | string[]): Citation =>
	read(
		`García, J. G. (1893–1906). Compendio de la historia de Santo Domingo, part 7. Santo Domingo, p. ${page}`,
		archive('compendiodelahi00garcgoog'),
		quote
	);
/** García's part 5, on the first Republic's early years. Read on the page images (R-136). */
export const garciaCompendio5 = (page: number, quote: string | string[]): Citation =>
	read(
		`García, J. G. (1894). Compendio de la historia de Santo Domingo, 3rd ed., vol. 2. Santo Domingo, p. ${page}`,
		archive('compendiodelahi02garcgoog'),
		quote
	);
/** García's history of the Dominican Republic after 1865. Read on the page images (R-136). */
export const garciaModerna = (page: number, quote: string | string[]): Citation =>
	read(
		`García, J. G. (1906). Compendio de la historia de Santo Domingo, 3rd ed., vol. 4, Historia moderna. Santo Domingo, p. ${page}`,
		archive('compendiodelahis04garc'),
		quote
	);
/** Schoenrich, who went with Hollander on his inquiry into the Dominican debt. Read on the page images (R-136). */
export const schoenrich1918 = (page: number, quote: string | string[]): Citation =>
	read(
		`Schoenrich, O. (1918). Santo Domingo: A Country with a Future. New York: Macmillan, p. ${page}`,
		archive('santodomingocoun00scho'),
		quote
	);
/** The US consuls' yearly reports on trade. Read on the page images (R-136). */
export const commercialRelations = (
	year: '1866–67' | '1896–97' | '1898',
	page: number,
	quote: string | string[]
): Citation =>
	read(
		`US Department of State. Commercial Relations of the United States with Foreign Countries, ${year}${year === '1866–67' ? '' : ', vol. 1'}. Washington, p. ${page}`,
		archive(
			{
				'1866–67': 'commercialrelati1866unit',
				'1896–97': 'commercialrelat15unkngoog',
				'1898': 'commercialrelat06unkngoog'
			}[year]
		),
		quote
	);
/**
 * Yearly series of Peru's central bank, BCRPData, free to reuse with the source named. Read in the Wayback
 * Machine's copies: on 2026-12-20 the live pages and the bank's API gave the years without the values (R-136).
 */
const BCRP_SERIES = {
	CD12047DA: ['Cambio Soles Plata Billetes', '20260712002643'],
	CD12048DA: ['Letras sobre Londres 90 d/v (peniques)', '20260720013913'],
	CD12049DA: ['Letras sobre Londres 90 d/v Soles Plata (peniques)', '20250523061242'],
	CD12083DA: ['En el Año - Más bajo - Dólares por Libra Peruana', '20250114222444']
} as const;
export const bcrpSeries = (id: keyof typeof BCRP_SERIES, quote: string | string[]): Citation =>
	read(
		`Banco Central de Reserva del Perú, BCRPData, series ${id}, “${BCRP_SERIES[id][0]}”`,
		`https://web.archive.org/web/${BCRP_SERIES[id][1]}/https://estadisticas.bcrp.gob.pe/estadisticas/series/anuales/resultados/${id}/html`,
		quote
	);
/** Armas Asín on Peru's war finance, 1879–80. Read in the journal's open copy (R-136). */
export const armas2001 = (page: number, quote: string | string[]): Citation =>
	read(
		`Armas Asín, F. (2001). Financiar la guerra: planes fiscales, lucha política y crisis inflacionaria en el Perú (1879–1880). Histórica 25(2), p. ${page}`,
		'https://revistas.pucp.edu.pe/index.php/historica/article/download/8713/9090',
		quote
	);
/** Newfoundland's act on “sterling” and “currency”, 1862. Read in the University of New Brunswick's copy (R-136). */
export const newfoundlandAct1862 = (quote: string | string[]): Citation =>
	read(
		'Newfoundland (1862). An Act to declare the Intention or Meaning of the Words “British Sterling,” and “Sterling”, 25 Vict. c. 10',
		'https://bnald.lib.unb.ca/sites/default/files/NL_1862_cap%2010_edited.pdf',
		quote
	);
/** The Statesman's Year-Book, 1899, on Santo Domingo. Read on the page image (R-136). */
export const statesman1899 = (quote: string | string[]): Citation =>
	read(
		'The Statesman’s Year-Book, American Edition (1899). New York: Macmillan, p. 986',
		'https://en.wikisource.org/wiki/Page:Statesman%27s_Year-Book_1899_American_Edition.djvu/1342',
		quote
	);
/** Dunlop, who was in Central America in 1844–46. Read on the page image (R-136). */
export const dunlop1847 = (page: number, quote: string | string[]): Citation =>
	read(
		`Dunlop, R. G. (1847). Travels in Central America. London: Longman, p. ${page}`,
		archive('travelsincentra00dunlgoog'),
		quote
	);
/** Four witnesses to Honduras's copper money, and the mint's own history. Read on the page images (R-136). */
export const squier1855 = (page: number, quote: string | string[]): Citation =>
	read(
		`Squier, E. G. (1855). Notes on Central America. New York: Harper, p. ${page}`,
		archive('notesoncentralam00squi'),
		quote
	);
export const scherzer1857 = (page: number, quote: string | string[]): Citation =>
	read(
		`Scherzer, C. (1857). Wanderungen durch die mittel-amerikanischen Freistaaten. Braunschweig: Westermann, p. ${page}`,
		archive('durchdiemittel00sche'),
		quote
	);
export const dalton1855 = (page: number, quote: string): Citation =>
	read(
		`Dalton, H. G. (1855). The History of British Guiana, vol. I. London: Longman, p. ${page}`,
		archive('historybritishg01daltgoog'),
		quote
	);
/** Demerara's newspaper, in a transcript made from microfilm. */
export const demerary1813 = (issue: string, page: string, quote: string): Citation =>
	read(
		`Essequebo and Demerary Royal Gazette, ${issue} (transcript by J. Wilmer)`,
		`https://www.vc.id.au/edg/${page}edrg.html`,
		quote
	);
export const martin1834 = (pages: string, quote: string | string[]): Citation =>
	read(
		`Martin, R. M. (1834). History of the British Colonies, vol. II. London: Cochrane, pp. ${pages}`,
		archive('historyofbritish02mart'),
		quote
	);
export const martinGuiana1839 = (quote: string): Citation =>
	read(
		'Martin, R. M. (1839). Statistics of the Colonies of the British Empire. London: W. H. Allen, p. 134',
		archive('statisticsofcolo00mart_0'),
		quote
	);
export const deleage1887 = (page: number, quote: string | string[]): Citation =>
	read(
		`Deléage, P. (1887). Haïti en 1886. Paris: Dentu, p. ${page}`,
		'https://manioc.org/sites/default/files/2024-02/haitien188_0.pdf',
		quote
	);
export const marcelin1892 = (page: number, quote: string): Citation =>
	read(
		`Marcelin, L.-J. (1892). Haïti: ses guerres civiles. Paris: Rousseau, p. ${page}`,
		archive('hatisesguerresc00marcgoog'),
		quote
	);
/** Port-au-Prince's daily, on the page images of the Digital Library of the Caribbean (R-136). */
export const nouvelliste = (
	date: string,
	issue: string,
	page: number,
	quote: string | string[]
): Citation =>
	read(
		`Le Nouvelliste (Port-au-Prince), ${date}, p. ${page}`,
		`https://dloc.com/UF00000081/${issue}`,
		quote
	);
/** The colonial records of North Carolina (Saunders, ed.), on the page images (R-136). */
export const ncColonialRecords = (
	volume: 'II' | 'IV',
	page: number,
	quote: string | string[]
): Citation =>
	read(
		`Saunders, W. L. (Ed.) (1886). The Colonial Records of North Carolina, vol. ${volume}. Raleigh, p. ${page}`,
		archive(
			volume === 'II' ? 'state-records-north-carolina_1713-1728_2' : 'colonialrecordso04nort'
		),
		quote
	);
/** Read on the page images (R-136). */
export const beyer1823 = (page: number, quote: string | string[]): Citation =>
	read(
		`Beyer, E. (1823). Beyträge zur Kenntniß des gegenwärtigen Zustandes der Kolonie Suriname. Nuremberg: Schrag, p. ${page}`,
		archive('bub_gb_7nk6AAAAcAAJ'),
		quote
	);
export const marcelin1896 = (page: number, quote: string): Citation =>
	read(
		`Marcelin, F. (1896). Haïti et sa Banque nationale. Paris: Kugelmann, p. ${page}`,
		archive('hatietsabanquen00marcgoog'),
		quote
	);
export const wells1857 = (page: number, quote: string | string[]): Citation =>
	read(
		`Wells, W. V. (1857). Explorations and Adventures in Honduras. New York: Harper, p. ${page}`,
		archive('explorationsadve00inwell'),
		quote
	);
export const lazo1888 = (page: number, quote: string | string[]): Citation =>
	read(
		`Lazo, J. E. (1888), on the history of the coinage, reprinted in Revista de la Universidad (Tegucigalpa), February 1909, p. ${page}`,
		'https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/202/RUNAH190902.pdf?sequence=2&isAllowed=y',
		quote
	);
export const vera1899 = (page: number, quote: string | string[]): Citation =>
	read(
		`Vera, R. (1899). Apuntes para la historia de Honduras. Santiago de Chile, p. ${page}`,
		archive('apuntesparalahis00vera'),
		quote
	);
/** An auction catalogue's note, unsigned and without its source. Read in a browser: the site refuses scripts. */
export const heritage2014Honduras = (quote: string | string[]): Citation =>
	read(
		'Heritage Auctions (2014). Sale 3032, Chicago, lot 25211: Honduras, pattern 8 pesos of 1862',
		'https://coins.ha.com/itm/honduras/world-coins/honduras-republic-bronze-proof-pattern-8-pesos-1862-t-a-/a/3032-25211.s',
		quote
	);
export const squier1858 = (page: number, quote: string | string[]): Citation =>
	read(
		`Squier, E. G. (1858). The States of Central America. New York: Harper, p. ${page}`,
		archive('statescentralam00squigoog'),
		quote
	);
/** Colombia's laws of 1826, and New Granada's in force in 1845. Read on the page images (R-136). */
export const colombiaLaws1826 = (page: number, quote: string | string[]): Citation =>
	read(
		`Coleccion de las leyes dadas por el Congreso Constitucional de la Republica de Colombia (Bogotá, 1826–27), p. ${page}`,
		archive('colecciondelasle01colo'),
		quote
	);
export const newGranadaLaws1845 = (page: number, quote: string | string[]): Citation =>
	read(
		`Recopilacion de leyes de la Nueva Granada (Bogotá, 1845), p. ${page}`,
		archive('recopilacindele00plazgoog'),
		quote
	);
/** Simons's description of Curaçao, in the DBNL's text (R-136). */
export const simons1868 = (page: number, quote: string | string[]): Citation =>
	read(
		`Simons, G. J. (1868). Beschrijving van het eiland Curaçou. Oosterwolde, p. ${page}`,
		'https://www.dbnl.org/tekst/simo041besc01_01/simo041besc01_01_0011.php',
		quote
	);
/** Pacific Islands Monthly, read from the page images in the National Library of Australia's Trove. */
export const pacificIslandsMonthly = (
	date: string,
	page: number,
	object: string,
	quote: string | string[]
): Citation =>
	read(`Pacific Islands Monthly, ${date}, p. ${page}`, `https://nla.gov.au/${object}`, quote);
export const knapman1987 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Knapman, B. (1987). Fiji’s economic history, 1874–1939: studies of capitalist colonial development. Pacific Research Monograph 15. Canberra: Australian National University, p. ${page}`,
		'https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/dfdb9aff-8e26-4b80-a5d6-1b0c130d9b87/content',
		quote
	);
/** The BIS's annual report published in `year`; the quotation's printed page. */
export const bisReport = (
	ordinal: string,
	year: number,
	page: number | string,
	quote: string | string[]
): Citation =>
	read(
		`Bank for International Settlements (${year}). ${ordinal} Annual Report. Basle, p. ${page}`,
		`https://www.bis.org/publications/annual-report-${year}.pdf`,
		quote
	);
export const fabius1917 = (page: number, quote: string | string[]): Citation =>
	read(
		`Fabius, G. J., Muntwezen, in Benjamins, H. D. & Snelleman, J. F. (eds) (1914–1917). Encyclopaedie van Nederlandsch West-Indië, p. ${page}`,
		'https://www.dbnl.org/tekst/benj004ency01_01/benj004ency01_01_0016.php',
		quote
	);
export const surinaamscheAlmanak1827 = (page: number, quote: string | string[]): Citation =>
	read(
		`Surinaamsche Almanak voor het Jaar 1827 (1826). Paramaribo, p. ${page}`,
		'https://www.dbnl.org/tekst/_sur001182701_01/_sur001182701_01_0016.php',
		quote
	);
export const shortt1925 = (page: number, quote: string | string[]): Citation =>
	read(
		`Shortt, A. (1925). Documents relating to Canadian Currency, Exchange and Finance during the French Period, vol. 1. Ottawa, p. ${page}`,
		archive('trent_0199900041989_1'),
		quote
	);
export const wolbers1861 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Wolbers, J. (1861). Geschiedenis van Suriname. Amsterdam: H. de Hoogh, ${/–/.test(String(page)) ? 'pp.' : 'p.'} ${page}`,
		archive('bub_gb_9VdVAAAAcAAJ'),
		quote
	);
export const gouge1852 = (page: number, quote: string | string[]): Citation =>
	read(
		`Gouge, W. M. (1852). The Fiscal History of Texas. Philadelphia: Lippincott, Grambo, p. ${page}`,
		archive('fiscalhisttexas00gougrich'),
		quote
	);
export const casarino1922 = (page: number, quote: string | string[]): Citation =>
	read(
		`Casarino, N. (1922). El Banco de la Provincia de Buenos Aires en su primer centenario. Buenos Aires, p. ${page}`,
		archive('elbancodelaprovi00casauoft'),
		quote
	);
export const mulhall1869 = (page: number, quote: string | string[]): Citation =>
	read(
		`Mulhall, M. G. and E. T. (1869). Handbook of the River Plate. Buenos Aires: Standard, second series of pages, p. ${page}`,
		archive('handbookofriverp00mulhrich'),
		quote
	);
export const pillado1901 = (page: number, quote: string | string[]): Citation =>
	read(
		`Pillado, J. El papel moneda argentino. Buenos Aires, p. ${page}`,
		archive('el-papel-moneda-argentino-1810-1900-jorge-pillado'),
		quote
	);
export const agote1887 = (page: number, quote: string | string[]): Citation =>
	read(
		`Agote, P. (1887). Informe del Presidente del Crédito Público Nacional, book 4. Buenos Aires, p. ${page}`,
		archive('informedelpresi02nacigoog'),
		quote
	);
export const lewellin1833 = (page: number, quote: string | string[]): Citation =>
	read(
		`Lewellin, J. L. (1833). Emigration: Prince Edward Island. London: Knight, p. ${page}`,
		archive('cihm_24317'),
		quote
	);
export const macgregor1833 = (page: number, quote: string | string[]): Citation =>
	read(
		`MacGregor, J. (1833). British America, 2nd ed., vol. 1. Edinburgh: Blackwood, p. ${page}`,
		archive('britishamerica01macggoog'),
		quote
	);
export const regneMilitaire1870 = (page: number, quote: string | string[]): Citation =>
	read(
		`Règne militaire en Canada (Montreal, 1870), p. ${page}`,
		archive('rgnemilitaireenc01vige'),
		quote
	);
export const surinameOrdinances = (page: number, quote: string | string[]): Citation =>
	read(
		`Gouvernements-Bladen van de Kolonie Suriname, 1816–1826, p. ${page}`,
		archive('bub_gb_LPlUAAAAcAAJ'),
		quote
	);
export const lans1842 = (page: number, quote: string | string[]): Citation =>
	read(
		`Lans, W. H. (1842). Bijdrage tot de kennis der kolonie Suriname, p. ${page}`,
		archive('bub_gb_9Lk0AAAAIAAJ'),
		quote
	);

/** A citation as text for a note shown to users: Source: Wikipedia, “X”: “quote”. */
const archive = (id: string) => `https://archive.org/details/${id}`;
/**
 * Books read from their page images for Vietnam's quan and the Central Asian tenga: their text layers
 * misread the figures, so the quotes aren't checked again when the data is built (R-124).
 */
export const schroeder1905 = (page: number | string, quote: string | string[]): Citation =>
	read(
		`Schroeder, A. (1905). Annam. Études numismatiques. Paris: Imprimerie nationale, p. ${page}`,
		archive('annamtudesnumis00schrgoog'),
		quote
	);
export const logofet1911 = (page: number, quote: string | string[]): Citation =>
	read(
		`Логофет, Д. Н. (1911). Бухарское ханство под русским протекторатом, vol. II, p. ${page}`,
		archive('logofetdnbuharskoehanstvopodrusskimpro6'),
		quote
	);
export const masalsky1913 = (quote: string | string[]): Citation =>
	read(
		'Масальский, В. И. (1913). Туркестанский край (Россия, vol. 19), p. 554',
		archive('rossijat19turkestanskijkraj6'),
		quote
	);
export const becker1968 = (page: number, quote: string | string[]): Citation =>
	read(
		`Becker, S. (1968). Russia’s Protectorates in Central Asia: Bukhara and Khiva, 1865–1924. Harvard University Press, p. ${page}`,
		archive('dli.pahar.3354'),
		quote
	);
/** Press cuttings of 1890–1942 on the sapèque, typed out by the site; its pages, not the papers'. */
export const sapequesPress = (paper: string, quote: string | string[]): Citation =>
	read(
		`${paper}, as transcribed by Entreprises coloniales françaises, “Sapèques, tiêns et ligatures”`,
		'https://www.entreprises-coloniales.fr/inde-indochine/Sapeques_et_ligatures.pdf',
		quote
	);

/** The Dai-Ichi Bank's report on Korea's currency, read from the page images: its text layer is poor (R-119). */
export const daiIchi1909 = (page: number, quote: string | string[]): Citation =>
	read(
		`Dai-Ichi Ginko (1909). Report on Currency Adjustment in Korea. Tokyo, p. ${page}`,
		'https://archive.org/details/dai-ichiginkolimited_reportoncurrencyadjustmentinkorea_1909',
		quote
	);

export const citeText = (c: Citation) =>
	`Source: ${c.citation}: ${quotes(c)
		.map((q) => `“${q}”`)
		.join(' … ')}`;

export const quotes = (c: Citation): string[] => (Array.isArray(c.quote) ? c.quote : [c.quote]);

const cacheFile = (article: string) => resolve(WIKI_CACHE, `${article.replace(/[ /]/g, '_')}.json`);

/**
 * Whitespace, quotes and dashes vary between renderings; compare without them. Plain text also
 * loses superscripts and set fractions ("10¹²" is "1012", "2⅔" "22⁄3"): a quotation has them as the
 * page does.
 */
const norm = (s: string) =>
	s
		.normalize('NFC')
		.replace(/[²³¹⁰⁴-⁹¼-¾⅐-⅞]/g, (c) => c.normalize('NFKC'))
		.replace(/[‘’ʼ']/g, "'")
		.replace(/[“”"]/g, '"')
		.replace(/[‐-―−]/g, '-')
		.replace(/\s+/g, ' ')
		.toLowerCase();

const docFile = (doc: DocId) => resolve(TEXT_CACHE, `${doc}.txt`);

function docText(doc: DocId): string | undefined {
	const f = docFile(doc);
	return existsSync(f) ? readFileSync(f, 'utf8') : undefined;
}

/** Each source's text, normalised, read once a run: many citations quote the same source. */
const normed = new Map<string, string | undefined>();
const normText = (key: string, read: () => string | undefined) => {
	if (!normed.has(key)) {
		const text = read();
		normed.set(key, text === undefined ? undefined : norm(text));
	}
	return normed.get(key);
};

const bookFile = (id: BookId) => resolve(BOOK_CACHE, `${id}.json`);

/** Each book's pages, parsed once a run (keyed by the cache file's time, as readBooks can rewrite it). */
const parsedBooks = new Map<string, string[]>();

/** A book's pages, or undefined when its PDF hasn't been read (`readBooks`). */
function bookPages(id: BookId): string[] | undefined {
	const f = bookFile(id);
	if (!existsSync(f)) return undefined;
	const key = `${id} ${statSync(f).mtimeMs}`;
	if (!parsedBooks.has(key)) parsedBooks.set(key, readBookPages(id, f));
	return parsedBooks.get(key);
}

function readBookPages(id: BookId, f: string): string[] {
	const pages = (JSON.parse(readFileSync(f, 'utf8')) as { pages: string[] }).pages;
	const fixes = (BOOKS[id] as Book).fixes ?? [];
	return pages.map((p) => fixes.reduce((t, [wrong, printed]) => t.replaceAll(wrong, printed), p));
}

/**
 * PDF text as prose: ligatures unfolded (ﬁ → fi), and words broken across lines joined
 * ("hyper-\ninflation" → "hyperinflation"). A hyphen that belongs to the word is lost too, so
 * book quotes are compared with their hyphens taken out the same way (`bookNorm`). The patterns
 * start at the hyphen and look back: starting at every letter took several times as long.
 */
const prose = (s: string) =>
	s
		// Some typesetting leaves a space after a ligature ("signiﬁ cant").
		.replace(/([\uFB00-\uFB06])\s+(?=\p{Ll})/gu, '$1')
		.normalize('NFKC')
		.replace(/(?<=\p{L})[-‐\u00AD]\s*\n\s*(?=\p{L})/gu, '');
const bookNorm = (s: string) => norm(prose(s)).replace(/(?<=\p{L})-(?=\p{L})/gu, '');

/** The pages of a book searched whole, as compared: worked out once, not for each quote. */
const normedPages = new WeakMap<string[], string[]>();
function bookNormPages(pages: string[]): string[] {
	let normed = normedPages.get(pages);
	if (!normed) normedPages.set(pages, (normed = pages.map(bookNorm)));
	return normed;
}

/**
 * Where `quote` is in a book: the PDF page index it starts on, or undefined. Looked for on the
 * cited page and the next together (a quote can run over), then anywhere, to say where it is.
 * A running head other than the page number breaks a quote over a page turn: cite its two parts
 * as two quotes.
 */
export function findInBook(pages: string[], quote: string, from?: number): number | undefined {
	const q = bookNorm(quote);
	// Over a page turn, without the next page's number at its head ("cen-" | "354" | "tury").
	const next = (i: number) => (pages[i + 1] ?? '').replace(/^\s*\d+\s*\n/, '');
	const at = (i: number) => bookNorm(`${pages[i] ?? ''}${next(i)}`).includes(q);
	if (from !== undefined && at(from)) return from;
	// Elsewhere: the page it is wholly on, else the one it starts on.
	const alone = bookNormPages(pages).findIndex((p) => p.includes(q));
	if (alone >= 0) return alone;
	const i = pages.findIndex((_, i) => at(i));
	return i < 0 ? undefined : i;
}

function articleText(article: string): string | undefined {
	const f = cacheFile(article);
	if (!existsSync(f)) return undefined;
	const d = JSON.parse(readFileSync(f, 'utf8')) as {
		query: { pages: Record<string, { extract?: string; missing?: string }> };
	};
	const page = Object.values(d.query.pages)[0];
	return page && !('missing' in page) ? page.extract : undefined;
}

/** Problems with `cites`: a quote not found in its article, or an article not cached. */
export function checkCitations(cites: { label: string; cite: Citation }[]): string[] {
	return cites.flatMap(({ label, cite }) => checkCitation(label, cite));
}

/**
 * Bump when the matching below changes (norm, findInBook, the page rule), so that
 * `checkCitationsRemembered` checks every citation again.
 */
const CHECK_VERSION = 2;

/** The citations that passed, by key (`checkKey`): gitignored, local to each checkout. */
export const CHECKED_FILE = resolve(root, '.cache/citations-checked.json');

/** The cached text a citation is checked against. */
function sourceFile(cite: Citation): string | undefined {
	if (cite.book) return bookFile(cite.book);
	if (cite.doc) return docFile(cite.doc);
	if (cite.article) return cacheFile(cite.article);
	return undefined;
}

/**
 * A citation as checked: the citation itself, its book's entry (offset, fixes), and the size and
 * time of the source text it was checked against. Any change to these makes a new key.
 */
function checkKey(cite: Citation): string {
	const f = sourceFile(cite);
	const st = f && existsSync(f) ? statSync(f) : undefined;
	return createHash('sha256')
		.update(
			JSON.stringify([
				CHECK_VERSION,
				cite,
				cite.book ? BOOKS[cite.book] : null,
				st ? [st.size, st.mtimeMs] : null
			])
		)
		.digest('hex')
		.slice(0, 32);
}

/**
 * As `checkCitations`, but skipping citations that passed before unchanged against an unchanged
 * source, and remembering those that pass now. Only passes are remembered; a failure is checked
 * again every run.
 */
export function checkCitationsRemembered(
	cites: { label: string; cite: Citation }[],
	/** The tests only read what `pnpm data:citations` remembered: each has a part of the citations. */
	remember = true
): {
	problems: string[];
	skipped: number;
} {
	let before = new Set<string>();
	if (existsSync(CHECKED_FILE)) {
		const saved = JSON.parse(readFileSync(CHECKED_FILE, 'utf8')) as {
			version?: number;
			keys?: string[];
		};
		if (saved.version === CHECK_VERSION) before = new Set(saved.keys ?? []);
	}
	const after = new Set<string>();
	const problems: string[] = [];
	let skipped = 0;
	for (const { label, cite } of cites) {
		const key = checkKey(cite);
		if (before.has(key)) {
			after.add(key);
			skipped++;
			continue;
		}
		const found = checkCitation(label, cite);
		problems.push(...found);
		if (!found.length) after.add(key);
	}
	if (!remember) return { problems, skipped };
	mkdirSync(dirname(CHECKED_FILE), { recursive: true });
	writeFileSync(
		CHECKED_FILE,
		JSON.stringify({ version: CHECK_VERSION, keys: [...after].sort() }) + '\n'
	);
	return { problems, skipped };
}

/** Problems with one citation. */
function checkCitation(label: string, cite: Citation): string[] {
	const problems: string[] = [];
	{
		const qs = quotes(cite);
		if (!qs.length || qs.some((q) => !q.trim())) problems.push(`${label}: citation has no quote`);
		if (cite.book) {
			const b = BOOKS[cite.book];
			const pages = bookPages(cite.book);
			if (pages === undefined) {
				problems.push(`${label}: ${cite.book} not read (pnpm data:citations; PDF ${b.file})`);
				return problems;
			}
			const offset = 'offset' in b ? b.offset : undefined;
			const want =
				cite.page === undefined || offset === undefined ? undefined : cite.page + offset - 1;
			for (const q of qs) {
				const i = findInBook(pages, q, want);
				if (i === undefined) problems.push(`${label}: quote not found in ${cite.citation}: “${q}”`);
				else if (want !== undefined && i !== want)
					problems.push(
						`${label}: quote is on p. ${i - offset! + 1}, not p. ${cite.page}, of ${b.citation}: “${q}”`
					);
			}
			return problems;
		}
		if (cite.doc) {
			const doc = cite.doc;
			const text = normText(`doc ${doc}`, () => docText(doc));
			if (text === undefined) {
				problems.push(`${label}: ${doc} not cached (pnpm data:citations)`);
				return problems;
			}
			for (const q of qs)
				if (!text.includes(norm(q)))
					problems.push(`${label}: quote not found in ${cite.citation}: “${q}”`);
			return problems;
		}
		if (!cite.article) return problems;
		const article = cite.article;
		const text = normText(`article ${article}`, () => articleText(article));
		if (text === undefined) {
			problems.push(`${label}: ${cite.citation} not cached (pnpm data:citations)`);
			return problems;
		}
		for (const q of qs)
			if (!text.includes(norm(q)))
				problems.push(`${label}: quote not found in ${cite.citation}: “${q}”`);
	}
	return problems;
}

/** The Python with PyMuPDF that reads PDFs (pdf_text.py). */
const PDF_PYTHON =
	process.env.PDF_PYTHON ?? resolve(homedir(), '.local/share/pdf-tools/bin/python');

/**
 * Read the PDFs of the books `cites` refer to into .cache/books/, where not read yet or changed
 * since. A PDF we don't have is left for checkCitations to report.
 */
export function readBooks(cites: Citation[]): void {
	mkdirSync(BOOK_CACHE, { recursive: true });
	for (const id of new Set(cites.map((c) => c.book).filter((b): b is BookId => !!b))) {
		const book: Book = BOOKS[id];
		const pdf = resolve(root, book.file);
		if (!existsSync(pdf)) continue;
		const out = bookFile(id);
		// PDF pages (1-based) to read by OCR; the cache is stale if they changed.
		const forced = (book.ocrPages ?? []).map((p) => p + (book.offset ?? 0));
		// The only pages OCR may read: each quoted page and the next (a quote can run over), when
		// every citation of the book gives its page. A long scan without a text layer is then read
		// in seconds rather than an hour; a quote cited on the wrong page is reported as not found
		// rather than found elsewhere.
		const ofBook = cites.filter((c) => c.book === id);
		const only =
			book.offset !== undefined && ofBook.every((c) => c.page !== undefined)
				? [
						...new Set(ofBook.flatMap((c) => [c.page! + book.offset!, c.page! + book.offset! + 1]))
					].sort((a, b) => a - b)
				: undefined;
		const cached = existsSync(out)
			? (JSON.parse(readFileSync(out, 'utf8')) as {
					forced?: number[];
					only?: number[] | null;
					lang?: string;
				})
			: undefined;
		const lang = book.ocrLang ?? 'eng';
		// Fresh if read since the PDF changed, with the same forced pages and language, and every page now
		// needed was open to OCR then (a cache without a limit had every page open).
		const fresh =
			cached !== undefined &&
			statSync(out).mtimeMs >= statSync(pdf).mtimeMs &&
			JSON.stringify(cached.forced ?? []) === JSON.stringify(forced) &&
			(cached.lang ?? 'eng') === lang &&
			(!cached.only || ((only ?? []).every((p) => cached.only!.includes(p)) && only !== undefined));
		if (fresh) continue;
		console.log(`  ↓ ${id} (reading ${book.file})`);
		if (!existsSync(PDF_PYTHON))
			throw new Error(
				`${id}: reading PDFs needs Python with PyMuPDF; set PDF_PYTHON (now ${PDF_PYTHON})`
			);
		execFileSync(
			PDF_PYTHON,
			[
				'-I',
				resolve(root, 'scripts/data/pdf_text.py'),
				pdf,
				out,
				...(forced.length ? ['--ocr-pages', forced.join(',')] : []),
				...(only ? ['--ocr-only', only.join(',')] : []),
				...(lang === 'eng' ? [] : ['--lang', lang])
			],
			{ stdio: ['ignore', 'inherit', 'inherit'] }
		);
	}
}

/** A sheet as text, a line per row, with the day numbers of its column of dates written YYYY-MM-DD. */
export function workbookText(rows: Record<string, string>[], dates: string): string {
	return rows
		.map((row) =>
			Object.entries(row)
				.map(([column, value]) =>
					column === dates && /^\d+$/.test(value)
						? new Date(Date.UTC(1899, 11, 30 + Number(value))).toISOString().slice(0, 10)
						: value
				)
				.join(' ')
		)
		.join('\n');
}

/** A page of the Wayback Machine, fetched by scripts/dev/wayback.sh, which fails if the Archive is refusing us. */
function archived(url: string): Response {
	const file = execFileSync(resolve(root, 'scripts/dev/wayback.sh'), [url], {
		encoding: 'utf8',
		stdio: ['ignore', 'pipe', 'inherit']
	}).trim();
	const type = existsSync(`${file}.type`) ? readFileSync(`${file}.type`, 'utf8').trim() : '';
	return new Response(readFileSync(file), type ? { headers: { 'content-type': type } } : {});
}

/** Fetch the articles and documents `cites` refer to that aren't cached yet, politely. */
export async function fetchMissing(cites: Citation[]): Promise<void> {
	readBooks(cites);
	mkdirSync(TEXT_CACHE, { recursive: true });
	for (const d of new Set(cites.map((c) => c.doc).filter((d): d is DocId => !!d))) {
		if (existsSync(docFile(d))) continue;
		const source = DOCS[d]!;
		// The Internet Archive's pages go through one queue and cache for every session (it blocks by address).
		const res = source.text.startsWith('https://web.archive.org/')
			? archived(source.text)
			: await fetch(source.text, { headers: { 'user-agent': USER_AGENT } });
		if (!res.ok) throw new Error(`${d}: HTTP ${res.status}`);
		if (source.workbook) {
			const { readFirstSheet } = await import('./sources/xlsx.js');
			const rows = readFirstSheet(Buffer.from(await res.arrayBuffer()));
			writeFileSync(docFile(d), workbookText(rows, source.workbook));
			console.log(`  ↓ ${d}`);
			continue;
		}
		// In the charset the server gives (older pages are windows-1250 and the like), not always UTF-8.
		const charset = /charset=([\w-]+)/i.exec(res.headers.get('content-type') ?? '')?.[1] ?? 'utf-8';
		const body = new TextDecoder(charset).decode(await res.arrayBuffer());
		writeFileSync(docFile(d), source.html ? pageText(body) : body);
		console.log(`  ↓ ${d}`);
		await new Promise((r) => setTimeout(r, 2000));
	}
	mkdirSync(WIKI_CACHE, { recursive: true });
	const titles = [...new Set(cites.map((c) => c.article).filter((a): a is string => !!a))];
	for (const t of titles) {
		if (existsSync(cacheFile(t))) continue;
		const url = new URL('https://en.wikipedia.org/w/api.php');
		for (const [k, v] of Object.entries({
			action: 'query',
			prop: 'extracts',
			explaintext: '1',
			redirects: '1',
			format: 'json',
			maxlag: '5',
			titles: t
		}))
			url.searchParams.set(k, v);
		// Wikipedia rate-limits bursts: wait as long as it asks (Retry-After), a few times over.
		let res: Response | undefined;
		for (let attempt = 0; attempt < 5; attempt++) {
			res = await fetch(url, {
				headers: { 'user-agent': USER_AGENT }
			});
			if (res.status !== 429 && res.status < 500) break;
			const wait = Number(res.headers.get('retry-after')) || 30 * (attempt + 1);
			console.log(`  … ${t}: HTTP ${res.status}, waiting ${wait}s`);
			await new Promise((r) => setTimeout(r, wait * 1000));
		}
		if (!res!.ok) throw new Error(`${t}: HTTP ${res!.status}`);
		writeFileSync(cacheFile(t), await res!.text());
		console.log(`  ↓ ${t}`);
		await new Promise((r) => setTimeout(r, 2000));
	}
}
