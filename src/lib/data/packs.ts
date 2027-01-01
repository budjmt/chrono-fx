/**
 * The data that loads on demand (docs/spec.md U8), as packs: the one list of it. Everything else
 * is worked out from here when the site is built (scripts/build/packs.ts): each file's version for
 * its address, what the service worker keeps and checks, and the sizes shown in Settings.
 *
 * To add a pack, add an entry. Its files are named as they are under `static/`. A data file
 * written by the pipeline (`writeDataFile`) has its version in `static/data/index.json`; the
 * loader asks for it with that version (`loader.ts`).
 */
export interface PackDefinition {
	id: string;
	/** Its name in Settings: "Historical rates and prices". */
	label: string;
	/** Files under `static/`: `data/core/history.json`. */
	files?: string[];
	/** Or every file of a folder under `static/`. */
	folder?: string;
	/** Large, and not needed to convert: downloaded only when the reader ticks it. */
	optional?: boolean;
}

export const PACKS: PackDefinition[] = [
	{
		id: 'history',
		label: 'Historical rates, prices and currency changes',
		files: ['data/core/history.json']
	},
	{
		id: 'monthly',
		label: 'Months and days of high inflation',
		files: ['data/core/monthly.json']
	},
	{
		id: 'household',
		label: 'Household purchasing power',
		files: ['data/core/household.json']
	},
	{
		id: 'digital-assets',
		label: 'Prices of digital assets (CC BY-NC 4.0)',
		files: ['data/packs/digital-assets.json']
	},
	{
		id: 'asset-map',
		label: 'Map of digital assets: where they were allowed, and seizures',
		files: ['data/packs/asset-map.json']
	},
	{
		id: 'browse',
		label: 'Coverage of each currency, for browsing',
		files: ['data/core/summary.json']
	},
	{
		id: 'details',
		label: 'Articles and notes on each currency',
		files: ['data/core/details.json']
	},
	{
		id: 'map',
		label: 'Map: borders and where each currency was used',
		folder: 'data/map',
		optional: true
	},
	{
		id: 'pictures',
		label: 'Pictures stored with the site',
		folder: 'pictures',
		optional: true
	}
];
