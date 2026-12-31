/** What scripts/data/map-coast.ts uses of clipper-lib, which has no types of its own. */
declare module 'clipper-lib' {
	type Path = { X: number; Y: number }[];
	interface Clipper {
		/** Ours (clipper.ts). */
		heights?: number[];
		tidy?: boolean;
		AddPaths(paths: Path[], type: number, closed: boolean): boolean;
		Execute(type: number, out: Path[] | PolyTree, subject: number, clip: number): boolean;
	}
	interface ClipperOffset {
		AddPaths(paths: Path[], join: number, end: number): void;
		Execute(out: Path[], delta: number): void;
	}
	interface PolyTree {
		Childs(): unknown[];
	}
	const clipper: {
		Clipper: {
			new (): Clipper;
			CleanPolygons(paths: Path[], distance: number): Path[];
			Area(path: Path): number;
		};
		ClipperOffset: new (miterLimit?: number, arcTolerance?: number) => ClipperOffset;
		PolyTree: new () => PolyTree;
		ClipType: { ctIntersection: number; ctUnion: number; ctDifference: number };
		PolyFillType: { pftEvenOdd: number; pftNonZero: number };
		PolyType: { ptSubject: number; ptClip: number };
		JoinType: { jtMiter: number; jtRound: number };
		EndType: { etClosedPolygon: number; etOpenRound: number };
	};
	export default clipper;
}
