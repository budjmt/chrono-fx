/** The globe in vectors: what is laid on it is turned with it. */
import { geoRotation } from 'd3-geo';
import type { Turn } from './turn.js';

export type Vector = [number, number, number];
export const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** A place on a globe of radius 1. */
export function vector([lon, lat]: [number, number]): Vector {
	const [l, p] = [(lon * Math.PI) / 180, (lat * Math.PI) / 180];
	return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
}

export interface Axes {
	/** Towards the viewer. */
	near: Vector;
	right: Vector;
	up: Vector;
}
/** Which ways the viewer sees a globe turned so, as directions on it. */
export function axes(turn: Turn): Axes {
	const turned = geoRotation(turn);
	const [x, y, z] = (
		[
			[0, 0],
			[90, 0],
			[0, 90]
		] as [number, number][]
	).map((at) => vector(turned(at)));
	return {
		near: [x![0], y![0], z![0]],
		right: [x![1], y![1], z![1]],
		up: [x![2], y![2], z![2]]
	};
}
