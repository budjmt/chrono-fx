/**
 * The map in tiles. Drawing the world takes several frames' time, so what is drawn is kept: moving the
 * map moves its tiles, and new ones are drawn a few to a frame. While it is zoomed, the whole screen is
 * drawn again and again, a few milliseconds in each frame, so that it stays sharp. `flat.ts` and `globe.ts` say where the tiles lie.
 */
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { levelFor } from './borders.js';
import { readied, type Colours, type Scene } from './draw.js';
import type { Turn } from './turn.js';

/** This many tiles are kept at two pixels to a point, fewer at more, and more at fewer: as much memory. */
const MOST = 80;
/** The most pixels a whole screen is drawn with: a tablet's at two to a point. */
const PIXELS = 4.2e6;
/**
 * How many pixels to a point the map is drawn with: all that the screen has, on a phone too, whose
 * map is small; at two of a phone's three it was a little blurred. A large screen makes do with two.
 */
export const sharpest = (width: number, height: number, has: number) =>
	Math.min(has, Math.max(2, Math.sqrt(PIXELS / (width * height))));
const mostOf = ({ ratio }: Pick<Look, 'ratio'>) => MOST * Math.min(4, (2 / ratio) ** 2);
/** A frame that took longer than this, in milliseconds, had too much in it. */
const LONG = 21;
/** How long the view stays the same, in milliseconds, before the map counts as still. */
const REST = 30;
/** How long a frame may draw for while the map is still, in milliseconds: nothing on it stutters then. */
const STILL = 13;
/** And while what is on the screen isn't sharp yet. */
const SHARPEN = 40;

/**
 * Pictures of wider views are kept, each this much wider than the next: zooming out shows more at the
 * edges than the last picture has, and one of them is there to show instead.
 */
const WIDER = 1.6;
/** How many are kept. */
const KEPT = 6;

export interface View {
	scale: number;
	/** The scale that shows the whole world. */
	home: number;
	/** Where the middle of the map is, on a whole pixel of the screen. */
	x: number;
	y: number;
	/** The globe's. */
	turn: Turn;
	/** The point of the screen that it was last zoomed about; else its middle. */
	focus?: readonly [number, number];
	/** Of a picture: the scale that its dots and bands are drawn for (`patternAt`). */
	pattern?: number;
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
	/** Those that a picture of a view, at the same scale, shows all of. */
	inside(view: View, look: Look): string[];
	/** Whether a picture of one view has all that another shows. */
	shows(of: View, view: View, look: Look): boolean;
	/** The view zoomed out to a scale, around the middle of the screen. */
	wider(view: View, scale: number, look: Look): View;
	/** Those of the whole world. */
	all(scale: number, look: Look, view: View): string[];
	/** In steps of a few milliseconds. */
	paint(look: Look, scale: number, key: string, pattern?: number): Generator<void, T>;
	/** The whole screen at once, as one tile. */
	picture(look: Look, view: View): Generator<void, T>;
	/** Puts tiles on the screen, each over those before it; true if there is more of them to show in the next frame. */
	put(
		ctx: CanvasRenderingContext2D,
		look: Look,
		view: View,
		tiles: Iterable<T>,
		/** Over them, so strong: one that fades. */
		fading?: { tile: T; strength: number }
	): boolean | void;
	drop(tile: T): void;
	/** All of its tiles have been let go. */
	clear?(): void;
}
interface Drawing<T> {
	scale: number;
	pattern?: number;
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

/** Dots and bands may be this much larger or smaller than they should be, as a logarithm. */
const EASY = Math.log(1.4);
/**
 * The scale to draw dots, bands and dashes for in a picture, after one that had them for `was`. Were it
 * the picture's own, they would grow with the map until the next picture and be small again in that,
 * over and over: they flickered. So they grow with the map for a while, and are then drawn anew.
 */
export const patternAt = (was: number | undefined, scale: number): number =>
	!was || Math.abs(Math.log(scale / was)) > EASY ? scale : was;

/** How long one picture takes to fade into the next, at most, in milliseconds. */
const FADE = 120;

/**
 * Where a zoom will be when a picture begun now is done, on the way from one view to another: each is
 * as far along as its scale. Zooming in, only half as far, as a closer picture leaves the edges out.
 */
export function ahead(from: View & { at: number }, to: View & { at: number }, takes: number): View {
	const speed = Math.log(to.scale / from.scale) / Math.max(1, to.at - from.at);
	if (!speed) return to;
	// Zooming out, on to where it will be when the next one is done: until then this has to be enough.
	const by = Math.max(-0.7, Math.min(0.7, speed * takes * (speed > 0 ? 0.5 : 2)));
	const scale = Math.max(to.home, to.scale * Math.exp(by));
	const far = (scale - to.scale) / (to.scale - from.scale);
	const on = (a: number, b: number) => b + (b - a) * far;
	return {
		scale,
		home: to.home,
		x: on(from.x, to.x),
		y: on(from.y, to.y),
		turn: to.turn.map((v, i) => on(from.turn[i]!, v)) as Turn
	};
}

interface Picture<T> {
	tile: T;
	view: View;
}

/** How far a picture is from the scale it is shown at: stretched, it is worse than made smaller. */
export function stretch(of: View, view: View): number {
	const by = Math.log(view.scale / of.scale);
	return by > 0 ? by : -0.6 * by;
}

export class Tiles<T> {
	#look: Look | undefined;
	/** The whole screen, as it was at some view. */
	#picture: Picture<T> | undefined;
	/** That one, and others of other scales. */
	#pictures: Picture<T>[] = [];
	/** One of a wider view that is being drawn, for when it is zoomed out. */
	#wider: { view: View; steps: Generator<void, T> } | undefined;
	/** What is to replace that. */
	#taking: { view: View; steps: Generator<void, T>; from: number } | undefined;
	/** How long one takes, of late, over the frames it is drawn in. */
	#takes = 100;
	/** Tiles at the picture's scale, for what it leaves out. */
	#shown: Drawing<T> = { scale: 0, tiles: new Map() };
	/** The whole world, under what isn't drawn yet. */
	#world: Drawing<T> = { scale: 0, tiles: new Map() };
	/** What the screen shows. */
	#drawn:
		| { of: unknown; count: number; picture: unknown; scene: Scene; view: View; fading: boolean }
		| undefined;
	/** The last views, the newest last. */
	#views: (View & { at: number })[] = [];
	/** The tile being drawn. */
	#begun: { of: Drawing<T>; key: string; steps: Generator<void, T> } | undefined;
	/** How long a frame may draw for while the map moves, in milliseconds. */
	#pace = 8;
	/** The levels of detail whose outlines are ready. */
	#ready = new Set<number>();
	#last = { now: 0, busy: false };
	/** The picture that the screen shows. */
	#front: Picture<T> | undefined;
	/**
	 * The one before, which fades: a line is a little wider or narrower in every picture, and all of the
	 * borders flashed as one took another's place.
	 */
	#fade: { from: Picture<T>; at: number; takes: number } | undefined;
	/** Let go while they were still on the screen. */
	#late = new Set<Picture<T>>();
	/** What the last picture's dots and bands are drawn for, whatever the year. */
	#pattern: number | undefined;
	#jumps = false;
	/** The surface has more to show of the same. */
	#more = false;

	constructor(readonly surface: Surface<T>) {}

	#clear(d: Drawing<T>) {
		for (const tile of d.tiles.values()) this.surface.drop(tile);
		d.tiles.clear();
	}
	clear() {
		this.#clear(this.#shown);
		this.#clear(this.#world);
		for (const { tile } of [...this.#pictures, ...this.#late]) this.surface.drop(tile);
		this.#pictures = [];
		this.#late.clear();
		this.surface.clear?.();
		this.#front = this.#fade = undefined;
		this.#picture = this.#taking = this.#wider = this.#look = this.#begun = this.#drawn = undefined;
		this.#views = [];
	}
	/** The next view is somewhere else at once, not on the way there: it is drawn at once too. */
	jump() {
		this.#jumps = true;
	}

	/** Keeps a picture, in place of any at about its scale; of too many, the one farthest off goes. */
	#keep(picture: Picture<T>) {
		const off = (p: Picture<T>) => Math.abs(Math.log(p.view.scale / picture.view.scale));
		const others = this.#pictures.filter((p) => p !== this.#picture || picture === p);
		const gone = new Set(others.filter((p) => off(p) < Math.log(WIDER) / 2));
		const left = this.#pictures.filter((p) => !gone.has(p));
		if (left.length >= KEPT) {
			const far = left
				.filter((p) => p !== this.#picture)
				.reduce((a, b) => (off(b) > off(a) ? b : a));
			gone.add(far);
		}
		for (const p of gone)
			if (p === this.#front || p === this.#fade?.from) this.#late.add(p);
			else this.surface.drop(p.tile);
		this.#pictures = [...this.#pictures.filter((p) => !gone.has(p)), picture];
	}

	#took(tile: T, view: View) {
		this.#picture = { tile, view };
		this.#taking = undefined;
		this.#pattern = view.pattern;
		this.#keep(this.#picture);
		if (this.#shown.scale === view.scale && this.#shown.pattern === view.pattern) return;
		this.#clear(this.#shown);
		this.#shown = { scale: view.scale, pattern: view.pattern, tiles: new Map() };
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
		last.now = now;
		const anew = !this.#look || !sameLook(this.#look, look);
		const jumps = this.#jumps && this.#picture?.view.scale !== view.scale;
		this.#jumps = false;
		if (anew || jumps) {
			// All of it anew, and at once: years are gone through faster than tiles are drawn.
			if (anew) {
				this.clear();
				this.#ready.clear();
				this.#world = { scale: view.home, tiles: new Map() };
			}
			const of = { ...view, pattern: patternAt(this.#pattern, view.scale) };
			const steps = surface.picture(look, of);
			let step = steps.next();
			while (!step.done) step = steps.next();
			this.#took(step.value, of);
			this.#look = look;
			this.#views = [{ ...view, at: now }];
			this.#drawn = this.#fade = undefined;
			this.#front = this.#picture;
			this.#more = !!surface.put(ctx, look, view, [step.value]);
			names();
			ctx.canvas.dataset.settled = String(!this.#more);
			return (last.busy = true);
		}
		this.#look = look;
		if (last.busy && took < 1000) {
			// Not to nothing: on a slow phone, where a frame is long anyway, no picture would ever be done.
			if (took > LONG) this.#pace = Math.max(7, this.#pace - 1);
			else if (this.#pace < 10) this.#pace += 0.5;
		}
		const views = this.#views;
		if (!views.length || !sameView(views.at(-1)!, view)) views.push({ ...view, at: now });
		const newest = views.at(-1)!;
		while (views.length > 2 && now - views[1]!.at > 50) views.shift();
		const rests = now - newest.at > REST;
		/** Once the map is still, one of just this view is drawn: the globe's tiles are a little softer. */
		const stale = () => {
			const of = this.#picture!.view;
			return of.scale !== view.scale || (rests && !sameView(of, view));
		};
		const time = !rests ? this.#pace : stale() ? SHARPEN : STILL;
		const until = performance.now() + time;
		const room = () => performance.now() < until;
		const outlined = (scale: number) => {
			const level = levelFor((scale * Math.PI) / 180);
			if (this.#ready.has(level)) return true;
			if (!readied(look.scene, look.kind, scale, until)) return false;
			this.#ready.add(level);
			return true;
		};
		/** Draws the tiles that aren't there, while there is time; true if some are left. */
		const fill = (d: Drawing<T>, keys: string[]) => {
			const left = keys.filter((key) => !d.tiles.has(key));
			if (!left.length) return false;
			if (!room() || !outlined(d.scale)) return true;
			// The one that was begun first, if it is still wanted.
			const begun = this.#begun;
			if (begun?.of === d && left.includes(begun.key))
				left.unshift(...left.splice(left.indexOf(begun.key), 1));
			let drawn = 0;
			for (; drawn < left.length && room(); drawn++) {
				const key = left[drawn]!;
				if (this.#begun?.of !== d || this.#begun.key !== key)
					this.#begun = { of: d, key, steps: surface.paint(look, d.scale, key, d.pattern) };
				let step = this.#begun.steps.next();
				while (!step.done && room()) step = this.#begun.steps.next();
				if (!step.done) break;
				d.tiles.set(key, step.value);
				this.#begun = undefined;
			}
			const most = mostOf(look);
			if (d.tiles.size > most) {
				// Nor what is just outside the screen: it was let go as the map was moved towards it.
				const wanted = new Set([...keys, ...needed(d, 1)]);
				for (const [key, tile] of d.tiles) {
					if (d.tiles.size <= most) break;
					if (wanted.has(key)) continue;
					surface.drop(tile);
					d.tiles.delete(key);
				}
			}
			return left.length > drawn;
		};
		const needed = (d: Drawing<T>, around = 0) => surface.needed(view, d.scale, look, around);

		// A picture of a view that the zoom didn't come to.
		if (rests && this.#taking && !sameView(this.#taking.view, view)) this.#taking = undefined;
		if (stale() && !this.#taking) {
			const at = rests || views.length < 2 ? view : ahead(views[0]!, newest, this.#takes);
			const to = { ...at, pattern: patternAt(this.#pattern, at.scale) };
			this.#taking = { view: to, steps: surface.picture(look, to), from: now };
		}
		while (this.#taking && room() && outlined(this.#taking.view.scale)) {
			const { steps, view: of, from } = this.#taking;
			const step = steps.next();
			if (!step.done) continue;
			if (!rests) this.#takes += (now - from + 16 - this.#takes) / 3;
			this.#took(step.value, of);
			break;
		}
		/** Goes on with a wider picture, while there is time. */
		const widens = (to: View, enough: View) => {
			if (!this.#wider || !surface.shows(this.#wider.view, enough, look))
				this.#wider = { view: to, steps: surface.picture(look, to) };
			while (room()) {
				const step = this.#wider.steps.next();
				if (!step.done) continue;
				this.#keep({ tile: step.value, view: this.#wider.view });
				this.#wider = undefined;
				break;
			}
			return true;
		};
		/**
		 * One picture of the whole map, until its tiles are there: they take a second, and zoomed out
		 * sooner after a new year, most of it was missing. True if it isn't done.
		 */
		const overview = () => {
			const { home } = view;
			if (view.scale < home * 1.25) return false;
			if (this.#pictures.some((p) => p.view.scale < home * 1.25)) return false;
			if (surface.all(this.#world.scale, look, view).every((key) => this.#world.tiles.has(key)))
				return false;
			const whole = surface.wider(view, home, look);
			if (!outlined(home)) return true;
			return widens({ ...whole, pattern: patternAt(this.#pattern, home) }, whole);
		};
		/** Draws the wider views that aren't there; true if there is more to do. */
		const widen = () => {
			// The nearest first; the whole world's tiles are enough for the widest.
			for (let n = 1; n < KEPT; n++) {
				const scale = view.scale / WIDER ** n;
				if (scale < view.home * 1.25) break;
				const pattern = patternAt(this.#pattern, scale);
				const to = { ...surface.wider(view, scale, look), pattern };
				// Half of the way to the next is what it has to be enough for.
				const enough = surface.wider(view, scale * Math.sqrt(WIDER), look);
				if (
					this.#pictures.some(
						(p) =>
							Math.abs(Math.log(p.view.scale / scale)) < Math.log(WIDER) / 2 &&
							surface.shows(p.view, enough, look)
					)
				)
					continue;
				return widens(to, enough);
			}
			return false;
		};
		const shown = this.#shown;
		/** Draws what is farther off, for a long pan, as far as there is memory for it. */
		const farther = () => {
			if (!rests) return false;
			for (const around of [2, 3]) {
				const keys = needed(shown, around);
				if (keys.length > mostOf(look)) return false;
				if (fill(shown, keys)) return true;
			}
			return false;
		};
		let more = true;
		if (stale()) {
			if (room()) fill(this.#world, needed(this.#world));
		} else {
			// What the picture leaves out first, on the screen and then around it; what it shows last.
			const inside = new Set(surface.inside(this.#picture!.view, look));
			const out = (keys: string[]) => keys.filter((key) => !inside.has(key));
			more =
				fill(shown, out(needed(shown))) ||
				overview() ||
				// Then the whole world, once: with that under everything, no pan or zoom comes to a gap.
				fill(this.#world, surface.all(this.#world.scale, look, view)) ||
				// Before what is around the screen: zoomed out quickly, it is all there is for the edges. Not
				// while the map is moved, which would need others all the time.
				(rests && widen()) ||
				fill(shown, out(needed(shown, 1))) ||
				widen() ||
				fill(shown, needed(shown, 1)) ||
				farther() ||
				// The outlines of the next level of detail, for when it is zoomed in on.
				!outlined(view.scale * 3);
		}

		const picture = this.#picture!;
		const still = sameView(picture.view, view);
		const whole = shown.scale === view.scale && needed(shown).every((key) => shown.tiles.has(key));
		/** One that has all of the screen: two side by side, each stretched by its own, show where they meet. */
		const alone =
			still || whole
				? undefined
				: this.#pictures
						.filter((p) => surface.shows(p.view, view, look))
						.sort((a, b) => stretch(a.view, view) - stretch(b.view, view))[0];
		const count = whole || still ? 0 : shown.tiles.size + this.#world.tiles.size;
		const of = still ? picture : whole ? shown : alone;
		const front = still ? picture : whole ? undefined : alone;
		if (front !== this.#front) {
			const from = this.#front;
			this.#fade =
				front && from && from.view.scale !== front.view.scale
					? { from, at: now - 16, takes: Math.min(FADE, this.#takes) }
					: undefined;
			this.#front = front;
		}
		const faded = this.#fade ? (now - this.#fade.at) / this.#fade.takes : 1;
		if (faded >= 1) this.#fade = undefined;
		const fading = this.#fade && { tile: this.#fade.from.tile, strength: 1 - faded };
		const drawn = this.#drawn;
		// Nothing of it has changed: all the time is for tiles.
		const same =
			drawn &&
			!this.#more &&
			!fading &&
			!drawn.fading &&
			drawn.of === of &&
			drawn.count === count &&
			drawn.picture === picture &&
			drawn.scene === look.scene &&
			sameView(drawn.view, view);
		if (!same) {
			this.#drawn = { of, count, picture, scene: look.scene, view, fading: !!fading };
			let tiles: Iterable<T>;
			if (still) tiles = [picture.tile];
			else if (whole) tiles = shown.tiles.values();
			else {
				const others = this.#pictures
					.toSorted((a, b) => stretch(b.view, view) - stretch(a.view, view))
					.map((p) => p.tile);
				const over = shown.scale === view.scale ? [picture.tile, ...shown.tiles.values()] : [];
				tiles = [
					...this.#world.tiles.values(),
					...(alone && shown.scale !== view.scale ? [alone.tile] : [...others, ...over])
				];
			}
			this.#more = !!surface.put(ctx, look, view, tiles, fading);
			names();
		}
		for (const p of this.#late)
			if (p !== this.#front && p !== this.#fade?.from) {
				surface.drop(p.tile);
				this.#late.delete(p);
			}
		ctx.canvas.dataset.settled = String((still || (whole && !stale())) && !fading && !this.#more);
		return (last.busy = more || !!fading || this.#more);
	}
}
