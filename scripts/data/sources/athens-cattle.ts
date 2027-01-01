/**
 * What cattle cost at Athens in its own inscriptions, about 440–350 BCE (R-089; asked for by the user on
 * 2026-12-31), for the good "cattle" (`X-XCT`). They are not the ox's (`X-XOX`), which was a measure of worth
 * before Athens had coins. The Greek bous is a cow or an ox, and the translations say "bovine" or "cattle".
 *
 * Left out: Eleusis's three at 400 drachmas each in 329/8 BCE (IG II² 1672, l. 290), bought in a shortage,
 * and the prices of Athens's own calendar, whose figures can't be matched to their animals.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';

const AIO = 'Attic Inscriptions Online, translated by S. D. Lambert';

interface CattlePrice {
	years: [Year, Year];
	/** Drachmas a head. */
	drachmas: number;
	low: number;
	high: number;
	tier: Tier;
	how: string;
	cites: Citation[];
}

export const ATHENS_CATTLE_SOURCE = 'aio-cattle';

export const DELIA_CITE = read(
	'Accounts of the Athenian officials on Delos, 377/6–374/3 BCE (the Sandwich Marble), ll. 35–36, in Attic Inscriptions in UK Collections 3',
	'https://atticinscriptions.com/papers/aiuk-3',
	'number of cattle bought for the festival 109, price of these 1 tal. 2,419 dr.'
);

export const ATHENS_CATTLE: CattlePrice[] = [
	{
		// 440–400 BCE, with AIO's question mark: others have dated it as late as 385–370.
		years: [-439, -399],
		drachmas: 45,
		low: 40,
		high: 50,
		tier: 'D',
		how: 'Cattle for sacrifice in Attica, about 440–400 BCE: 40 to 50 drachmas a head, set by the village of Thorikos in its calendar of sacrifices, taken as 45. Athens paid 5,114 drachmas for the “hekatomb” of 410/9 BCE, about 51 a head if it was a full hundred (derived). The calendar’s date is uncertain.',
		cites: [
			read(
				`Sacrificial calendar of Thorikos, ll. 28–30 and 54–56 (${AIO})`,
				'https://atticinscriptions.com/inscription/OR/146',
				'a bovine of no less than forty and up to fifty drachmas'
			),
			read(
				`Payments from the treasury of Athena, 410/9 BCE, IG I³ 375 (${AIO})`,
				'https://www.atticinscriptions.com/inscription/AIO5/pp-1-11',
				'for the hekatomb, 5,114 dr.'
			)
		]
	},
	{
		years: [-376, -349],
		// A talent is 6,000 drachmas.
		drachmas: (6000 + 2419) / 109,
		low: 70,
		high: 90,
		tier: 'C',
		how: 'Cattle for sacrifice at Athens, 377–350 BCE: 77 drachmas a head, the average of 109 that Athenian officials bought for the festival on Delos in 377–373 BCE (8,419 drachmas; derived). Lists of sacrifices put one at 70 in 363/2 BCE and at 90 in Marathon’s, about 375–350.',
		cites: [
			DELIA_CITE,
			read(
				`Decree of the Salaminioi, 363/2 BCE, RO 37 (${AIO})`,
				'https://atticinscriptions.com/inscription/RO/37',
				'for Herakles a bovine, 70 dr.'
			),
			read(
				`Sacrificial calendar of the Marathonian Tetrapolis, SEG 50.168 (${AIO})`,
				'https://atticinscriptions.com/inscription/AIO1/2',
				'for Hera, a bovine, 90 dr.'
			)
		]
	}
];
