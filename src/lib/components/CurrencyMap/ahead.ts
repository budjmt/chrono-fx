/** What the map needs to open, read once: by the page beforehand, or when it opens. */
import { loadBorders, loadMap } from '#lib/data/loader.js';
import { bordersFor, type MapData } from '#lib/domain/map.js';
import type { Year } from '#lib/domain/types.js';
import { idle } from '#lib/stores/idle.js';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { Levels, shapesOf, type Shape } from './borders.js';
import { tracedAhead } from './draw.js';
import { tilesOf } from './pieces.js';

export interface Today {
	territories: Shape[];
	unassigned: Shape[];
	regions: Shape[];
	disputed: Shape[];
	lakes: Shape[];
	ice: Shape[];
	levels: Levels;
}

let usage: Promise<MapData> | undefined;
const readUsage = () =>
	(usage ??= loadMap(fetch).catch((e: unknown) => {
		usage = undefined;
		throw e;
	}));

let reading: Promise<{ map: MapData; today: Today }> | undefined;

/** Where each currency was used, and today's borders. Read again if it failed. */
export const readMap = () =>
	(reading ??= Promise.all([readUsage(), loadBorders(fetch, 'today')]).then(
		([map, file]) => {
			const levels = new Levels(file);
			return {
				map,
				today: {
					territories: shapesOf(levels, 'territories', 't'),
					unassigned: shapesOf(levels, 'unassigned', 't'),
					regions: shapesOf(levels, 'regions', 'r'),
					disputed: shapesOf(levels, 'disputed', 'd'),
					lakes: shapesOf(levels, 'lakes', 't'),
					ice: shapesOf(levels, 'ice', 't'),
					levels
				}
			};
		},
		(e: unknown) => {
			reading = undefined;
			throw e;
		}
	));

const eras = new Map<string, Promise<Shape[]>>();

/** The states of another border file. Read again if it failed. */
export function readEra({ file, from }: { file: string; from: Year }): Promise<Shape[]> {
	let era = eras.get(file);
	if (!era) {
		era = loadBorders(fetch, file).then((t) =>
			shapesOf(new Levels(t), 'states', from >= 1886 ? 'c' : 'h')
		);
		era.catch(() => eras.delete(file));
		eras.set(file, era);
	}
	return era;
}

/** Fetches all that a year's map needs, at the same time. What fails is fetched again when it is used. */
export function fetchMap(year: Year | undefined): void {
	void readMap().catch(() => {});
	if (year === undefined) return;
	void readUsage()
		.then((map) => {
			const era = bordersFor(map, year);
			if (era && era.file !== 'today') return readEra(era);
		})
		.catch(() => {});
}

/** Shapes prepared at a time, so that a tap needn't wait long. */
const BATCH = 20;
/** All that the first drawing of a year needs, its outlines traced a few at a time. */
export async function prepareMap(kind: MapProjection, year: Year | undefined): Promise<void> {
	fetchMap(year);
	const { map, today } = await readMap();
	const flat = kind !== 'globe';
	const era = year === undefined ? undefined : bordersFor(map, year);
	const states = era && era.file !== 'today' ? await readEra(era) : [];
	const shapes = [
		...today.territories,
		...today.unassigned,
		...today.disputed,
		...today.lakes,
		...today.ice.filter((s) => year === undefined || (s.from <= year && year <= s.to)),
		...states.filter((s) => s.from <= year! && year! <= s.to)
	];
	for (let i = 0; i < shapes.length; i += BATCH) {
		await idle();
		for (const s of shapes.slice(i, i + BATCH)) {
			// Where its name goes and how large it is; today's come with the file.
			void [s.area, s.centre, s.reach];
			s.outlineAt(0);
			if (flat) tracedAhead(kind, 0, s, () => s.outlineAt(0));
		}
	}
	await idle();
	const { levels } = today;
	const tiles = tilesOf(levels.coast(0, 'territories', 'unassigned'));
	if (flat) for (const tile of tiles) tracedAhead(kind, 0, tile, () => tile.lines);
}
