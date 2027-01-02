/**
 * The licence or terms of the sources whose own entry (SOURCES, LINEAGE_SOURCES, EVENT_SOURCES)
 * records none: the documents behind currency changes and events, mostly laws and central banks'
 * pages. `/about/sources` shows them. Read 2026-12-24 unless a group says otherwise.
 *
 * What the app takes from all of these is single facts (a date, a ratio, a rate) and short quotes,
 * so "figures cited" and "facts cited" say what is done, not what the owner allows. An open licence
 * is given only where the publisher states it. "No terms found" means that the page or document
 * states none; where the site couldn't be read, the entry says so.
 *
 * A new source gives its licence in its own entry, or here; attributions.test.ts fails without one.
 */
interface LicenceGroup {
	licence: string;
	/** Where it was read, with the words it rests on where they are not plain from the licence. */
	read: string;
	ids: readonly string[];
}

/** Wikimedia Commons's pages on each country's copyright law, which cite the law's articles. */
const COMMONS = 'commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/';

/** A law or other official text that its country's copyright law leaves unprotected. */
const officialText = (provision: string, read: string, ...ids: string[]): LicenceGroup => ({
	licence: `Public domain (a law or official text: ${provision})`,
	read,
	ids
});

/** Out of copyright by age; `ids` are works of the 19th century or earlier. */
const old = (year: number, ...ids: string[]): LicenceGroup => ({
	licence: `Public domain (published ${year})`,
	read: 'The date of publication',
	ids
});

/** Published before 1931: the United States' term of 95 years has run out. */
const oldInUs = (year: number, ...ids: string[]): LicenceGroup => ({
	licence: `Public domain in the United States (published ${year})`,
	read: 'The date of publication: before 1931, so its 95 years are over',
	ids
});

const copyright = (owner: string, read: string, ...ids: string[]): LicenceGroup => ({
	licence: `© ${owner}; figures cited as facts, with short quotes`,
	read,
	ids
});

const noTerms = (read: string, ...ids: string[]): LicenceGroup => ({
	licence: 'No terms found; facts cited, with short quotes',
	read,
	ids
});

const unread = (site: string, ...ids: string[]): LicenceGroup => ({
	licence: 'Terms not read (the site refuses automated reading); facts cited, with short quotes',
	read: `${site}: refused, or behind a bot check`,
	ids
});

export const LICENCE_GROUPS: readonly LicenceGroup[] = [
	// ── Open licences ─────────────────────────────────────────────────────────
	{
		licence: 'CC BY-SA 4.0',
		read: 'The footer of every Wikipedia article',
		ids: [
			'lineage-%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B8_%D0%BB%D0%B5%D0%B2',
			'lineage-Taler-leu',
			'lineage-Morabetino',
			'lineage-%E7%A7%A9%E7%A6%84%E5%87%A6%E5%88%86',
			'lineage-Pra%C5%BEsk%C3%BD_gro%C5%A1',
			'lineage-%D0%A2%D0%B0%D0%B2%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%BD%D1%8B%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80',
			'lineage-Somaliland_shilling',
			'lineage-etwiki-eesti-mark',
			'lineage-ruwiki-assignat',
			'lineage-eswiki-tarja',
			'lineage-dewiki-reichstaler',
			'lineage-nlwiki-leeuwendaalder',
			'lineage-cawiki-lliura-barcelonina',
			'lineage-cawiki-lliura-valenciana',
			'lineage-cawiki-lliura-mallorquina',
			'lineage-jawiki-chogin',
			'lineage-enwiki-mz-real',
			'lineage-itwiki-franco-lucca',
			'lineage-eswiki-peso-pr'
		]
	},
	{
		licence: 'Free reuse with the source acknowledged (EUR-Lex, Decision 2011/833/EU)',
		read: 'eur-lex.europa.eu/content/legal-notice/legal-notice.html: “Unless otherwise specified, you can re-use the legal documents published in EUR-Lex for commercial or non-commercial purposes”',
		ids: ['eu-2866-98', 'eu-1103-97', 'eu-3180-78']
	},
	{
		licence: 'CC BY 4.0',
		read: 'The footer of argentina.gob.ar: “Los contenidos de Argentina.gob.ar están licenciados bajo Creative Commons Atribución 4.0 Internacional”',
		ids: ['lineage-ar-22707-1983', 'lineage-ar-2128-1991']
	},
	{
		licence: 'CC BY 4.0',
		read: 'legislation.gov.au/terms-of-use, for all content of the Federal Register of Legislation',
		ids: ['lineage-au-currency-act-1965']
	},
	{
		licence: 'CC BY 4.0',
		read: 'rba.gov.au/copyright: all of the Bank’s own material but what it excludes there',
		ids: ['lineage-rba-ar-1975-png']
	},
	{
		licence: 'CC BY 4.0',
		read: 'ksh.hu/copyright, for all content of the Statistical Office’s site, where the journal is',
		ids: ['marton-2012']
	},
	{
		licence: 'CC BY 4.0',
		read: 'The journal’s pages (upjournals.up.ac.za): “All work published in Historia is licensed under” it',
		ids: ['lineage-3276']
	},
	{
		licence: 'CC BY 4.0',
		read: 'The rights in the DOI’s record at DataCite, from the archive that holds the article (SSOAR)',
		ids: ['event-metz-1991']
	},
	{
		licence: 'CC BY-NC-ND 4.0',
		read: 'The article’s page at recyt.fecyt.es',
		ids: ['lineage-mejia-parra-2022']
	},
	{
		licence: 'CC BY-NC-ND 4.0',
		read: 'The volume’s record at the Internet Archive, by Dumbarton Oaks',
		ids: ['lineage-grierson-doc5-1999']
	},
	{
		licence: 'CC BY-NC-ND 3.0 (Spain), the journal’s licence; figures cited as facts',
		read: 'revistes.iec.cat/index.php/actnum/about, unless an article says otherwise; this one doesn’t',
		ids: ['event-feliu-1991']
	},
	{
		licence:
			'© Ediciones Universidad de Salamanca; the journal’s licence is now CC BY-NC-SA 4.0. Figures cited as facts',
		read: 'The article’s own pages, and the journal’s at revistas.usal.es',
		ids: ['event-mateos-royo-2011']
	},
	{
		licence: 'Reproduction permitted for non-commercial purposes, with the source acknowledged',
		read: 'As recorded for the same study’s prices (`oenb-cpi` in scripts/data/sources/index.ts)',
		ids: ['event-hubmann-jobst-maier-2020']
	},
	{
		licence: 'CC BY-NC (American Numismatic Society); figures cited as facts, with short quotes',
		read: 'As recorded in m0-data-sources.md when the chapter was read; the site has a bot check today',
		ids: ['lineage-nnan75697']
	},
	{
		licence: 'Open access; figures cited as facts, with short quotes',
		read: 'As the entry locatelli-2025-dinars has it. OAPEN refused; a search result gives CC BY-NC-ND 4.0, unconfirmed',
		ids: ['lineage-locatelli-2025']
	},
	{
		licence: 'Public Data License 1.0 (Japan): free reuse with the source named',
		read: 'mof.go.jp/english/about_mof/notice/index.html',
		ids: ['event-mof-japan']
	},
	{
		licence: 'Open Parliament Licence v3.0',
		read: 'As the app’s other Hansard entries; the site itself says “Material on this site remains under Parliamentary Copyright”',
		ids: ['event-hansard-erm-1993']
	},

	// ── Terms that allow reuse on conditions ──────────────────────────────────
	{
		licence: 'IMF terms: free non-commercial reuse with attribution',
		read: 'imf.org/en/about/copyright-and-terms, as read for the IMF’s data (m0-data-sources.md); refused on 2026-12-24',
		ids: [
			...[1981, 1982, 1986, 1987, 1988, 1989, 1990, 1991, 1994, 1998, 1999].map(
				(y) => `lineage-imf-areaer-${y}`
			),
			...[1955, 1960, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973].map(
				(y) => `lineage-imf-ar-${y}`
			),
			'event-imf'
		]
	},
	{
		licence: 'World Bank terms: non-commercial use with attribution; figures cited as facts',
		read: 'worldbank.org/ext/en/legal/terms-conditions, for material with no terms of its own: “you may make non-commercial uses thereof, but you may not make any derivative work”',
		ids: ['wb-yugoslavia-1961', 'event-world-bank']
	},
	{
		licence: 'Free to reproduce unaltered, with the source named (Deutsche Bundesbank)',
		read: 'The Bundesbank’s terms of use, 4.1: “You are free to save, forward or reproduce the information … This information must not be altered or distorted in any way”',
		ids: [
			'bundesbank-ppe',
			'lineage-bundesbank-historical-amounts',
			'lineage-bundesbank-metadata',
			'event-bundesbank'
		]
	},
	{
		licence: 'Oesterreichische Nationalbank publication; figures cited as facts',
		read: 'oenb.at, Imprint & disclaimer: what is marked as the bank’s own copyright is CC BY 4.0, others’ work is under their terms; the chapter’s own mark wasn’t found',
		ids: ['oenb-dinar']
	},
	{
		licence: 'Free to distribute unchanged, with the source named (Magyar Nemzeti Bank)',
		read: 'mnb.hu, Legal Disclaimer, 1',
		ids: ['lineage-hu-mnb-forint-70']
	},
	{
		licence: 'Copies allowed with the source named (Norges Bank)',
		read: 'norges-bank.no/en/disclaimer',
		ids: ['lineage-no-nb-smu']
	},
	{
		licence: 'Reproduction allowed for teaching or non-profit purposes with the source cited',
		read: 'The study’s copyright page: “Se permite la reproducción para fines docentes o sin ánimo de lucro, siempre que se cite la fuente”',
		ids: ['event-bde-estudios-66']
	},
	{
		licence: 'Limited use with the source stated, as copyright law allows (Bank of Finland)',
		read: 'suomenpankki.fi/en/disclaimer',
		ids: ['lineage-fi-sp-vuosikirja-1963']
	},
	{
		licence: 'Short extracts allowed with the source stated, not commercially (Bank of Botswana)',
		read: 'bankofbotswana.bw/content/disclaimer',
		ids: ['lineage-bw-bob-currency', 'event-bob-fx-chronology']
	},
	{
		licence: '© the author; short excerpts may be reproduced (Archivaria’s terms)',
		read: 'archivaria.ca/index.php/archivaria/about: “Any person may reproduce short excerpts from articles in the journals for any purpose that respects the moral rights of authors”',
		ids: ['lineage-12649']
	},
	{
		licence:
			'In copyright; the University of Sydney’s e-text is for non-commercial use. Figures cited as facts, with short quotes',
		read: 'As recorded in m0-data-sources.md when the book was read; the site refused on 2026-12-24',
		ids: ['lineage-sup0003.pdf']
	},

	// ── Terms that restrict reuse: single facts are cited, nothing is copied ──
	{
		licence: '© Athens Voice, for personal use only; facts cited, with short quotes',
		read: 'athensvoice.gr/oroi-hrisis, 2026-12-28: no copying or republishing but for personal use',
		ids: ['lineage-703404_foinikas-i-istoria-toy-protoy-nomismatos-toy-ellinikoy-kratoys']
	},
	{
		licence: '© SIX, reproduction and reuse not allowed; facts cited',
		read: 'six-group.com, Terms of Use: “presentations, brochures, flyers, graphics, texts, designs, charts, etc., may not be reproduced or reused in any way or used for commercial purposes”',
		ids: ['iso4217']
	},
	{
		licence: '© Bank of Israel, no copying without its consent; facts cited, with short quotes',
		read: 'boi.org.il/en/terms-of-use: “the user may not copy, publish, disseminate, transmit or sell any information made available this site, without the prior written consent of the BOI”',
		ids: ['lineage-boi-new-sheqel', 'lineage-il-boi-currency-system']
	},
	{
		licence:
			'© South African Reserve Bank, no copying without its consent; facts cited, with short quotes',
		read: 'resbank.co.za, Disclaimer: the material “may not be copied, reproduced, adapted, published or distributed in any form whatsoever without the prior written consent of the South African Reserve Bank”',
		ids: ['lineage-sarb-banknotes']
	},
	{
		licence: '© Eesti Pank, for personal use only; facts cited, with short quotes',
		read: 'The e-book’s p. 2: “E-raamat on mõeldud üksnes isiklikuks kasutamiseks”; “Reprodutseerimine ja levitamine ilma Eesti Panga nõusolekuta on keelatud”',
		ids: ['lineage-ee-valuutakomitee-2014']
	},
	{
		licence: '© Kurt Schuler, 2005: printing for personal use only; facts cited, with short quotes',
		read: 'The page itself: “This paper may be printed out for personal use by individuals, but may not otherwise be reproduced”',
		ids: ['event-schuler', 'lineage-schuler-australia-2005']
	},
	{
		licence:
			'© National Bank of Serbia; use of its files needs its consent, at least commercially. Figures cited as facts',
		read: 'nbs.rs/en/copyright: “Files published on the NBS website may be saved, reproduced, distributed and used for commercial purposes only subject to prior written consent of the NBS”',
		ids: ['event-nbs-official']
	},
	{
		licence:
			'© Instituto Uruguayo de Numismática, reproduction by permission; facts cited, with short quotes',
		read: 'The bulletin, p. 2: “La reproducción total o parcial de esta publicación, indicando la fuente informativa, requiere autorización previa escrita”',
		ids: ['lineage-el-sitio-54']
	},

	{
		licence:
			'© BCEAO and Georges Israël, 2000, no reproduction without consent; facts cited, with short quotes',
		read: 'The book’s copyright page: “Reproduction totale ou partielle interdite sans autorisation de la B.C.E.A.O. et de l’éditeur”',
		ids: ['lineage-bceao-umoa-2']
	},

	// ── Laws and official texts ───────────────────────────────────────────────
	officialText(
		'Polish Copyright Act 1994, art. 4',
		`${COMMONS}Poland`,
		'lineage-pl-du-1994-386',
		'lineage-pl-du-1945-2',
		'lineage-pl-du-1950-459',
		'lineage-pl-du-1924-351'
	),
	officialText(
		'Czech Copyright Act 121/2000, s. 3',
		`${COMMONS}Czech_Republic`,
		'lineage-cs-91-1945',
		'lineage-cz-60-1993',
		'lineage-cs-187-1919',
		'lineage-cs-41-1953'
	),
	officialText('Slovak Copyright Act 185/2015, s. 5', `${COMMONS}Slovakia`, 'lineage-sk-26-1993'),
	officialText(
		'German Copyright Act, s. 5',
		'gesetze-im-internet.de/urhg/__5.html',
		'lineage-de-muenzgesetz-1873',
		'lineage-de-reichsgoldmuenzen-1871',
		'lineage-de-staatsvertrag-1990'
	),
	officialText(
		'Austrian Copyright Act, s. 7',
		'ris.bka.gv.at, Urheberrechtsgesetz',
		'lineage-at-krone-1892',
		'lineage-at-schilling-1924'
	),
	officialText(
		'Hungarian Copyright Act LXXVI of 1999, s. 1(4)',
		'net.jogtar.hu/jogszabaly?docid=99900076.tv',
		'lineage-hu-1925-xxxv',
		'lineage-hu-9000-1946'
	),
	officialText(
		'Croatian Copyright Act, art. 8',
		`${COMMONS}Croatia`,
		'lineage-hr-nn-37-1994-685',
		'lineage-hr-odluka-71-1991'
	),
	officialText(
		'Bosnia and Herzegovina’s Copyright Act 2010, art. 8',
		`${COMMONS}Bosnia_and_Herzegovina`,
		'lineage-ba-ap-991-14'
	),
	officialText('Romanian Copyright Act 8/1996, art. 9', `${COMMONS}Romania`, 'lineage-ro-348-2004'),
	officialText(
		'Ukrainian Copyright Act 3792-XII, art. 10',
		`${COMMONS}Ukraine`,
		'lineage-ua-762-1996',
		'lineage-ua-378-1991'
	),
	{
		licence:
			'Public domain (an official text: Russian Civil Code, art. 1259); no terms found for the translation',
		read: 'commons.wikimedia.org/wiki/Template:PD-RU-exempt, which covers the USSR’s; soviethistory.msu.edu states no terms',
		ids: ['lineage-su-decree-1947']
	},
	officialText(
		'Kazakhstan’s Copyright Act, art. 8',
		`${COMMONS}Kazakhstan`,
		'lineage-kz-komissiya-1993'
	),
	officialText(
		'Uzbekistan’s Copyright Act, art. 8',
		`${COMMONS}Uzbekistan`,
		'lineage-uz-up-870-1994'
	),
	{
		licence:
			'Public domain (a law: Azerbaijan’s Copyright Act, art. 7); the unofficial translation is © LegalActs, facts cited',
		read: `${COMMONS}Azerbaijan, and the page’s footer`,
		ids: ['lineage-az-48-1992']
	},
	{
		licence: 'Free to reproduce (a law: Turkey’s Copyright Act 5846, art. 31)',
		read: `${COMMONS}Turkey`,
		ids: ['lineage-tr-5083-2004']
	},
	officialText(
		'Syrian Legislative Decree 62/2013, art. 4',
		`${COMMONS}Syria`,
		'lineage-sy-293-2025'
	),
	officialText(
		'Zimbabwe’s Copyright Act, ch. 26:05, s. 10(6)',
		`${COMMONS}Zimbabwe`,
		'lineage-zw-si-199-2006',
		'lineage-zw-si-109-2008',
		'lineage-zw-si-33-2019'
	),
	officialText(
		'Algerian Ordinance 03-05, art. 11',
		'joradp.dz, Journal officiel 2003, no. 44',
		'lineage-jora-1964-30'
	),
	officialText(
		'Angolan Law 15/14, art. 24',
		'lex.ao/docs/assembleia-nacional/2014/lei-n-o-15-14-de-31-de-julho',
		'lineage-angola-lei-4-95',
		'lineage-ao-lei-71a-1976'
	),
	officialText('Mozambican Law 9/2022, art. 7', `${COMMONS}Mozambique`, 'lineage-mz-lei-3-1980'),
	{
		licence:
			'Free to reproduce (matter published in an official gazette: Indian Copyright Act 1957, s. 52(1)(q))',
		read: 'copyright.gov.in, chapter XI, as quoted by a search result; the site itself didn’t answer',
		ids: ['lineage-goa-gazette-1962']
	},
	officialText(
		'Georgian Law on Copyright',
		'commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Georgia (its tag for official documents); the newspapers’ copies are the National Library of Georgia’s',
		'lineage-svobodnaya-gruzia-1995-100',
		'lineage-svobodnaya-gruzia-1993-58'
	),
	officialText('Monegasque Law 491, art. 38', `${COMMONS}Monaco`, 'lineage-mc-journal-7369'),
	officialText('Tunisian copyright law', `${COMMONS}Tunisia`, 'lineage-bct-reglementation'),
	officialText('China’s Copyright Law 2020', `${COMMONS}China`, 'lineage-cn-order-1955-02-21'),
	officialText(
		'Copyright Act of the Republic of China, art. 9',
		`${COMMONS}Taiwan, and the notices on the Wikisource pages`,
		'lineage-cn-tael-motion-1933',
		'lineage-cn-order-1948-08-20'
	),
	officialText('Surinamese Copyright Act, art. 11', `${COMMONS}Suriname`, 'lineage-sr-sb-2003-89'),
	officialText(
		'Swedish Copyright Act, s. 9',
		'riksdagen.se, SFS 1960:729',
		'lineage-se-rskr-1873-97'
	),
	officialText('Swiss Copyright Act, art. 5', `${COMMONS}Switzerland`, 'lineage-D538802.pdf'),
	officialText(
		'Spanish Copyright Act, art. 13',
		'boe.es/buscar/act.php?id=BOE-A-1996-8930',
		'lineage-es-leyes-monetarias-1868'
	),
	officialText(
		'Brazilian Law 9.610/1998, art. 8',
		'planalto.gov.br/ccivil_03/leis/l9610.htm',
		'lineage-br-dl-2283-1986'
	),
	officialText(
		'Peruvian Legislative Decree 822, art. 9',
		'cdn.www.gob.pe, DL 822',
		'lineage-pe-25295-1990'
	),
	officialText('Ecuador’s Código Ingenios, art. 107', `${COMMONS}Ecuador`, 'lineage-ec-2000-4'),
	officialText(
		'Venezuelan Copyright Act, art. 4',
		`${COMMONS}Venezuela`,
		'lineage-ve-bcv-aviso-2007',
		'lineage-ve-3548-2018',
		'lineage-ve-4553-2021'
	),
	{
		licence: 'Free to reproduce (a decree: Uruguayan Law 9.739, art. 45)',
		read: 'impo.com.uy/bases/leyes/9739-1937: “La reproducción fiel de las leyes, Códigos, actas oficiales y documentos públicos”',
		ids: ['lineage-uy-636-1992', 'lineage-uy-14316-1974']
	},
	officialText('Paraguayan Law 1328/98, art. 8', `${COMMONS}Paraguay`, 'lineage-py-regimen-1943'),
	officialText('Panamanian Law 64 of 2012', `${COMMONS}Panama`, 'pa-ley-84-1904'),
	officialText('Nicaraguan Law 312, art. 16', `${COMMONS}Nicaragua`, 'lineage-ni-conversion-1912'),
	officialText('Cuban Law 154/2022', `${COMMONS}Cuba`, 'lineage-cu-goc-2020-ex73'),
	{
		licence: 'GNU Free Documentation License (Lexivox’s statement on the page)',
		read: 'The law’s page at lexivox.org: “Derechos GFDL”',
		ids: ['lineage-bo-901-1986', 'lineage-bo-ley-1863']
	},
	{
		licence: 'Public domain in the United States (published 1911); an official gazette',
		read: 'The date of publication',
		ids: ['lineage-pt-dg-122-1911']
	},
	{
		licence: 'Public domain in the United States (published 1913); an official gazette',
		read: 'The date of publication',
		ids: ['lineage-pt-dg-219-1913']
	},
	{
		// Their countries' copyright laws weren't found to leave laws out.
		licence: 'A law or official gazette; no terms found, facts cited, with short quotes',
		read: 'The documents and the pages that hold them. Commons’s pages on Chile, El Salvador, Bolivia, Malta, Guyana and the Dominican Republic give no plain exemption; Portugal’s, Luxembourg’s, Libya’s and Oman’s weren’t confirmed',
		ids: [
			'lineage-cl-1123-1975',
			'lineage-sv-201-2000',
			'lineage-bo-6161-1962',
			'lineage-mt-act-20-1971',
			'bcca-1964',
			'lineage-do-ley-monetaria-1528',
			'lineage-pt-dg-103-1932',
			'lineage-pt-dg-277-1957',
			'lineage-pt-dg-127-1958',
			'lineage-ly-law-63-1971',
			'lineage-ly-law-4-1951',
			'lineage-om-currency-decree-1970',
			'lineage-lu-memorial-1944-7'
		]
	},

	// ── Works of the US government ────────────────────────────────────────────
	{
		licence: 'Public domain (US federal government work)',
		read: 'federalreserve.gov/disclaimer.htm: “Unless otherwise indicated, information on Board’s website is in the public domain”',
		ids: ['lineage-fed-rfd-37-1946', 'lineage-fed-bulletin-1945-ethiopia', 'event-fed-bms']
	},
	{
		licence: 'Public domain (US federal government work)',
		read: 'history.state.gov/about/faq: “Information in FRUS is in the public domain”',
		ids: ['lineage-d122', 'event-frus-1919-v2-314']
	},
	{
		licence: 'Public domain (US federal government work)',
		read: 'law.cornell.edu/lii/terms/documentation: the texts “lie in the public domain”; Cornell claims only its markup and additions',
		ids: ['lineage-usc-48-755']
	},

	// ── Out of copyright by age ───────────────────────────────────────────────
	old(1797, 'lineage-seine-1797'),
	old(1852, 'lineage-fiscalhisttexas00gougrich'),
	old(1856, 'lineage-commercialrelations03statrich'),
	old(1861, 'lineage-bub_gb_9VdVAAAAcAAJ'),
	old(1864, 'lineage-cu31924016981379'),
	old(1866, 'lineage-thomas-1866'),
	old(1868, 'lineage-simo041besc01_01_0011.php'),
	old(1678, 'event-gridario-ligne-1678'),
	old(1672, 'event-gridario-osuna-1672'),
	old(1893, 'event-motta-1893'),
	old(1888, 'event-mulazzani-1888'),
	old(1893, 'lineage-chalmers-1893'),
	old(1900, 'lineage-n314'), // Stein's Rājataraṅgiṇī, p. 310 (R-175)
	old(
		1895,
		'lineage-bullock-1895',
		'event-shaw-1895',
		'event-laughlin-1895',
		'event-muhleman-1895'
	),
	oldInUs(1901, 'event-willis-1901'),
	oldInUs(1911, 'lineage-head-1911-aegina'),
	oldInUs(1912, 'lineage-foltz-1912'),
	oldInUs(1915, 'event-conant-1915'),
	oldInUs(1916, 'event-kemmerer-1916-text'),
	oldInUs(1918, 'lineage-santodomingocoun00scho'),
	oldInUs(1919, 'event-cannan-1919-intro'),
	oldInUs(1922, 'event-subercaseaux-1922'),
	oldInUs(
		1924,
		'lineage-pogrebetsky-1924',
		'lineage-denezhnoeobraschenieidenezhnyeznakidaln24',
		'lineage-zarya-vostoka-1924-525'
	),
	oldInUs(1925, 'lineage-yurovsky-1925', 'reichsamt-1925'),
	oldInUs(1928, 'lineage-pt-dg-165-1928'),
	oldInUs(1930, 'lineage-harris-1930'),

	// ── In copyright ──────────────────────────────────────────────────────────
	copyright(
		'the newspapers, whose owners the archive could not establish',
		'infobiro.ba: “isključivo u obrazovne i nekomercijalne svrhe” (for education and non-commercial use only)',
		'event-infobiro'
	),
	copyright(
		'the newspaper Borba',
		'The library’s footer, “© 2014-2026 Универзитетска библиотека „Светозар Марковић“”; its licence CC BY-SA 4.0 covers its own text about the project. No terms were found for the newspaper',
		'borba-1993'
	),
	copyright(
		'the author or the journal, 2019',
		'arpi.unipi.it/handle/11568/1029770: “Tutti i diritti riservati (All rights reserved)”',
		'event-volpi-2019'
	),
	copyright('Columbia University Press, 1937', 'As the entry arnold-1937', 'event-arnold-1937'),
	copyright(
		'Cambridge University Press, 1973',
		'The article’s page at cambridge.org',
		'lineage-bacharach-1973'
	),
	copyright(
		'Academy of American Franciscan History, 1978',
		'The article’s page at cambridge.org',
		'lineage-seeger-1978'
	),
	copyright(
		'The Economic History Association, 2016',
		'The article’s page at cambridge.org',
		'lineage-harper-2016'
	),
	copyright(
		'University of California Press',
		'As the entry von-glahn-1996',
		'lineage-von-glahn-1996'
	),
	copyright(
		'Center for East Asian Studies, Western Washington University, free PDF from its repository',
		'As the entry peng-1994; the repository asked for a sign-in on 2026-12-24',
		'lineage-peng-1994'
	),
	copyright('Peter Symes, 1997', 'As the entry symes-biafra', 'lineage-symes-biafra'),
	copyright('Tercer Mundo Editores, 1994', 'The book’s copyright page', 'lineage-sanchez-1994'),
	copyright(
		'Bank of Albania, 2003',
		'The book’s copyright page',
		'lineage-bank-of-albania-history'
	),
	copyright(
		'the author (open-access thesis)',
		'etheses.whiterose.ac.uk/copyright.html: with no CC licence given, a thesis is under its author’s copyright; this one’s page gives none',
		'lineage-henriques-2008'
	),
	copyright(
		'Múltunk, all rights reserved',
		'The footer of multunk.hu: “Minden jog fenntartva”. Its figures are used by the user’s decision (m0-data-sources.md)',
		'botos-2015',
		'botos-2016'
	),
	copyright('Dapner Megoldások Kft.', 'The footer of artortenet.hu', 'danyi-2022'),
	copyright(
		'Banco Central de la República Argentina, all rights reserved',
		'bcra.gob.ar/aviso-legal',
		'lineage-bcra-emisiones'
	),
	copyright(
		'Bank of Korea, all rights reserved',
		'The pages’ footer',
		'lineage-bok-1953',
		'lineage-bok-1962'
	),
	copyright('Latvijas Banka', 'The page’s footer', 'lineage-lv-transition'),
	copyright('Latvijas Banka, 1993', 'The report itself', 'lineage-lv-bank-ar-1992'),
	copyright('Bank of Russia, 2007', 'The volume itself', 'lineage-cbr-cash-1922-1990'),
	copyright(
		'Bank of Tanzania, all rights reserved',
		'The book’s copyright page',
		'lineage-bot-60-2026'
	),
	copyright('Bank of Ghana, all rights reserved', 'The page’s footer', 'lineage-bog-evolution'),
	copyright(
		'Central Bank of Eswatini, all rights reserved',
		'The page’s footer',
		'lineage-cbe-about'
	),
	copyright('Bank Indonesia', 'The page’s footer', 'lineage-bi-museum'),
	copyright(
		'Reserve Bank of Fiji, all rights reserved',
		'The page’s footer',
		'lineage-fj-rbf-50-years'
	),
	copyright('Central Bank of Belize', 'The page’s footer', 'event-cbbelize-peg-50'),
	copyright('Government of Slovenia (GOV.SI)', 'The page’s footer', 'lineage-si-gov-1991'),
	copyright(
		'Açoriano Oriental, all rights reserved',
		'The page’s footer',
		'lineage-acoriano-oriental-2023'
	),
	{
		licence:
			'Public-domain text; the transcription is CC BY-NC-ND 4.0 (figure cited as a fact, with a short quote)',
		read: 'The page’s footer',
		ids: ['event-dajokan-nisshi-1869-81']
	},
	noTerms('The museum’s PDF, which states none', 'lineage-fujimoto-2022'),
	copyright('Political Geography Now', 'The page’s footer', 'polgeonow-2015'),
	{
		licence: 'Encyclopædia Iranica; figures cited as facts',
		read: 'As the entry iranica-dirham; the site refused on 2026-12-24',
		ids: ['lineage-iranica-dinar', 'lineage-iranica-dirham']
	},
	{
		licence: 'Facts from a published book (Sveriges Riksbank’s copy)',
		read: 'As the app’s other entries from the same volumes; the chapter states no terms',
		ids: ['lineage-edvinsson-2010']
	},
	{
		licence: 'Copyright status not established (published 1944); facts cited, with short quotes',
		read: 'The Internet Archive’s copy is for lending only',
		ids: ['lineage-lemkin-1944']
	},
	{
		licence: 'No licence from the publisher found (published 1972); figures cited as facts',
		read: 'The uploader’s public-domain mark at the Internet Archive isn’t the Statistisches Bundesamt’s',
		ids: ['destatis-1972']
	},
	{
		licence: 'The journal’s publisher holds the rights; figures cited as facts, with short quotes',
		read: 'e-periodica.ch/terms: “The rights usually lie with the publishers or the external rights holders”',
		ids: ['lineage-butcher-ponting-2005']
	},

	// ── R-155 and R-024 ──────────────────────────────────────────────────────
	officialText(
		'Italy’s Law no. 633 of 1941, art. 5',
		'The article: official texts of the state are outside the law’s protection',
		'lineage-pdf#rdl-235-1924'
	),
	old(1858, 'lineage-10291470bsb'),
	{
		licence: 'Public domain (Crown copyright, published 1948, expired)',
		read: 'Crown copyright in a published work lasts 50 years from publication (Copyright, Designs and Patents Act 1988, s. 163)',
		ids: ['lineage-brit-mil-admin-africa']
	},
	old(1923, 'lineage-in.ernet.dli.2015.94277'),
	{
		licence: 'Copyright Government of Gujarat; facts and short quotes cited',
		read: 'As the source `gazetteer-kutch-1971` has it; published 1971',
		ids: ['lineage-dli.ministry.13697']
	},
	{
		licence: '© Royal Institute of International Affairs; facts cited, with short quotes',
		read: 'The issue of October 1952, a periodical in copyright',
		ids: ['lineage-sim_world-today_1952-10_8_10']
	},
	{
		licence: '© Daily Excelsior; facts cited, with short quotes',
		read: 'A newspaper article of 1 December 2024, in copyright',
		ids: ['lineage-demonetisation-of-jammu-kashmir-currency-1898']
	},
	{
		licence: 'No terms found; facts cited, with short quotes (Croatian National Bank)',
		read: 'The book, which states none in the pages read',
		ids: ['lineage-hnb-money-croatia']
	},

	// ── The collectors' currencies (R-171, read 2026-12-28) ────────────────────
	officialText(
		'Copyright Law 28/2014, article 42',
		`${COMMONS}Indonesia`,
		'lineage-peraturan-indonesia-keputusan-presiden-keppres-1971',
		'lineage-GelorakonfrontasimengganjangMalaysia'
	),
	officialText('Copyright Act, article 9', `${COMMONS}Taiwan`, 'lineage-69-2018.html'),
	{
		licence: 'Public domain in the United States (a work of its government)',
		read: 'The documents: a US intelligence report, and laws of the US administration of the Ryukyu Islands',
		ids: [
			'lineage-CIA-RDP82-00457R000300220006-2',
			'lineage-index.html?page=333',
			'lineage-index.html?page=151'
		]
	},
	{
		licence: 'Public domain (HathiTrust)',
		read: 'As the source `china-handbook-1950` has it',
		ids: ['lineage-chinahandbook19500chin']
	},
	{
		licence: 'World Bank document; figures cited as facts',
		read: 'As the other World Bank reports on Yemen',
		ids: ['lineage-multi0page.pdf']
	},
	old(1821, 'lineage-kelly-cambist-1821'),
	old(1885, 'lineage-lemarocmoderne00erckuoft'),
	old(1837, 'lineage-vocabulairefrana00marc'),
	oldInUs(1926, 'lineage-bonistika.com'),
	noTerms(
		'The copies read, which state none',
		'lineage-schuler-asia-2005',
		'lineage-1269',
		'lineage-45876',
		'lineage-IDRU_ccyunit.html'
	),

	// ── No terms ──────────────────────────────────────────────────────────────
	{
		licence: 'League of Nations publication (digitised by the National Library of Scotland)',
		read: 'As the app’s other year-books; they state no terms',
		ids: ['lineage-lon-yearbook-1942-44', 'lineage-lon-yearbook-1941-42', 'event-league']
	},
	{
		licence: 'BIS terms: free reuse with source cited',
		read: 'bis.org/about/terms-conditions, as for the BIS’s events below',
		ids: ['lineage-bis-ar-1941']
	},
	{
		licence: 'Facts, cited (Liganda)',
		read: 'liganda.ch states no terms',
		ids: [
			'liganda',
			...[
				'cdkg',
				'itsz',
				'itsa',
				'itlv',
				'gp',
				're',
				'mq',
				'dj',
				'pldz',
				'mn',
				'chge',
				'chge-history'
			].map((c) => `lineage-liganda-${c}`)
		]
	},
	noTerms(
		'The document or page itself',
		'cbn',
		'lineage-csii-2023',
		'lineage-bcb-reforms',
		'lineage-bog-ar-2007',
		'lineage-aacb-madagascar',
		'lineage-banxico-monedas',
		'lineage-sd-cbos-2007',
		'lineage-novakovic-perper',
		'lineage-Peru_vol_2.pdf',
		'lineage-wmp-nederlandsch-indie',
		'lineage-nbkr-som-20',
		'lineage-rbv-history',
		'lineage-iq-cbi-history',
		'lineage-gn-bcrg-revue-2022',
		'lineage-bceao-wamu-2',
		'nielsen-2004',
		'lineage-rbz-review-2024-q2',
		'lineage-bnb-dates',
		'lineage-tw-cbc-1949',
		'lineage-bb-cbb-book-42',
		'lineage-bccb-1961',
		'lineage-seemhn-romania-2014'
	),
	unread('nbrm.mk', 'lineage-mk-nbrm-1993'),
	unread(
		'pinigumuziejus.lt',
		'lineage-creation-of-the-national-monetary-system',
		'lineage-lithuanias-national-currency-in-the-interwar-period'
	),
	unread('ieom.fr and iedom.fr', 'lineage-fr-ieom-cfp-2014', 'lineage-iedom-reunion-70'),
	unread('erudit.org', 'lineage-buffon-2002'),
	unread('revistas.pucp.edu.pe', 'lineage-9090'),
	unread('suameca.banrep.gov.co', 'lineage-descarga-multiple-de-datos'),
	unread('cato.org', 'hanke-kwok-2009'),
	{
		licence: 'Each document’s own; facts cited, with short quotes',
		read: 'Many publishers: each event names its document. The BIS’s reports are free to reuse with the source cited (bis.org/about/terms-conditions)',
		ids: ['event-central-banks']
	},
	{
		licence: '© Transnistrian Republican Bank; no terms of reuse found. Facts cited',
		read: 'cbpmr.net, 2026-12-24: the footer has «Все права защищены © 1999-2026»; no page on reuse was found',
		ids: ['lineage-prb-history']
	},
	// ── R-199: the documents behind the lineage's new links ──────────────────────
	old(1786, 'lineage-falkjpbeytragezurtopographischenkenntn54'),
	old(1812, 'lineage-sketcheshistoric00stod'),
	old(1848, 'lineage-pioneerhistorybe00hild'),
	old(1884, 'lineage-lazeccadimodena0cres'),
	oldInUs(1909, 'lineage-welshmedievallaw00howeuoft'),
	oldInUs(1909, 'lineage-n188'),
	oldInUs(1911, 'lineage-lemonetedelreame00cagi'),
	oldInUs(1924, 'lineage-665b3eb232e03.pdf'),
	{
		licence: 'Public domain (a work of the US government)',
		read: 'The publisher: the Bureau of American Ethnology, and the Department of State',
		ids: ['lineage-handbookofindian00kroe_0', 'lineage-d112']
	},
	copyright(
		'The Hakluyt Society',
		'The author or publisher of the work; its terms were not read',
		'lineage-McGillLibrary-136388-15666'
	),
	copyright(
		'E. Sigurdson',
		'The author or publisher of the work; its terms were not read',
		'lineage-Erika_Sigurdson_Thesis_2011.pdf'
	),
	copyright(
		'I. Bolzon',
		'The author or publisher of the work; its terms were not read',
		'lineage-bolzon-2014'
	),
	copyright(
		'Hakai Magazine',
		'The author or publisher of the work; its terms were not read',
		'lineage-cod-currency'
	),
	copyright(
		'Bank Al-Maghrib',
		'The author or publisher of the work; its terms were not read',
		'lineage-The-cherifian-empires'
	),
	{
		licence: 'Public domain (Frank 1923; the Loeb Gellius of 1927); short quotes',
		read: 'As in the same document’s other entry',
		ids: ['lineage-11*.html']
	},
	{
		licence: 'Figures cited as facts, with short quotes',
		read: 'As in the same document’s other entry',
		ids: ['lineage-zapiski-o-kirgizah']
	},
	{
		licence: 'Public domain (Seebohm 1902)',
		read: 'As in the same document’s other entry',
		ids: ['lineage-56145']
	},
	{
		licence: 'Public domain (1857)',
		read: 'As in the same document’s other entry',
		ids: ['lineage-Очерк_торговли_Московского_государства_в_XVI_и_XVII_столетиях_(Костомаров)']
	},
	{
		licence: 'Copyright Cambridge University Press; figures cited as facts, with short quotes',
		read: 'As in the same document’s other entry',
		ids: ['lineage-pamuk-2000']
	},
	{
		licence: 'Copyright; figures cited as facts, with short quotes',
		read: 'As in the same document’s other entry',
		ids: [
			'lineage-60.full.pdf',
			'lineage-dorothy_hosler_discusses_metal_production_in_postclassic_mesoamerica',
			'lineage-OL987283M',
			'lineage-5745',
			'lineage-0-AG-04.pdf',
			'lineage-50621641005.pdf',
			'lineage-008_2012_IE_TD_008.pdf',
			'lineage-Dissertacao_DinheiroTerraBom.pdf'
		]
	},
	{
		licence: 'Facts, cited (UNESCO)',
		read: 'As in the same document’s other entry',
		ids: ['lineage-vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf']
	},
	{
		licence: 'Public domain',
		read: 'As in the same document’s other entry',
		ids: [
			'lineage-76317-h.htm',
			'lineage-nachtigal-1889-3',
			'lineage-historicalstatis05scho',
			'lineage-tribescaliforni00powegoog',
			'lineage-n332',
			'lineage-n234'
		]
	},
	{
		licence: 'Public domain (US government work)',
		read: 'As in the same document’s other entry',
		ids: ['lineage-1880v3-22.pdf#page=57']
	},
	{
		licence: 'Public domain (published 1839)',
		read: 'As in the same document’s other entry',
		ids: ['lineage-felt-1839-corn']
	},
	{
		licence: 'CC BY 4.0',
		read: 'As in the same document’s other entry',
		ids: ['lineage-s10816-025-09694-9']
	},
	{
		licence: 'Public domain: works of the US government of 1911 and 1935, and a letter of 1890',
		read: 'As in the same document’s other entry',
		ids: ['lineage-monthly-labor-review-1935-07']
	},
	{
		licence: 'Facts, with short quotes',
		read: 'As in the same document’s other entry',
		ids: ['lineage-mal-og-vog']
	},
	{
		licence: 'Terms not checked; facts cited, with short quotes',
		read: 'Not looked for',
		ids: [
			'lineage-coinweek-ancient-coin-series-ancient-coinage-of-yemen',
			'lineage-chapter6.htm',
			'lineage-chronica_007_008.pdf',
			'lineage-t20180806_929563.html',
			'lineage-2236216',
			'lineage-books?id=DncLAAAAIAAJ&q=mitayos',
			'lineage-Commisioners%20of%20the%20Indian%20Trade_Vol1_Chapter2%20,%20Pages%20218%20thru%20321.pdf'
		]
	},
	// ── R-203: what came before and after each currency (2027-01-02) ───────────────
	{
		licence: 'Public domain (Crown copyright, published 1948, expired)',
		read: 'As the entry rennell-1948',
		ids: ['lineage-rennell-1948-africa']
	},
	{
		licence: 'Copyright Stephen Album; facts and short quotes cited',
		read: 'As the entry album-2011',
		ids: ['lineage-album-2011']
	},
	{
		licence: 'Copyright; figures cited as facts, with short quotes',
		read: 'As the entry gardner-2014',
		ids: ['lineage-gardner-liberia-2014']
	},
	{
		licence: 'Copyright; figures cited as facts, with short quotes',
		read: 'As the entry dartevelle-1953',
		ids: ['lineage-ap-64_p99-p120.pdf']
	},
	{
		licence: 'Copyright; figures cited as facts, with short quotes',
		read: 'As the entry hansen-wang-2013',
		ids: ['lineage-VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf']
	},
	{
		licence: 'Copyright; figures cited as facts, with short quotes',
		read: 'As the entry peng-1994-yuan',
		ids: ['lineage-peng-1994-early']
	},
	{
		licence:
			'Oxford University Research Archive, terms of use; figures cited as facts, with short quotes',
		read: 'As the entry jonson-2014',
		ids: ['lineage-jonson-2014-2', 'lineage-m394c4dd38be04439a7eb62ecfea8af32']
	},
	{
		licence: 'CC BY-SA (Perseus Digital Library); short quotes',
		read: 'As the entry perrin-solon',
		ids: ['lineage-text?doc=Perseus:text:2008.01.0063:chapter=23']
	},
	{
		licence: 'Persée, free access; figures cited as facts, with short quotes',
		read: 'As the entry blet-lemarquand-2010',
		ids: ['lineage-blet-lemarquand-2010']
	},
	{
		licence: '© Cambridge University Press, 2017; figures cited as facts, with short quotes',
		read: 'As the entry naismith-2017',
		ids: ['lineage-naismith-2017']
	},
	{
		licence: '© Cambridge University Press, 2020; figures cited as facts, with short quotes',
		read: 'As the entry huff-2020',
		ids: ['lineage-huff-2020']
	},
	{
		licence: 'Free for academic and personal use; figures cited as facts, with short quotes',
		read: 'As the entry pheru-dravyapariksha',
		ids: ['lineage-The_Dravyapariksa_of_Thakkura_Pheru.pdf']
	},
	{
		licence: 'Figures cited as facts, with short quotes',
		read: 'As the entry pires-suma',
		ids: ['lineage-McGillLibrary-136385-182']
	},
	{
		licence: 'Encyclopædia Iranica; figures cited as facts',
		read: 'As the entry iranica-dirham',
		ids: ['lineage-kushan-dynasty-04']
	},
	{
		licence: 'Free to read; figures cited as facts, with short quotes',
		read: 'As the entry leyten-2004',
		ids: ['lineage-2004a.pdf', 'lineage-1940a.pdf']
	},
	old(1864, 'lineage-verhandelingenv311864bata'),
	old(1882, 'lineage-internationalnu01marsgoog'),
	old(1886, 'lineage-in.ernet.dli.2015.189148'),
	old(1890, 'lineage-economicsocialhi01weed'),
	old(1898, 'lineage-indiancoins00raps'),
	oldInUs(1908, 'lineage-catalogueofcoins00brit'),
	oldInUs(1911, 'lineage-head-1911-phoenicia', 'lineage-macedon.html'),
	oldInUs(1914, 'lineage-152'),
	oldInUs(1916, 'lineage-cu31924013734508'),
	oldInUs(1921, 'lineage-recherchessurles01gros_0'),
	oldInUs(1922, 'lineage-subercaseaux-1922', 'lineage-in.ernet.dli.2015.106920'),
	{
		licence: 'Terms not checked; facts cited, with short quotes',
		read: 'Not read: the passages were read, the site’s or book’s terms were not',
		ids: [
			'lineage-365',
			'lineage-heidemann-jerusalem-2009-economic-growth.pdf',
			'lineage-171375',
			'lineage-in.ernet.dli.2015.190322',
			'lineage-SB122290720439096481',
			'lineage-compendiodelahis04garc',
			'lineage-articulo.oa?id=380370401002',
			'lineage-?p=44154',
			'lineage-ajdler-metrology-4',
			'lineage-coinweek-ancient-coin-series-coins-of-the-nabataeans',
			'lineage-coins-of-medieval-hungary-part-2',
			'lineage-UZBK_monhist.html',
			'lineage-UZKV_monhist.html',
			'lineage-CN_ccyunit.html',
			'lineage-2072-8166.2013.4.174.190',
			'lineage-vol_IVa%20silk%20road_coinage%20and%20the%20monetary%20system.pdf',
			'lineage-content',
			'lineage-kurt-2019',
			'lineage-paszkiewicz-2008',
			'lineage-9781316506745_excerpt.pdf',
			'lineage-fabris-2015',
			'lineage-Sarawak-Working-Paper.pdf',
			'lineage-Sapeques_et_ligatures.pdf'
		]
	}
];

/** By source id. */
export const LICENCES: ReadonlyMap<string, string> = new Map(
	LICENCE_GROUPS.flatMap((g) => g.ids.map((id) => [id, g.licence] as const))
);
