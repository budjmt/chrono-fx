/**
 * The map in tiles. Drawing the world takes several frames' time, so what is drawn is kept: moving the
 * map moves its tiles, zooming scales them until the zoom rests and sharp ones are ready, and new ones
 * are drawn a few to a frame. `flat.ts` and `globe.ts` say where the tiles lie.
 */
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { readied, type Colours, type Scene } from './draw.js';
import type { Turn } from './turn.js';

/** Tiles kept of one drawing: some screens' worth. */
const MOST = 110;
/** A frame that took longer than this, in milliseconds, had too much in it. */
const LONG = 21;
/** How long the scale stays the same, in milliseconds, before the map is drawn anew at it. */
const REST = 120;
/** How long a frame may draw tiles for while the map is still, in milliseconds. */
const STILL = 13;

export interface View {
	scale: number;
	/** The scale that shows the whole world. */
	home: number;
	/** Where the middle of the map is, on a whole pixel of the screen. */
	x: number;
	y: number;
	/** The globe's. */
	turn: Turn;
}
export interface Look {
	kind: MapProjection;
	scene: Scene;
	colours: Colours;
	width: number;
	height: number;
	ratio: number;
	font: string;
}
/** How a kind of map is cut into tiles. */
export interface Surface<T> {
	/** The tiles of a drawing at `scale` that a view needs, the middle of the screen's first. */
	needed(view: View, scale: number, look: Look, around: number): string[];
	/** Those of the whole world. */
	all(scale: number, look: Look): string[];
	/** In steps of a few milliseconds. */
	paint(look: Look, scale: number, key: string): Generator<void, T>;
	/** The whole screen at once, as one tile. */
	picture(look: Look, view: View): Generator<void, T>;
	/** Puts tiles on the screen, each over those before it. */
	put(ctx: CanvasRenderingContext2D, look: Look, view: View, tiles: Iterable<T>): void;
	drop(tile: T): void;
}
interface Drawing<T> {
	scale: number;
	tiles: Map<string, T>;
}

/** Whether two scenes are drawn alike, names aside: those are written anew in every frame. */
export function alike(a: Scene, b: Scene): boolean {
	if (a === b) return true;
	return (Object.keys(a) as (keyof Scene)[]).every((k) => {
		if (k === 'labels') return true;
		const [x, y] = [a[k], b[k]];
		if (!Array.isArray(x) || !Array.isArray(y)) return x === y;
		return x.length === y.length && x.every((v, i) => v === y[i]);
	});
}
const sameLook = (a: Look, b: Look) =>
	a.kind === b.kind &&
	a.colours === b.colours &&
	a.width === b.width &&
	a.height === b.height &&
	a.ratio === b.ratio &&
	alike(a.scene, b.scene);
const sameView = (a: View, b: View) =>
	a.scale === b.scale && a.x === b.x && a.y === b.y && a.turn.every((v, i) => v === b.turn[i]);

export class Tiles<T> {
	#look: Look | undefined;
	/** The screen as it was when what is drawn last changed, or a zoom last rested. */
	#picture: { tile: T; view: View } | undefined;
	/** What is to replace that. */
	#taking: { view: View; steps: Generator<void, T> } | undefined;
	#shown: Drawing<T> = { scale: 0, tiles: new Map() };
	/** What is to replace it, once it covers the screen. */
	#next: Drawing<T> | undefined;
	/** The whole world, under what isn't drawn yet. */
	#world: Drawing<T> = { scale: 0, tiles: new Map() };
	/** What the screen shows. */
	#drawn: { of: unknown; count: number; picture: unknown; scene: Scene; view: View } | undefined;
	/** When the map last moved. */
	#moved: { view?: View; at: number } = { at: 0 };
	/** The tile being drawn. */
	#begun: { of: Drawing<T>; key: string; steps: Generator<void, T> } | undefined;
	/** How long a frame may draw tiles for, in milliseconds. */
	#pace = 4;
	/** The scales whose outlines are ready. */
	#ready = new Set<number>();
	#last = { now: 0, scaled: 0, busy: false, scale: 0 };

	constructor(readonly surface: Surface<T>) {}

	#clear(d: Drawing<T> | undefined) {
		for (const tile of d?.tiles.values() ?? []) this.surface.drop(tile);
		d?.tiles.clear();
	}
	clear() {
		for (const d of [this.#shown, this.#next, this.#world]) this.#clear(d);
		if (this.#picture) this.surface.drop(this.#picture.tile);
		this.#picture = this.#taking = this.#next = this.#look = this.#begun = undefined;
	}

	/** Draws a frame, with `names` over it; true if there is more to do in the next. */
	frame(
		ctx: CanvasRenderingContext2D,
		view: View,
		look: Look,
		now: number,
		names: () => void
	): boolean {
		const { surface } = this;
		const last = this.#last;
		const took = now - last.now;
		if (view.scale !== last.scale) last.scaled = now;
		last.now = now;
		last.scale = view.scale;
		if (!this.#look || !sameLook(this.#look, look)) {
			// All of it anew, and at once: years are gone through faster than tiles are drawn.
			this.clear();
			this.#look = look;
			this.#ready.clear();
			const steps = surface.picture(look, view);
			let step = steps.next();
			while (!step.done) step = steps.next();
			this.#picture = { tile: step.value, view };
			this.#shown = { scale: view.scale, tiles: new Map() };
			this.#world = { scale: view.home, tiles: new Map() };
			this.#drawn = undefined;
			surface.put(ctx, look, view, [this.#picture.tile]);
			names();
			ctx.canvas.dataset.settled = 'true';
			return (last.busy = true);
		}
		this.#look = look;
		if (last.busy && took < 1000) {
			if (took > LONG) this.#pace = Math.max(1, this.#pace - 2);
			else if (this.#pace < 8) this.#pace += 0.5;
		}
		if (!this.#moved.view || !sameView(this.#moved.view, view)) this.#moved = { view, at: now };
		const until = performance.now() + (now - this.#moved.at > REST ? STILL : this.#pace);
		const room = () => performance.now() < until;
		const fill = (d: Drawing<T>, keys: string[]) => {
			const left = keys.filter((key) => !d.tiles.has(key));
			if (left.length && room() && !this.#ready.has(d.scale)) {
				if (!readied(look.scene, look.kind, d.scale, until)) return true;
				this.#ready.add(d.scale);
			}
			// The one that was begun first, if it is still wanted.
			const begun = this.#begun;
			if (begun?.of === d && left.includes(begun.key))
				left.unshift(...left.splice(left.indexOf(begun.key), 1));
			let drawn = 0;
			for (; drawn < left.length && room(); drawn++) {
				const key = left[drawn]!;
				if (this.#begun?.of !== d || this.#begun.key !== key)
					this.#begun = { of: d, key, steps: surface.paint(look, d.scale, key) };
				let step = this.#begun.steps.next();
				while (!step.done && room()) step = this.#begun.steps.next();
				if (!step.done) break;
				d.tiles.set(key, step.value);
				this.#begun = undefined;
			}
			if (d.tiles.size > MOST) {
				const wanted = new Set(keys);
				for (const [key, tile] of d.tiles) {
					if (d.tiles.size <= MOST) break;
					if (wanted.has(key)) continue;
					surface.drop(tile);
					d.tiles.delete(key);
				}
			}
			return left.length > drawn;
		};
		const needed = (d: Drawing<T>, around = 0) => surface.needed(view, d.scale, look, around);
		// Far smaller than drawn, it can't cover the screen, and there'd be no end of tiles to ask for.
		const covers = (d: Drawing<T>) =>
			d.scale < 4 * view.scale && needed(d).every((key) => d.tiles.has(key));

		const resting = now - last.scaled > REST;
		if (this.#next && this.#next.scale !== view.scale) {
			this.#clear(this.#next);
			this.#next = undefined;
		}
		// The whole screen is drawn far sooner than all of its tiles.
		if (this.#taking && this.#taking.view.scale !== view.scale) this.#taking = undefined;
		if (
			resting &&
			!this.#taking &&
			this.#shown.scale !== view.scale &&
			this.#picture?.view.scale !== view.scale
		)
			this.#taking = { view, steps: surface.picture(look, view) };
		if (
			this.#taking &&
			(this.#ready.has(view.scale) || readied(look.scene, look.kind, view.scale, until))
		) {
			this.#ready.add(view.scale);
			while (this.#taking && room()) {
				const step = this.#taking.steps.next();
				if (!step.done) continue;
				if (this.#picture) surface.drop(this.#picture.tile);
				this.#picture = { tile: step.value, view: this.#taking.view };
				this.#taking = undefined;
			}
		}
		let more = true;
		if (this.#shown.scale === view.scale) more = fill(this.#shown, needed(this.#shown));
		else if (resting) {
			this.#next ??= { scale: view.scale, tiles: new Map() };
			more = fill(this.#next, needed(this.#next));
			if (!more) {
				this.#clear(this.#shown);
				this.#shown = this.#next;
				this.#next = undefined;
			}
		}
		const settled = !more;
		if (settled) {
			// Then what a drag or a zoom out would show.
			more = fill(this.#shown, needed(this.#shown, 1));
			if (!more) more = fill(this.#world, surface.all(this.#world.scale, look));
		} else if (room() && !covers(this.#shown)) fill(this.#world, needed(this.#world));

		const picture = this.#picture;
		const still = picture && sameView(picture.view, view);
		const whole = covers(this.#shown);
		const count = whole || still ? 0 : this.#shown.tiles.size + this.#world.tiles.size;
		const of = whole ? this.#shown : still ? picture : undefined;
		const drawn = this.#drawn;
		// Nothing of it has changed: all the time is for tiles.
		const same =
			drawn &&
			drawn.of === of &&
			drawn.count === count &&
			drawn.picture === picture &&
			drawn.scene === look.scene &&
			sameView(drawn.view, view);
		if (!same) {
			this.#drawn = { of, count, picture, scene: look.scene, view };
			if (whole) surface.put(ctx, look, view, this.#shown.tiles.values());
			else if (still) surface.put(ctx, look, view, [picture.tile]);
			else {
				// What was drawn at the nearest scale on top.
				const off = (scale: number) => Math.abs(Math.log(scale / view.scale));
				const over = [...this.#shown.tiles.values()];
				const under = picture ? [picture.tile] : [];
				const first = picture && off(picture.view.scale) < off(this.#shown.scale);
				surface.put(ctx, look, view, [
					...this.#world.tiles.values(),
					...(first ? [...over, ...under] : [...under, ...over])
				]);
			}
			names();
		}
		ctx.canvas.dataset.settled = String(settled || !!still);
		return (last.busy = more);
	}
}
