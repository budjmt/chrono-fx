/**
 * What the map says of Natural Earth's disputed areas (docs/spec.md §4.6, W3): a name, and who
 * administers and claims it by that source's own notes of 2022. The app takes no side: it repeats
 * the source, and names it beside.
 */
import type { Year } from '../../src/lib/domain/types.js';
import { ABKHAZIA, DONETSK, GOLAN, LUHANSK, NORTH_CYPRUS, REGION_NAMES } from './map-regions.js';
import { SAHARA_EAST, SAHARA_WEST, SOUTH_OSSETIA } from './map-regions.js';

/**
 * Names that differ from Natural Earth's, by its numbers: the app's own where it has one
 * (docs/sensitivities.md), its abbreviations written out, and both names where each side has its own.
 */
const NAMES: Record<string, string> = {
	B16: REGION_NAMES[GOLAN]!,
	B19: REGION_NAMES[SAHARA_WEST]!,
	B20: REGION_NAMES[NORTH_CYPRUS]!,
	B28: REGION_NAMES[SAHARA_EAST]!,
	B35: REGION_NAMES[ABKHAZIA]!,
	B37: REGION_NAMES[SOUTH_OSSETIA]!,
	C02: REGION_NAMES[DONETSK]!,
	C03: REGION_NAMES[LUHANSK]!,
	B12: 'Falkland Islands',
	B18: 'Senkaku Islands (Diaoyu Islands)',
	B23: 'Juan de Nova Island',
	B24: 'Glorioso Islands',
	B25: 'Tromelin Island',
	B29: 'Southern Kuril Islands',
	B31: 'Rockall',
	B32: 'South Georgia',
	B33: 'South Sandwich Islands',
	B34: 'Navassa Island',
	B39: 'Liancourt Rocks (Dokdo, Takeshima)',
	B41: 'Bajo Nuevo Bank',
	B43: 'United Nations buffer zone in Cyprus',
	B46: 'Spratly Islands',
	B47: 'Paracel Islands',
	B51: 'Southern Belize',
	B56: 'Land west of the Essequibo',
	B64: 'Peñón de Alhucemas',
	B66: 'Matthew and Hunter Islands',
	B68: 'Tiran and Sanafir',
	B69: 'British Indian Ocean Territory',
	B73: 'Abu Musa',
	B74: 'Ilemi Triangle',
	C04: 'Sabah (North Borneo)'
};
/**
 * The years each was in dispute on 1 July, by a sentence of Wikipedia's article (read on 2026-12-26):
 * Natural Earth has what was disputed in 2022, and gives no years. A dispute can be older than what
 * the sentence is about. One that is settled has a last year. None is older than the state that has
 * the area or the one that claims it, if the dispute began when that broke away: Moldova wasn't on
 * the map yet when Transnistria's was shown (the user, 2026-12-27).
 */
type Dispute = [ids: string[], years: [Year, Year | null][], article: string, quote: string];
export const DISPUTES: Dispute[] = [
	[
		['B05', 'B08', 'B09'],
		[[1948, null]],
		'Kashmir conflict',
		'The conflict started after the partition of India in 1947'
	],
	[
		['B06'],
		[[1963, null]],
		'Trans-Karakoram Tract',
		'Sino-Pakistan Agreement signed on 2 March 1963'
	],
	[
		['B00', 'B03', 'B04', 'B07'],
		[[1959, null]],
		'Aksai Chin',
		'a border dispute between China and India since 1959'
	],
	[
		['B01', 'B02'],
		[[1954, null]],
		'Barahoti',
		'the first location in Indian territory claimed by China in 1954'
	],
	[['B75', 'B76'], [[1959, null]], 'Bhutan–China border', 'In 1959, China released a map'],
	[['B88'], [[1997, null]], 'Kalapani territory', 'also claimed by Nepal since 1997'],
	[['B45'], [[1984, null]], 'Siachen conflict', 'India occupied the Saltoro Ridge in April 1984'],
	[
		['B53'],
		[[1967, null]],
		'Gaza Strip',
		'In the 1967 Arab–Israeli War, Israel captured and occupied the Gaza Strip'
	],
	[
		['B54'],
		[[1967, null]],
		'West Bank',
		'Since 1967, the territory has been under Israeli occupation'
	],
	[
		['B98'],
		[[1967, null]],
		'East Jerusalem',
		'Israel occupied East Jerusalem during the 1967 Six-Day War'
	],
	[['B78', 'B79', 'B99'], [[1949, null]], 'Latrun', "a no man's land between the armistice lines"],
	[
		['B16'],
		[[1967, null]],
		'Golan Heights',
		'occupied and administered by Israel since the 1967 Six-Day War'
	],
	[
		['B58'],
		[[2000, null]],
		'Shebaa Farms',
		'A controversy arose following the withdrawal of Israeli troops'
	],
	[['B17', 'B74'], [[1914, null]], 'Ilemi Triangle', 'The dispute arose from the 1914 treaty'],
	[
		['C01'],
		[[1948, null]],
		'Annexation of Junagadh',
		'On 15 August 1947, the Nawab announced his intention to accede to Pakistan'
	],
	[
		['B30'],
		[[1991, null]],
		'Somaliland',
		'the declaration of independence following the Somali Civil War in 1991'
	],
	[
		['B14'],
		[[1861, null]],
		'French Guiana–Suriname border',
		'in 1861 another meeting was held to determine the dividing tributary'
	],
	[
		['B15'],
		[[1871, null]],
		'Tigri Area',
		'accepted as the natural border between these two countries until 1871'
	],
	[
		['B19', 'B28'],
		[[1976, null]],
		'Political status of Western Sahara',
		'proclaimed the Sahrawi Arab Democratic Republic [...] on 27 February 1976'
	],
	[
		['B35'],
		[[1993, null]],
		'Abkhazia',
		'On 23 July 1992, the Abkhaz faction [...] declared effective independence'
	],
	[
		['B37'],
		[[1992, null]],
		'South Ossetia',
		"On 11 December 1990, [...] abolished South Ossetia's autonomous status"
	],
	[
		['B57'],
		[[1999, null]],
		'Political status of Kosovo',
		'handed on an interim basis to the United Nations'
	],
	[
		['B60', 'B61', 'B62', 'B63', 'B64', 'B65'],
		[[1956, null]],
		'Plazas de soberanía',
		'Morocco has claimed those territories [...] since its independence in 1956'
	],
	// Settled by the award of 1899, until Venezuela went to the United Nations in November 1962.
	[
		['B56'],
		[
			[1844, 1899],
			[1963, null]
		],
		'Guyana–Venezuela territorial dispute',
		'in 1844 claimed all of Guiana west of the Essequibo River'
	],
	[
		['B38'],
		[[1992, 2023]],
		'Republic of Artsakh',
		'Between 1991 and 2023, Artsakh controlled parts'
	],
	[
		['B82'],
		[[1992, null]],
		'Croatia–Slovenia border disputes',
		'Following the breakup of Yugoslavia in 1991'
	],
	[
		['B95', 'B96'],
		[[1992, null]],
		'Croatia–Serbia border dispute',
		'left unresolved during the existence of the Socialist Federal Republic of Yugoslavia'
	],
	[
		['B67'],
		[[1815, null]],
		'Olivenza',
		'the Congress of Vienna of 1815, to claim the return of the territory'
	],
	[
		['B36'],
		[[1992, null]],
		'Transnistria',
		'On 2 September 1990, the Pridnestrovian Moldavian Soviet Socialist Republic'
	],
	[
		['C02'],
		[[2014, null]],
		"Donetsk People's Republic",
		"In early April 2014, a Donetsk People's Council was formed"
	],
	[
		['C03'],
		[[2014, null]],
		"Luhansk People's Republic",
		'on 27 April 2014, pro-Russian activists proclaimed'
	],
	[
		['B55'],
		[[1950, null]],
		'Gibraltar',
		"In the 1950s, Franco renewed Spain's claim to sovereignty over Gibraltar"
	],
	[
		['B13'],
		[[2012, null]],
		'Abyei',
		'On 21 May 2011 [...] the Armed Forces of Sudan had seized control'
	],
	[
		['B20', 'B43'],
		[[1975, null]],
		'Northern Cyprus',
		'Turkey to invade Cyprus and capture the northern third'
	],
	[
		['B51'],
		[[1859, null]],
		'Belizean–Guatemalan territorial dispute',
		'the Wyke-Aycinena Treaty in 1859 regarding the disputed area'
	],
	[
		['B97'],
		[[1991, null]],
		'Southern Patagonian Ice Field dispute',
		'On 2 August 1991 [...] to equitably divide the disputed territory'
	],
	[
		['B89'],
		[[2014, null]],
		'Annexation of Crimea by the Russian Federation',
		'In February and March 2014, Russia invaded the Crimean Peninsula'
	],
	[
		['B93', 'B94'],
		[[1956, null]],
		'Halaib Triangle',
		'When Sudan became independent in 1956, Egypt regarded'
	],
	[
		['C04'],
		[[1963, null]],
		'North Borneo dispute',
		'On 12 September 1962 [...] the Philippine government claimed'
	],
	[['B77'], [[1950, null]], 'Political status of Taiwan', 'retreat to Taiwan in 1949'],
	[
		['B68'],
		[[1954, 2016]],
		'Tiran Island',
		'transferred back to Saudi Arabia by Egypt in April 2016'
	],
	[
		['B23', 'B24', 'B26', 'B27'],
		[[1972, null]],
		'Scattered Islands in the Indian Ocean',
		'claimed Bassas da India, Europa Island, and Juan de Nova Island since 1972'
	],
	[
		['B25'],
		[[1959, null]],
		'Tromelin Island',
		'as early as 1959 [...] considered Tromelin to be part of its territory'
	],
	[
		['B22'],
		[[1976, null]],
		'Mayotte',
		'the independent Comoros have never ceased to claim the island'
	],
	[
		['B29'],
		[[1946, null]],
		'Kuril Islands dispute',
		'the Soviet Union declared war on Japan on 8 August 1945'
	],
	[
		['B69'],
		[[1980, null]],
		'Chagos Archipelago sovereignty dispute',
		'Mauritius began to press its claim in 1980'
	],
	[
		['B32'],
		[[1927, null]],
		'South Georgia and the South Sandwich Islands',
		'Argentina claimed South Georgia in 1927'
	],
	[
		['B33'],
		[[1938, null]],
		'South Georgia and the South Sandwich Islands',
		'and claimed the South Sandwich Islands in 1938'
	],
	[
		['B12'],
		[[1833, null]],
		'Falkland Islands sovereignty dispute',
		'reached Port Louis on 2 January 1833'
	],
	[
		['B47'],
		[[1932, null]],
		'Paracel Islands',
		'In 1932 France formally claimed the Paracel Islands'
	],
	[['B46'], [[1933, null]], 'Paracel Islands', 'and in 1933 the Spratly Islands'],
	[
		['B70'],
		[[1947, null]],
		'Scarborough Shoal',
		'claimed by the Republic of China (Taiwan) in 1947'
	],
	[['B71'], [[2006, null]], 'Swains Island', 'Swains Island was claimed as part of Tokelau'],
	// The Netherlands’ claim, then Dominica’s, from its independence in November 1978.
	[
		['B48'],
		[
			[1854, 1865],
			[1979, 2005]
		],
		'Isla Aves',
		'in June 2006, stated that Aves Island belongs to Venezuela'
	],
	[['B59'], [[1973, null]], 'Wake Island', 'In 1973, Wake Island was claimed'],
	[
		['B31'],
		[[1956, null]],
		'Rockall',
		'On 18 September 1955, Rockall was annexed by the British Crown'
	],
	[['B34'], [[1858, null]], 'Navassa Island', 'claim to the island, first made in 1857'],
	[['B18'], [[1971, null]], 'Senkaku Islands dispute', 'in the latter half of 1970'],
	[
		['B73'],
		[[1972, null]],
		'Abu Musa',
		'has claimed the island since the formation of the federation in 1971'
	],
	[
		['B41'],
		[[1870, null]],
		'Bajo Nuevo Bank',
		'The United States claim was made on 22 November 1869'
	],
	[
		['B42'],
		[[1879, null]],
		'Serranilla Bank',
		"The United States' claim was made in 1879 and 1880"
	],
	[
		['B80'],
		[[1982, null]],
		'Sapodilla Cayes',
		'Honduras also lays a claim [...] in its 1982 constitution'
	],
	[
		['B39'],
		[[1952, null]],
		'Liancourt Rocks dispute',
		'On January 18, 1952, South Korea [...] announced'
	],
	// No first year was found: from the independence of Equatorial Guinea in October 1968.
	[
		['B52'],
		[[1969, 2024]],
		'Corisco Bay',
		'On May 19, 2025, the International Court of Justice issued its decision'
	],
	[
		['B66'],
		[[1981, null]],
		'Matthew Island and Hunter Island',
		'In 1980, on achieving independence, Vanuatu claimed sovereignty'
	],
	[['B87'], [[1996, null]], 'Doumeira', 'In April 1996 the two countries almost went to war']
];
/**
 * The day, month or year on which a run of those years began or ended, where the article has one (read
 * on 2026-12-27; the user asked for it): the map shows a year by its 1 July, and a dispute only once
 * the states in it are there, so its own first year can be an earlier one.
 */
type Dated = [
	ids: string[],
	/** Which of the runs, from 0. */
	run: number,
	end: 'from' | 'to',
	date: string,
	article: string,
	quote: string
];
export const DATES: Dated[] = [
	[
		['B05', 'B08', 'B09'],
		0,
		'from',
		'1947-10-22',
		'Indo-Pakistani war of 1947–1948',
		"On 22 October 1947, Pakistan's Frontier tribal militias crossed the border"
	],
	[
		['B06'],
		0,
		'from',
		'1963-03-02',
		'Trans-Karakoram Tract',
		'Sino-Pakistan Agreement signed on 2 March 1963'
	],
	[
		['B45'],
		0,
		'from',
		'1984-04-13',
		'Siachen conflict',
		'India and Pakistan have fought intermittently since 13 April 1984'
	],
	[
		['B53'],
		0,
		'from',
		'1967-06',
		'Gaza Strip',
		'In June 1967, during the Six-Day War, IDF captured Gaza'
	],
	[
		['B54', 'B98'],
		0,
		'from',
		'1967-06',
		'West Bank',
		'In June 1967, the West Bank and East Jerusalem were captured by Israel'
	],
	[['B16'], 0, 'from', '1967-06', 'Golan Heights', 'captured the Golan Heights on 9–10 June'],
	[
		['B78', 'B79', 'B99'],
		0,
		'from',
		'1949-04-03',
		'1949 Armistice Agreements',
		'The agreement with Jordan was signed on 3 April 1949'
	],
	[
		['B58'],
		0,
		'from',
		'2000-05-24',
		'Shebaa Farms',
		'the withdrawal of Israeli troops from Southern Lebanon on 24 May 2000'
	],
	[
		['C01'],
		0,
		'from',
		'1947-08-15',
		'Annexation of Junagadh',
		'On 15 August 1947, the Nawab announced his intention to accede to Pakistan'
	],
	[
		['B30'],
		0,
		'from',
		'1991-05',
		'Somaliland',
		'at a conference held in Burao between 27 April 1991 and 15 May 1991'
	],
	[
		['B19', 'B28'],
		0,
		'from',
		'1976-02-27',
		'Political status of Western Sahara',
		'proclaimed the Sahrawi Arab Democratic Republic [...] on 27 February 1976'
	],
	[
		['B35'],
		0,
		'from',
		'1992-07-23',
		'Abkhazia',
		'On 23 July 1992, the Abkhaz faction [...] declared effective independence'
	],
	[
		['B37'],
		0,
		'from',
		'1990-09-20',
		'South Ossetia',
		'proclaiming the South Ossetian Soviet Democratic Republic [...] on 20 September 1990'
	],
	[
		['B57'],
		0,
		'from',
		'1999-06-10',
		'United Nations Security Council Resolution 1244',
		'resolution 1244, adopted on 10 June 1999'
	],
	[
		['B56'],
		0,
		'to',
		'1899-10-03',
		'Guyana–Venezuela territorial dispute',
		'On 3 October 1899 the Tribunal ruled largely in favour of Britain'
	],
	[
		['B56'],
		1,
		'from',
		'1962-11-12',
		'Guyana–Venezuela territorial dispute',
		'On 12 November 1962, Venezuelan foreign minister Marcos Falcón Briceño gave an exposition'
	],
	[
		['B38'],
		0,
		'from',
		'1991',
		'Republic of Artsakh',
		'culminating in a referendum in 1991 which overwhelmingly opted for independence'
	],
	[
		['B38'],
		0,
		'to',
		'2024-01-01',
		'Republic of Artsakh',
		'all state institutions would be dissolved by 1 January 2024'
	],
	[
		['B82'],
		0,
		'from',
		'1991',
		'Croatia–Slovenia border disputes',
		'Following the breakup of Yugoslavia in 1991'
	],
	[
		['B95', 'B96'],
		0,
		'from',
		'1991',
		'Croatia–Slovenia border disputes',
		'Slovenia and Croatia became independent countries'
	],
	[
		['B67'],
		0,
		'from',
		'1815-06-09',
		'Olivenza',
		'9 June 1815 – The Portuguese delegation to the Congress of Vienna'
	],
	[
		['B36'],
		0,
		'from',
		'1990-09-02',
		'Transnistria',
		'On 2 September 1990, the Pridnestrovian Moldavian Soviet Socialist Republic'
	],
	[
		['C02'],
		0,
		'from',
		'2014-04',
		"Donetsk People's Republic",
		"In early April 2014, a Donetsk People's Council was formed"
	],
	[
		['C03'],
		0,
		'from',
		'2014-04-27',
		"Luhansk People's Republic",
		'on 27 April 2014, pro-Russian activists proclaimed'
	],
	[
		['B13'],
		0,
		'from',
		'2011-05-21',
		'Abyei',
		'On 21 May 2011 [...] the Armed Forces of Sudan had seized control'
	],
	[
		['B20', 'B43'],
		0,
		'from',
		'1974-07-20',
		'Turkish invasion of Cyprus',
		'Turkey invaded Cyprus on 20 July 1974'
	],
	[
		['B51'],
		0,
		'from',
		'1859-04-30',
		'Wyke–Aycinena Treaty',
		'On 30 April 1859, the Wyke-Aycinena Treaty was signed'
	],
	[
		['B89'],
		0,
		'from',
		'2014-03-18',
		'Annexation of Crimea by the Russian Federation',
		'Russia incorporated Crimea on 18 March 2014'
	],
	[
		['B93', 'B94'],
		0,
		'from',
		'1956-01-01',
		'Sudan',
		'On 1 January 1956, Sudan was declared an independent state'
	],
	[
		['C04'],
		0,
		'from',
		'1962-09-12',
		'North Borneo dispute',
		'On 12 September 1962 [...] the Philippine government claimed'
	],
	[
		['B77'],
		0,
		'from',
		'1949-12-07',
		'Retreat of the government of the Republic of China to Taiwan',
		'retreated to the island of Taiwan (Formosa) on December 7, 1949'
	],
	[
		['B68'],
		0,
		'to',
		'2017-06-24',
		'Tiran Island',
		'on Saturday 24 June 2017, President Abdel Fattah el-Sisi [...] ratified the agreement'
	],
	[
		['B22'],
		0,
		'from',
		'1975-07-06',
		'Comoros',
		'Comoros proclaimed its independence from France on 6 July 1975'
	],
	[
		['B29'],
		0,
		'from',
		'1945',
		'Kuril Islands dispute',
		'the Soviet Union declared war on Japan on 8 August 1945'
	],
	[
		['B12'],
		0,
		'from',
		'1833-01',
		'Falkland Islands sovereignty dispute',
		'sent naval forces to remove the Argentine authorities in January 1833'
	],
	[
		['B46'],
		0,
		'from',
		'1933-04-06',
		'Paracel Islands',
		'On 6 April 1933, France occupied the Spratlys'
	],
	[
		['B48'],
		1,
		'from',
		'1978-11-03',
		'Dominica',
		'On 3 November 1978, Dominica was granted independence'
	],
	[
		['B48'],
		1,
		'to',
		'2006-06',
		'Isla Aves',
		'in June 2006, stated that Aves Island belongs to Venezuela'
	],
	[
		['B31'],
		0,
		'from',
		'1955-09-18',
		'Rockall',
		'On 18 September 1955, Rockall was annexed by the British Crown'
	],
	[
		['B34'],
		0,
		'from',
		'1857-09-19',
		'Navassa Island',
		'claimed for the United States on September 19, 1857'
	],
	[['B18'], 0, 'from', '1970', 'Senkaku Islands dispute', 'in the latter half of 1970'],
	[
		['B73'],
		0,
		'from',
		'1971',
		'Abu Musa',
		'has claimed the island since the formation of the federation in 1971'
	],
	[
		['B41'],
		0,
		'from',
		'1869-11-22',
		'Bajo Nuevo Bank',
		'The United States claim was made on 22 November 1869'
	],
	[
		['B39'],
		0,
		'from',
		'1952-01-18',
		'Liancourt Rocks dispute',
		'On January 18, 1952, South Korea [...] announced'
	],
	[
		['B52'],
		0,
		'from',
		'1968-10-12',
		'Equatorial Guinea',
		'Independence from Spain was gained on 12 October 1968'
	],
	[
		['B52'],
		0,
		'to',
		'2025-05-19',
		'Corisco Bay',
		'On May 19, 2025, the International Court of Justice issued its decision'
	],
	[['B66'], 0, 'from', '1980-07-30', 'Vanuatu', 'achieved independence as planned on 30 July 1980'],
	[['B87'], 0, 'from', '1996-04', 'Doumeira', 'In April 1996 the two countries almost went to war']
];

/** No year was found for Uruguay's claims on Brazil's side of the border, “claimed for decades”: from the first year the map had any. */
export const UNDATED: ReadonlySet<string> = new Set(['B85', 'B92']);

/** The runs of years in which an area was in dispute. */
export function disputedIn(id: string): [Year, Year | null][] {
	if (UNDATED.has(id)) return [[1945, null]];
	const found = DISPUTES.find(([ids]) => ids.includes(id));
	if (!found) throw new Error(`map-contested.ts: no years for ${id}`);
	return found[1];
}
/** When a run began and ended, if more is known of it than the years it is shown in. */
export function datesOf(id: string, run: number): { since?: string; until?: string } {
	const of = (end: Dated[2]) =>
		DATES.find(([ids, r, e]) => ids.includes(id) && r === run && e === end)?.[3];
	const [since, until] = [of('from'), of('to')];
	return { ...(since && { since }), ...(until && { until }) };
}
/**
 * Who administers and claims those for which Natural Earth has no note, or none on who administers
 * them: by Wikipedia's article (read on 2026-12-27), said beside.
 */
export const DETAILS: [ids: string[], note: string, article: string, quote: string][] = [
	[
		['B53'],
		'considered occupied by Israel under international law; governed by Hamas from 2007; claimed by Palestine',
		'Gaza Strip',
		'Gaza was still considered occupied by Israel under international law'
	],
	[
		['B54'],
		'occupied by Israel; in parts administered by the Palestinian Authority; claimed by Palestine',
		'West Bank',
		'The PNA exercises total or partial civil administration'
	],
	[
		['B57'],
		'self-administered; claimed by Serbia',
		'Kosovo',
		'continues to claim it as its constituent Autonomous Province of Kosovo and Metohija'
	],
	[
		['B60'],
		'administered by Spain; claimed by Morocco',
		'Ceuta',
		'but the Moroccan state has disputed this claim'
	],
	[
		['B61'],
		'administered by Spain; claimed by Morocco',
		'Melilla',
		'Melilla is subject to an irredentist claim by Morocco'
	],
	[
		['B82'],
		'claimed by Croatia and Slovenia',
		'Croatia–Slovenia border disputes',
		'Croatia claims that the boundary should be an equal distance from each shore'
	],
	[
		['B95', 'B96'],
		'administered by Serbia; claimed by Croatia',
		'Croatia–Serbia border dispute',
		"the line of control mostly corresponds to Serbia's claim"
	],
	[
		['B43'],
		'held by the United Nations, between the Republic of Cyprus and the north',
		'United Nations Buffer Zone in Cyprus',
		'running between the ceasefire lines of the Cypriot National Guard and Turkish army'
	],
	[
		['B51'],
		'administered by Belize; claimed by Guatemala',
		'Belize',
		'Guatemala has claimed sovereignty over all or part of Belizean territory'
	],
	[
		['B74'],
		'claimed by Kenya and South Sudan',
		'Ilemi Triangle',
		'claimed by both Kenya and South Sudan'
	],
	[
		['C04'],
		'administered by Malaysia; claimed by the Philippines',
		'North Borneo dispute',
		'retains a "dormant claim" on Eastern Sabah'
	],
	[
		['B70'],
		'claimed by China, Taiwan and the Philippines',
		'Scarborough Shoal',
		'claimed by the Republic of China (Taiwan) in 1947'
	],
	[
		['B94'],
		'between Egypt and Sudan; claimed by neither',
		'Bir Tawil',
		'which is claimed by neither country'
	],
	[
		['B85'],
		'administered by Brazil; claimed by Uruguay',
		'Brazilian Island',
		'Brazil maintains full and effective sovereignty over it'
	],
	[
		['B45'],
		'administered by India; claimed by Pakistan',
		'Siachen Glacier',
		'has been under the administration of India since 1984'
	],
	[
		['B46'],
		'held in parts by China, Taiwan, Malaysia, the Philippines and Vietnam, and claimed in whole or in part by each and by Brunei',
		'Spratly Islands',
		'occupied by military forces from Malaysia, China (PRC), Taiwan (ROC), the Philippines, and Vietnam'
	],
	[
		['B41'],
		'held to be Colombia’s by the International Court of Justice in 2012; also claimed by Jamaica, Nicaragua and the United States',
		'Bajo Nuevo Bank',
		'ruled that Colombia had sovereignty over both Bajo Nuevo and Serranilla Banks'
	],
	[
		['B42'],
		'administered by Colombia; also claimed by Honduras, Nicaragua and the United States',
		'Serranilla Bank',
		'It is administered by Colombia'
	]
];
/**
 * Disputes older than a state the note names, which had the area or the claim from the one before it:
 * the first 1 July on which all of them were states, by CShapes. Until then the note is said to be of today.
 */
const NAMED: Record<string, Year> = {
	B14: 1976, // Suriname
	B15: 1976, // Suriname, after Guyana
	B17: 2012, // South Sudan
	B29: 1992, // Russia
	B51: 1982, // Belize
	B56: 1966, // Guyana
	B74: 2012 // South Sudan
};
const WRITTEN_OUT: [RegExp, string][] = [
	[/\bU\.K\./g, 'the United Kingdom'],
	[/\b(?:the )?U\.S\.A\.?/g, 'the United States'],
	[/\bUAE\b/g, 'the United Arab Emirates'],
	[/\bAzer\./g, 'Azerbaijan'],
	[/\bmultiple\b/g, 'several states'],
	[/^Self admin\./, 'self-administered'],
	[/^Admin\.? [Bb]y/, 'administered by'],
	[/\bClaimed\b/, 'claimed'],
	[/\bCeded\b/, 'ceded']
];

export function contested(props: Record<string, string | number | null>): {
	name: string;
	note?: string;
	/** Whose note it is, where not Natural Earth's. */
	by?: 'Wikipedia';
	/** The first year in which the states it names all were states, if the dispute is older. */
	named?: Year;
} {
	// Two of its names begin with a byte-order mark.
	const clean = (s: unknown) =>
		String(s ?? '')
			.replace(/\uFEFF/g, '')
			.replace(/\s+/g, ' ')
			.trim();
	const name = NAMES[String(props.BRK_A3)] ?? clean(props.BRK_NAME ?? props.NAME);
	const named = NAMED[String(props.BRK_A3)];
	const since = named ? { named } : {};
	const own = DETAILS.find(([ids]) => ids.includes(String(props.BRK_A3)));
	if (own) return { name, note: own[1], by: 'Wikipedia', ...since };
	const note = WRITTEN_OUT.reduce((s, [from, to]) => s.replace(from, to), clean(props.NOTE_BRK));
	return note ? { name, note: note.replace(/\.$/, ''), ...since } : { name };
}
