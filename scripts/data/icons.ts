/**
 * Currency pictures (docs/spec.md I1–I4): every picture of each currency for its gallery, and a primary
 * icon drawn from one sprite. The primary icon is, in order:
 *
 * 1. its issuer's current flag (flag-icons): while the currency is current, or when it is the
 *    issuer's latest currency and the issuer has no current currency of its own (DEM, FRF);
 * 2. its issuer's flag in the currency's last year, when Wikidata dates a flag statement to cover
 *    that year (P41 with start/end qualifiers; Commons, free license only) and no other currency
 *    shows the same flag;
 * 3. a banknote, then 4. a coin: CURRENCY_IMAGES (chosen for this app), else the images in the
 *    currency's Wikipedia infobox, when that article is about this currency alone; or an object
 *    (CURRENCY_IMAGES) for a unit that was never a coin or a note (a shekel weight, a gold bar);
 * 5. otherwise none: the glyph badge alone.
 *
 * The gallery holds all of them that apply, newest first (picture-year.ts). A note's or coin's two sides are
 * one picture (other-sides.json). Commons files must carry a
 * free license. All primary icons go in one WebP sprite (src/lib/assets/icons.webp), so the page
 * loads one small file instead of one request per flag, and each records its dominant colour to
 * show meanwhile.
 */
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	renameSync,
	rmSync,
	writeFileSync
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { newestFirst } from './picture-year.js';
import sharp from 'sharp';
import type {
	Currency,
	CurrencyIcon,
	CurrencyImage,
	ImageCredit
} from '../../src/lib/domain/types.js';
import {
	COMMONS_AUTHORS,
	CURRENCY_IMAGES,
	EXCLUDED_FLAG_FILES,
	EXCLUDED_INFOBOX_FILES,
	GALLERY_IMAGES,
	PICTURE_YEARS,
	OUTSIDE_FILES,
	FLAG_ERAS,
	WITHDRAWN_TERRITORIES,
	FILED_UNDER,
	type FlagEra,
	FLAG_NOT_ICON,
	NO_FLAG,
	type OutsideFile
} from './overrides.js';
import {
	commonsFiles,
	commonsThumb,
	flagStatements,
	isAttributionOnly,
	isFreeLicense,
	isNoDerivatives,
	outsideImage,
	plainWikitext,
	type FlagStatement,
	type Infobox
} from './sources/wikimedia.js';
import { FIRST_ICONS_PATH, firstIcons } from './first-icons.js';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const FLAG_ICONS = resolve(dirname(require.resolve('flag-icons/package.json')), 'flags/4x3');
const flagIconPath = (territory: string) => resolve(FLAG_ICONS, `${territory.toLowerCase()}.svg`);
/** Width in pixels of the pictures cells are drawn from: flags of the time, and photos. */
const [FLAG_WIDTH, PHOTO_WIDTH] = [240, 480];
export const SPRITE_PATH = resolve(root, 'src/lib/assets/icons.webp');
/** Copies of pictures from outside Commons, shown in the gallery in their place (OUTSIDE_FILES). */
export const PICTURES_DIR = resolve(root, 'static/pictures');
/** Longest side of those copies (D13). */
const PICTURE_SIZE = 2000;
/** Longest side of a copy of a picture used without a free license (D15). */
const RESTRICTED_SIZE = 500;

/** `fn` over `items`, at most `limit` at a time, results in the order of `items`. */
async function mapLimit<T, R>(
	items: readonly T[],
	fn: (item: T) => Promise<R>,
	limit = availableParallelism()
): Promise<R[]> {
	const out = new Array<R>(items.length);
	let next = 0;
	const worker = async () => {
		while (next < items.length) {
			const i = next++;
			out[i] = await fn(items[i]!);
		}
	};
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
	return out;
}

/**
 * Encoded copies of outside pictures, by a hash of what makes them: the source's bytes, the
 * settings and sharp's version. Encoding them takes most of a build; their sources rarely change.
 * Not under .cache/catalog, whose time of last change dates the sources (catalogRetrievalDate).
 */
const COPY_CACHE = resolve(root, '.cache/outside-copy');
/** Drawn cells, as raw RGBA, by a hash of what makes them (cellKey). */
const CELL_CACHE = resolve(root, '.cache/cells');
/** Encoded sprites, by a hash of their cells, the settings and sharp's version. */
const SPRITE_CACHE = resolve(root, '.cache/sprite');

/**
 * The picture cached at `path`, made and kept there the first time. Written under another name,
 * then renamed, so a build running beside this one never reads half a file.
 */
export async function cachedPicture(path: string, make: () => Promise<Buffer>): Promise<Buffer> {
	if (existsSync(path)) return readFileSync(path);
	const made = await make();
	mkdirSync(dirname(path), { recursive: true });
	const partial = `${path}.${process.pid}`;
	writeFileSync(partial, made);
	renameSync(partial, path);
	return made;
}

/** A picture used without a free license (D15): the icon only where no free one is, stored small. */
export const isRestricted = (file: string) => OUTSIDE_FILES[file]?.use !== undefined;

/**
 * "SPECIMEN" across a picture, as the Bank of England asks of a whole note shown flat: bold grey, at
 * 45 degrees through the centre, at least a third of the note's length and a tenth of its height.
 */
export async function overprintSpecimen(image: Buffer): Promise<Buffer> {
	const { width = 0, height = 0 } = await sharp(image).metadata();
	const size = Math.max(Math.round(height * 0.2), Math.round(width * 0.09));
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
		<text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans, Arial, sans-serif"
			font-weight="bold" font-size="${size}" fill="#6e6e6e" fill-opacity="0.9" letter-spacing="${size * 0.08}"
			transform="rotate(-45 ${width / 2} ${height / 2})">SPECIMEN</text></svg>`;
	return sharp(image)
		.composite([{ input: Buffer.from(svg) }])
		.toBuffer();
}

/**
 * The JPEG of the given size in a PDF, as stored there (a stream with the DCTDecode filter is a
 * whole JPEG file). For a picture an issuer publishes only inside a document.
 */
export function jpegInPdf(pdf: Buffer, width: number, height: number): Buffer {
	const text = pdf.toString('latin1');
	const head = /<<((?:(?!>>\s*stream)[\s\S])*?\/DCTDecode[\s\S]*?)>>\s*stream\r?\n/g;
	const found: Buffer[] = [];
	for (let m; (m = head.exec(text));) {
		const dict = m[1] ?? '';
		if (!/\/Subtype\s*\/Image/.test(dict)) continue;
		if (Number(/\/Width\s+(\d+)/.exec(dict)?.[1]) !== width) continue;
		if (Number(/\/Height\s+(\d+)/.exec(dict)?.[1]) !== height) continue;
		const start = m.index + m[0].length;
		found.push(pdf.subarray(start, text.indexOf('endstream', start)));
	}
	if (found.length !== 1)
		throw new Error(`${found.length} JPEGs of ${width}×${height} in the PDF; expected one`);
	return found[0]!;
}

/** An outside picture's image, taken out of its PDF where it is in one. */
async function outsideBytes(outside: OutsideFile): Promise<Buffer> {
	const got = /^https?:/.test(outside.image)
		? await outsideImage(outside.image)
		: readFileSync(resolve(root, outside.image));
	if (/\.svg$/i.test(outside.image)) return drawingAt(got, DRAWING_SIZE, outside.ground);
	return outside.pdfImage ? jpegInPdf(got, outside.pdfImage.width, outside.pdfImage.height) : got;
}

/** Longest side at which an outside drawing (SVG) is made a picture: its own size may be an icon's. */
const DRAWING_SIZE = 800;

/** A drawing as a PNG `size` pixels on its longer side, on `ground` with a margin if one is given. */
export async function drawingAt(svg: Buffer, size: number, ground?: string): Promise<Buffer> {
	const { width = size, height = size } = await sharp(svg).metadata();
	const drawn = sharp(svg, { density: Math.ceil((72 * size) / Math.max(width, height)) }).resize(
		size,
		size,
		{ fit: 'inside' }
	);
	if (!ground) return drawn.png().toBuffer();
	const margin = Math.round(size * 0.15);
	return drawn
		.extend({ top: margin, bottom: margin, left: margin, right: margin, background: ground })
		.flatten({ background: ground })
		.png()
		.toBuffer();
}

/** A picture `width` pixels wide: a Commons file, or one from outside Commons (OUTSIDE_FILES). */
async function pictureAt(file: string, width: number): Promise<Buffer> {
	const outside = OUTSIDE_FILES[file];
	if (!outside) return commonsThumb(file, width);
	return sharp(await outsideBytes(outside))
		.resize({ width, withoutEnlargement: true })
		.png()
		.toBuffer();
}

/** A picture whose license allows no derivatives: shown whole, never cropped or masked (D13). */
const mustStayWhole = (file: string) => {
	const outside = OUTSIDE_FILES[file];
	return outside !== undefined && isNoDerivatives(outside.license);
};

/** The name of the stored copy of an outside picture: its key, in plain letters and digits. */
export const localName = (file: string) =>
	`${file
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')}.webp`;

/** Cell size: 2× the largest icon drawn (40 × 30 CSS px on a card). */
export const CELL: [number, number] = [80, 60];
const COLUMNS = 16;
/** Pixels of each cell's edge repeated around it (see buildIcons). */
const GUTTER = 2;
/** Near-lossless WebP preprocessing level: 100 is lossless, lower is smaller. */
const SPRITE_QUALITY = Number(process.env.SPRITE_QUALITY ?? 60);

export const hasCurrentFlag = (territory: string) =>
	existsSync(resolve(FLAG_ICONS, `${territory.toLowerCase()}.svg`));

/**
 * The part of a picture to draw: one half, or a box (fractions of its width and height) around one
 * object among several.
 */
export type Crop = 'left' | 'top' | { x: number; y: number; width: number; height: number };

export type Plan =
	| { kind: 'flag'; territory: string; alt: string }
	| {
			kind: 'era-flag';
			file: string;
			alt: string;
			current?: string;
			/** The cited source dating it (FLAG_ERAS), when not Wikidata. */
			dated?: { citation: string; url: string };
	  }
	| {
			kind: 'coin' | 'note' | 'object';
			file: string;
			crop?: Crop;
			/** A single coin photographed on its own: masked to a circle. */
			round?: boolean;
			/** false: the crop as given, without looking for the first object in it. */
			trim?: boolean;
			/** A drawing: its colours are kept (CuratedPicture). */
			drawing?: true;
			/** false: never the icon (CuratedPicture). */
			icon?: false;
			alt: string;
			infobox?: boolean;
			/** Face value in the currency's main unit (0.5 for 50 cents), when known. */
			value?: number;
			/** Found on Commons for this app (currency-pictures.json): left out unless freely licensed. */
			found?: boolean;
	  };

/** Banknotes and coins found on Commons, one per denomination (scripts/data/currency-pictures.json). */
export interface FoundPicture {
	file: string;
	/** Face value in the main unit. */
	value: number;
	/** As written: "50 cêntimos", "1,000 kwanzas". */
	label: string;
	year?: number;
}
const FOUND: Record<string, { notes: FoundPicture[]; coins: FoundPicture[] }> = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'currency-pictures.json'), 'utf8')
);

/** A pictured note or coin whose back a source says is blank (scripts/data/blank-backs.json). */
export interface BlankBack {
	/** The source's own words. */
	quote: string;
	source: string;
	url: string;
	/** The caption's words, where "The back is blank." isn't exact (two coins in one picture). */
	text?: string;
}
export const BLANK_BACKS: Record<string, BlankBack> = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'blank-backs.json'), 'utf8')
);

/**
 * The other side of a pictured note or coin, by the picture's file name (scripts/data/other-sides.json):
 * the two are one picture in the gallery, side by side. The side named first is the one that can be the icon.
 */
export const OTHER_SIDES: Record<string, { file: string; alt?: string }> = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'other-sides.json'), 'utf8')
);
const otherSideOf = (p: Plan) => ('file' in p ? OTHER_SIDES[p.file] : undefined);

/** A gallery picture's caption, saying that the back is blank where a source does. */
export function captionOf(alt: string, file?: string): string {
	const blank = file === undefined ? undefined : BLANK_BACKS[file];
	return blank ? `${alt.replace(/\.$/, '')}. ${blank.text ?? 'The back is blank.'}` : alt;
}

/** Not marked `icon: false` (CuratedPicture), which keeps a picture to the gallery. */
const mayBeIcon = (p: Plan) => !('icon' in p && p.icon === false);

/** The lowest whole denomination ($1, ¥1,000), else the lowest: a currency's typical picture. */
export function typical(list: Plan[]): Plan | undefined {
	const valueOf = (p: Plan) => ('value' in p ? p.value : undefined);
	const known = list.filter((p) => valueOf(p) !== undefined);
	const whole = known.filter((p) => valueOf(p)! >= 1 && Number.isInteger(valueOf(p)));
	const by = (a: Plan, b: Plan) => valueOf(a)! - valueOf(b)!;
	return whole.toSorted(by)[0] ?? known.toSorted(by)[0] ?? list[0];
}

/** The flag statement in force in `year` among `statements`, latest start first. */
export function flagIn(statements: FlagStatement[], year: number): FlagStatement | undefined {
	return statements
		.filter(
			(s) =>
				s.rank !== 'deprecated' &&
				s.start !== undefined &&
				s.start <= year &&
				(s.end === undefined || year <= s.end) &&
				!EXCLUDED_FLAG_FILES.has(s.file)
		)
		.sort((a, b) => b.start! - a.start!)[0];
}

const datedBy = (e: { cite: { citation: string; url: string } }) => ({
	citation: e.cite.citation,
	url: e.cite.url
});
const eraAlt = (e: { of: string; from: number; to?: number; alt?: string }) =>
	e.alt ??
	`Flag of ${e.of}, ${e.to === undefined ? `since ${e.from}` : e.to === e.from ? e.from : `${e.from}–${e.to}`}`;

const eraPlan = (e: FlagEra): Plan => ({
	kind: 'era-flag',
	file: e.file,
	alt: eraAlt(e),
	dated: datedBy(e),
	...(e.current ? { current: e.current } : {})
});

/**
 * The flag in force for the longest part of `from`–`to` (a currency's years): the one most of
 * its life was spent under, rather than one adopted in its last year (the afghani, 1927–2002,
 * gets the 1930s–70s flag, not 2002's). Ties go to the later flag.
 */
export function flagOver(
	statements: FlagStatement[],
	from: number,
	to: number
): FlagStatement | undefined {
	const overlap = (s: FlagStatement) => Math.min(to, s.end ?? to) - Math.max(from, s.start!) + 1;
	return statements
		.filter(
			(s) =>
				s.rank !== 'deprecated' &&
				s.start !== undefined &&
				!EXCLUDED_FLAG_FILES.has(s.file) &&
				overlap(s) > 0
		)
		.sort((a, b) => overlap(b) - overlap(a) || b.start! - a.start!)[0];
}

const years = (s: FlagStatement) =>
	s.end === undefined
		? `since ${s.start}`
		: s.end === s.start
			? `${s.start}`
			: `${s.start}–${s.end}`;

/**
 * The same picture, whatever its source: an undated-end Wikidata flag of a territory is the flag
 * flag-icons draws for it today.
 */
export const pictureKey = (p: Plan) =>
	p.kind === 'flag'
		? `flag:${p.territory}`
		: p.kind === 'era-flag' && p.current
			? `flag:${p.current}`
			: `${p.kind}:${p.file}`;

/** The banknote and coin images in an {{Infobox currency}} (image_1, image_title_1, …). */
export function infoboxImages(
	box: Infobox,
	/** The currency's name, for titles that don't say which currency ("Banknotes"). */
	name: string
): { kind: 'coin' | 'note'; file: string; alt: string }[] {
	const out: { kind: 'coin' | 'note'; file: string; alt: string }[] = [];
	for (let n = 1; n <= 6; n++) {
		const file = plainWikitext(box[`image_${n}`] ?? '')
			.replace(/^(File|Image):/i, '')
			.trim();
		if (!/\.(jpe?g|png|svg|gif|webp|tiff?)$/i.test(file) || EXCLUDED_INFOBOX_FILES.has(file))
			continue;
		const title = plainWikitext(box[`image_title_${n}`] ?? '').replace(/^[\s\p{P}]+/u, '');
		const COIN = /coin|münze|moneda|pièce/i;
		const NOTE = /note|bill|paper|schein|billete|billet|cédula|banknot/i;
		// A title naming both ("Current coins and banknotes") leaves it to the file name.
		const kindOf = (t: string) => (COIN.test(t) ? 'coin' : NOTE.test(t) ? 'note' : undefined);
		const kind =
			COIN.test(title) && NOTE.test(title)
				? (kindOf(file) ?? undefined)
				: kindOf(`${title} ${file}`);
		if (!kind) continue;
		const generic = !title || /^((bank)?notes?|coins?)$/i.test(title);
		out.push({
			kind,
			file,
			alt: generic ? `${name} ${kind === 'coin' ? 'coins' : 'banknote'}` : title
		});
	}
	return out;
}

export interface Pictures {
	/** Every picture of the currency, the primary first; empty when it has none. */
	all: Plan[];
	/** The primary icon (see the module comment). */
	primary?: Plan;
}

/** Each currency's pictures (see the module comment). */
export function choosePictures(
	currencies: Currency[],
	nameOf: (territory: string) => string,
	statements: FlagStatement[],
	/** Each currency's Wikipedia infobox, when its article is about it alone. */
	boxes: Map<string, Infobox>
): Map<string, Pictures> {
	const byCode = new Map<string, FlagStatement[]>();
	for (const s of statements) byCode.set(s.code, [...(byCode.get(s.code) ?? []), s]);

	const CODE_NAMES_ISSUER = new Set(['X-RUE', 'X-SUB', 'X-SUL']);
	// The issuer named by the ISO code (JPY → JP), or a pre-ISO currency's only issuer.
	// None for a currency only filed under a later country (FILED_UNDER): not its flag.
	const issuerOf = (c: Currency) =>
		FILED_UNDER[c.id]
			? undefined
			: (c.issuers.find((t) => t === c.id.slice(0, 2)) ??
				// Currencies whose code names their country, listed with the other countries that used
				// them for the country filter (Finland and Poland used the rouble; the Baltic states the
				// Soviet one): the country in the code keeps them their flags.
				(CODE_NAMES_ISSUER.has(c.id) ? c.issuers.find((t) => t === c.id.slice(2, 4)) : undefined) ??
				(c.id.startsWith('X-') && c.issuers.length === 1 ? c.issuers[0] : undefined));
	const byIssuer = new Map<string, Currency[]>();
	for (const c of currencies) {
		const t = issuerOf(c);
		if (t) byIssuer.set(t, [...(byIssuer.get(t) ?? []), c]);
	}
	/** The issuer's latest currency, when none of its own is current (DEM for Germany). */
	const lastOf = (t: string) => {
		const list = byIssuer.get(t) ?? [];
		if (list.some((c) => c.validTo === undefined)) return undefined;
		return list.toSorted((a, b) => b.validTo! - a.validTo! || a.id.localeCompare(b.id))[0];
	};

	const flags = new Map<string, { current?: Plan; era?: Plan }>();
	for (const c of currencies) {
		const issuer = issuerOf(c);
		// Still its country's currency for the issuer's last one (lastOf), but without its flag.
		if (!issuer || NO_FLAG[c.id]) continue;
		const entry: { current?: Plan; era?: Plan } = {};
		if ((c.validTo === undefined || lastOf(issuer) === c) && hasCurrentFlag(issuer))
			entry.current = { kind: 'flag', territory: issuer, alt: `Flag of ${nameOf(issuer)}` };
		const curatedEras = FLAG_ERAS[c.id];
		if (curatedEras && c.validTo !== undefined) {
			const to = c.validTo;
			const from = c.validFrom ?? to;
			const span = (e: (typeof curatedEras)[number]) =>
				Math.min(to, e.to ?? to) - Math.max(from, e.from) + 1;
			const last = curatedEras.toSorted((a, b) => span(b) - span(a) || b.from - a.from)[0]!;
			entry.era = eraPlan(last);
		} else if (c.validTo !== undefined) {
			// A withdrawn code's flags are those of the item named for it; a current code's, those
			// of the one item that carries it (several would be ambiguous).
			const pinned = WITHDRAWN_TERRITORIES[issuer]?.item;
			const candidates = (byCode.get(issuer) ?? []).filter((s) => !pinned || s.item === pinned);
			const flag =
				new Set(candidates.map((s) => s.item)).size === 1
					? flagOver(candidates, c.validFrom ?? c.validTo, c.validTo)
					: undefined;
			if (flag)
				entry.era = {
					kind: 'era-flag',
					file: flag.file,
					alt: `Flag of ${nameOf(issuer)}, ${years(flag)}`,
					...(flag.end === undefined && !pinned ? { current: issuer } : {})
				};
		}
		flags.set(c.id, entry);
	}
	// How many currencies show each flag.
	const users = new Map<string, number>();
	for (const { current, era } of flags.values())
		for (const key of new Set([current, era].filter((p) => !!p).map(pictureKey)))
			users.set(key, (users.get(key) ?? 0) + 1);

	const out = new Map<string, Pictures>();
	for (const c of currencies) {
		const { current, era } = flags.get(c.id) ?? {};
		const curated = CURRENCY_IMAGES[c.id];
		const found = FOUND[c.id] ?? { notes: [], coins: [] };
		const foundPlan = (kind: 'note' | 'coin', f: FoundPicture): Plan => ({
			kind,
			file: f.file,
			round: kind === 'coin',
			value: f.value,
			found: true,
			alt: `${f.label} ${kind === 'coin' ? 'coin' : 'banknote'}${f.year ? `, ${f.year}` : ''}${f.file.startsWith('AMC austria') ? ', issued by the Allied Military' : ''}`
		});
		const listed: Plan[] = [
			...(curated
				? [
						{
							kind: curated.shape,
							file: curated.file,
							crop: curated.crop,
							round: curated.round ?? curated.shape === 'coin',
							trim: curated.trim,
							drawing: curated.drawing,
							alt: curated.alt
						}
					]
				: []),
			...(GALLERY_IMAGES[c.id] ?? []).map((g): Plan => ({
				kind: g.shape,
				file: g.file,
				crop: g.crop,
				round: g.round ?? g.shape === 'coin',
				trim: g.trim,
				icon: g.icon,
				alt: g.alt
			})),
			...infoboxImages(boxes.get(c.id) ?? {}, c.name).map((i) => ({ ...i, infobox: true })),
			...found.notes.map((f) => foundPlan('note', f)),
			...found.coins.map((f) => foundPlan('coin', f))
		];
		// A picture shown beside another of the same note or coin isn't one of its own.
		const others = new Set(listed.map((p) => otherSideOf(p)?.file));
		const objects = listed.filter((p) => !('file' in p && others.has(p.file)));
		// Denominations in ascending order; the curated picture, chosen for this app, leads.
		const byValue = (list: Plan[]) =>
			list.toSorted(
				(a, b) => ('value' in a ? (a.value ?? -1) : -1) - ('value' in b ? (b.value ?? -1) : -1)
			);
		const notes = byValue(objects.filter((p) => p.kind === 'note'));
		const coins = byValue(objects.filter((p) => p.kind === 'coin'));
		const things = objects.filter((p) => p.kind === 'object');
		const lead = (list: Plan[]) =>
			list.find((p) => p === objects[0] && curated) ??
			typical(list.filter((p) => 'found' in p && p.found)) ??
			list.find(mayBeIcon);
		const eras = (FLAG_ERAS[c.id] ?? [])
			.filter(
				(e) => e.from <= (c.validTo ?? Infinity) && (e.to ?? Infinity) >= (c.validFrom ?? -Infinity)
			)
			.map(eraPlan);
		const uniqueEra =
			era && users.get(pictureKey(era)) === 1 && !FLAG_NOT_ICON.has(c.id) ? era : undefined;
		const chosen = curated && [...notes, ...coins, ...things].find((p) => p === objects[0]);
		const primary = current ?? uniqueEra ?? chosen ?? lead(notes) ?? lead(coins);
		const all: Plan[] = [];
		const seen = new Set<string>();
		for (const p of [primary, current, era, ...eras, ...notes, ...coins, ...things]) {
			if (!p || seen.has(pictureKey(p))) continue;
			seen.add(pictureKey(p));
			all.push(p);
		}
		out.set(c.id, { all, ...(primary ? { primary } : {}) });
	}
	return out;
}

export interface Box {
	left: number;
	top: number;
	width: number;
	height: number;
}

/**
 * Where the first object in a photo is, past the plain background around it: the obverse of a
 * coin shown beside its reverse, the front of a banknote shown above its back (as Commons files
 * of both sides often are). Objects are told apart by the background between them: columns, then
 * rows, with no more than a speck of anything else; the first is kept (left, then top), and so on
 * until it stands alone. `pixels` are raw, `channels` per pixel.
 */
export function objectBox(
	pixels: Uint8Array,
	width: number,
	height: number,
	channels: number
): Box {
	const at = (x: number, y: number) => (y * width + x) * channels;
	// The background: transparent, or the colour most of the picture's edge has.
	const edge: number[] = [];
	for (let x = 0; x < width; x++) edge.push(at(x, 0), at(x, height - 1));
	for (let y = 0; y < height; y++) edge.push(at(0, y), at(width - 1, y));
	const alpha = channels === 4;
	const clearEdge = alpha && edge.filter((i) => pixels[i + 3]! < 128).length > edge.length / 2;
	const median = (c: number) => {
		const v = edge.map((i) => pixels[i + c]!).sort((a, b) => a - b);
		return v[v.length >> 1]!;
	};
	const [r, g, b] = [median(0), median(1), median(2)];
	const ink = new Uint8Array(width * height);
	// Plain arithmetic, with no arrays made: this runs for every pixel of every picture.
	for (let k = 0, i = 0; k < ink.length; k++, i += channels) {
		if (alpha && pixels[i + 3]! < 128) continue;
		if (
			clearEdge ||
			Math.abs(pixels[i]! - r) > 40 ||
			Math.abs(pixels[i + 1]! - g) > 40 ||
			Math.abs(pixels[i + 2]! - b) > 40
		)
			ink[k] = 1;
	}

	let box: Box = { left: 0, top: 0, width, height };
	/**
	 * The lines (columns or rows) of the first object within `box`: the first of two or more
	 * large runs of lines with something on them, parted by background; otherwise (one object,
	 * perhaps with paler bands across it) all of them.
	 */
	const first = (across: boolean): [number, number] | undefined => {
		const [from, to] = across ? [box.left, box.left + box.width] : [box.top, box.top + box.height];
		const [a, b] = across ? [box.top, box.top + box.height] : [box.left, box.left + box.width];
		const span = to - from;
		const has: boolean[] = [];
		for (let k = from; k < to; k++) {
			let n = 0;
			for (let j = a; j < b; j++) n += ink[across ? j * width + k : k * width + j]!;
			// A speck, a shadow's tail or a scanner's line doesn't join two objects.
			has.push(n > (b - a) * 0.04);
		}
		const runs: [number, number][] = [];
		for (let k = 0; k < span; k++) {
			if (!has[k]) continue;
			const last = runs.at(-1);
			if (last && last[1] === k) last[1] = k + 1;
			else runs.push([k, k + 1]);
		}
		if (!runs.length) return undefined;
		// Each side of a coin or note is a good part of the picture; a narrower run is part of one
		// (a pale note's printed panel) or beside it (a date stamp, a ruler's mark).
		const large = runs.filter(([s, e]) => e - s >= span * 0.25);
		const [s, e] = large.length >= 2 ? large[0]! : [runs[0]![0], runs.at(-1)![1]];
		return [s + from, e + from];
	};
	for (let pass = 0; pass < 6; pass++) {
		const before = JSON.stringify(box);
		for (const across of [true, false]) {
			const r = first(across);
			if (!r) continue;
			box = across
				? { ...box, left: r[0], width: r[1] - r[0] }
				: { ...box, top: r[0], height: r[1] - r[0] };
		}
		if (JSON.stringify(box) === before) break;
	}
	return box;
}

/**
 * A photograph shrunk to a cell loses its edges and contrast: the stamp of a coin or a note's
 * lettering turns to mush. Sharpen it a little and lift its contrast and colour, so it reads at
 * icon size. Flags, drawn in flat colour, are left as they are.
 */
async function crisp(raw: Buffer): Promise<Buffer> {
	const [W, H] = CELL;
	return sharp(raw, { raw: { width: W, height: H, channels: 4 } })
		.sharpen({ sigma: CRISP.sigma })
		.modulate({ saturation: CRISP.saturation })
		.linear(
			[CRISP.contrast, CRISP.contrast, CRISP.contrast, 1],
			[CRISP.offset, CRISP.offset, CRISP.offset, 0]
		)
		.raw()
		.toBuffer();
}
/** Chosen by eye against the unsharpened cells, at the card's size and twice it. */
const CRISP = { sigma: 1, saturation: 1.2, contrast: 1.15, offset: -18 };

/** One sprite cell for `p`, as raw RGBA. */
async function render(p: Plan): Promise<Buffer> {
	return cachedPicture(resolve(CELL_CACHE, `${await cellKey(p)}.raw`), async () => {
		const raw = await draw(p);
		return p.kind === 'flag' || p.kind === 'era-flag' || p.drawing ? raw : crisp(raw);
	});
}

/** The flag-icons file `p` is drawn from, if it is: a current flag, or a flag of the time still in use. */
const flagIconOf = (p: Plan): string | undefined =>
	p.kind === 'flag'
		? p.territory
		: p.kind === 'era-flag' && p.current && hasCurrentFlag(p.current)
			? p.current
			: undefined;

/**
 * A hash of what makes a cell: the picture's bytes, how the plan has it cut, the settings, sharp's
 * version, and the functions that draw it, so a change to any of them draws it again.
 */
async function cellKey(p: Plan): Promise<string> {
	const flag = flagIconOf(p);
	let source: Buffer;
	if (flag) source = readFileSync(flagIconPath(flag));
	else {
		const { file } = p as Extract<Plan, { file: string }>;
		const outside = OUTSIDE_FILES[file];
		source = outside
			? await outsideBytes(outside)
			: await commonsThumb(file, p.kind === 'era-flag' ? FLAG_WIDTH : PHOTO_WIDTH);
	}
	const cut = {
		kind: flag ? 'flag' : p.kind,
		...('crop' in p ? { crop: p.crop } : {}),
		...('round' in p ? { round: p.round } : {}),
		...('trim' in p ? { trim: p.trim } : {}),
		...('drawing' in p && p.drawing ? { drawing: true } : {}),
		whole: 'file' in p && mustStayWhole(p.file)
	};
	const code = [draw, pictureAt, objectBox, crisp].map(String);
	return createHash('sha256')
		.update(
			JSON.stringify({ cut, CELL, CRISP, FLAG_WIDTH, PHOTO_WIDTH, sharp: sharp.versions, code })
		)
		.update(source)
		.digest('hex');
}

async function draw(p: Plan): Promise<Buffer> {
	const [W, H] = CELL;
	const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
	if (p.kind === 'flag') {
		return sharp(flagIconPath(p.territory), { density: 300 })
			.resize(W, H, { fit: 'cover' })
			.ensureAlpha()
			.raw()
			.toBuffer();
	}
	// A flag of the time that is still in use shares its cell with the current flag (pictureKey),
	// so it is drawn the same way, or whichever came first would decide both: BOB showed BOL's
	// state flag with the coat of arms.
	const current = flagIconOf(p);
	if (current) return draw({ kind: 'flag', territory: current, alt: p.alt });
	if (p.kind === 'era-flag') {
		return sharp(await pictureAt(p.file, FLAG_WIDTH))
			.resize(W, H, { fit: 'cover' })
			.ensureAlpha()
			.raw()
			.toBuffer();
	}
	let img = sharp(await pictureAt(p.file, PHOTO_WIDTH));
	if (mustStayWhole(p.file))
		return img
			.resize(W, H, { fit: 'contain', background: transparent })
			.ensureAlpha()
			.raw()
			.toBuffer();
	const { width = 0, height = 0 } = await img.metadata();
	if (p.crop === 'left')
		img = sharp(
			await img.extract({ left: 0, top: 0, width: Math.floor(width / 2), height }).toBuffer()
		);
	if (p.crop === 'top')
		img = sharp(
			await img.extract({ left: 0, top: 0, width, height: Math.floor(height / 2) }).toBuffer()
		);
	if (typeof p.crop === 'object')
		img = sharp(
			await img
				.extract({
					left: Math.round(p.crop.x * width),
					top: Math.round(p.crop.y * height),
					width: Math.round(p.crop.width * width),
					height: Math.round(p.crop.height * height)
				})
				.toBuffer()
		);
	// The first object alone (one side of a coin or note), without the background around it.
	const flat = await img.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	let box =
		p.trim === false
			? { left: 0, top: 0, width: flat.info.width, height: flat.info.height }
			: objectBox(flat.data, flat.info.width, flat.info.height, 4);
	// Two coins touching, with no background between them: one half.
	if (p.round && box.width > box.height * 1.7) box = { ...box, width: Math.round(box.width / 2) };
	if (p.round && box.height > box.width * 1.7) box = { ...box, height: Math.round(box.height / 2) };
	const trimmed = sharp(await img.extract(box).toBuffer());
	// Round when it is one coin, alone and about as wide as tall; a circle would cut anything else.
	const square = box.width / box.height;
	if (p.kind !== 'coin' || square < 0.85 || square > 1.18) {
		return trimmed
			.resize(W, H, { fit: 'contain', background: transparent })
			.ensureAlpha()
			.raw()
			.toBuffer();
	}
	// A coin: square, masked to a circle, centred in the cell.
	const d = H;
	const circle = Buffer.from(
		`<svg width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}"/></svg>`
	);
	const coin = await trimmed
		.resize(d, d, { fit: 'cover' })
		.ensureAlpha()
		.composite([{ input: circle, blend: 'dest-in' }])
		.png()
		.toBuffer();
	return sharp({ create: { width: W, height: H, channels: 4, background: transparent } })
		.composite([{ input: coin, left: (W - d) / 2, top: 0 }])
		.raw()
		.toBuffer();
}

/** The most common opaque colour of a cell, for the loading placeholder. */
function dominant(raw: Buffer): string {
	const [W, H] = CELL;
	let r = 0,
		g = 0,
		b = 0,
		n = 0;
	for (let i = 0; i < W * H * 4; i += 4) {
		if (raw[i + 3]! < 128) continue;
		r += raw[i]!;
		g += raw[i + 1]!;
		b += raw[i + 2]!;
		n++;
	}
	const hex = (v: number) =>
		Math.round(v / Math.max(n, 1))
			.toString(16)
			.padStart(2, '0');
	return `#${hex(r)}${hex(g)}${hex(b)}`;
}

/** Whether a file's license lets it be shown (D13): an attribution-only one needs its holder's name. */
export const mayShow = (file: string, license: string) =>
	isFreeLicense(license) || (isAttributionOnly(license) && COMMONS_AUTHORS[file] !== undefined);

export interface IconResult {
	icons: Map<string, CurrencyIcon>;
	images: Map<string, CurrencyImage[]>;
	credits: ImageCredit[];
	sprite: { cell: [number, number]; columns: number; count: number; gutter: number };
}

/** Choose every currency's pictures, render the sprite to src/lib/assets/icons.webp. */
export async function buildIcons(
	currencies: Currency[],
	nameOf: (territory: string) => string,
	boxes: Map<string, Infobox>
): Promise<IconResult> {
	const pictures = choosePictures(currencies, nameOf, await flagStatements(), boxes);

	// Commons files must carry a free license (I4); record who made them. A curated file that
	// doesn't is an error; any other is left out.
	const filesOf = (digital: boolean) =>
		currencies
			.filter((c) => (c.kind === 'digital') === digital)
			.flatMap((c) => pictures.get(c.id)!.all.flatMap((x) => ('file' in x ? [x.file] : [])))
			.filter((f) => !OUTSIDE_FILES[f]);
	// Commons is asked in groups of files, each answer cached: the digital assets' in groups of their
	// own, so that the currencies' stay as they were.
	// The other sides are a group of their own, for the same reason.
	const otherFiles = currencies
		.flatMap((c) => pictures.get(c.id)!.all.flatMap((p) => otherSideOf(p)?.file ?? []))
		.filter((f) => !OUTSIDE_FILES[f]);
	const info = new Map([
		...(await commonsFiles(filesOf(false))),
		...(await commonsFiles(filesOf(true))),
		...(await commonsFiles([...new Set(otherFiles)]))
	]);
	for (const [file, o] of Object.entries(OUTSIDE_FILES))
		info.set(file, { file, url: o.page, license: o.license, licenseUrl: o.licenseUrl });
	const credits: ImageCredit[] = [];
	const creditOf = new Map<string, number>();
	const usable = (id: string, p: Plan) => {
		if (!('file' in p)) return true;
		const f = info.get(p.file);
		if (!f || (!mayShow(p.file, f.license) && !isRestricted(p.file))) {
			if (p.kind !== 'era-flag' && !('infobox' in p && p.infobox) && !('found' in p && p.found))
				throw new Error(`${id}: ${p.file} is ${f ? `licensed ${f.license}` : 'not on Commons'}`);
			return false;
		}
		if (mustStayWhole(p.file) && 'crop' in p && p.crop)
			throw new Error(`${id}: ${p.file} is licensed ${f.license}, so it can't be cropped`);
		if (!creditOf.has(p.file)) {
			creditOf.set(p.file, credits.length);
			const outside = OUTSIDE_FILES[p.file];
			credits.push({
				file: f.file,
				url: f.url,
				license: f.license,
				...(f.licenseUrl ? { licenseUrl: f.licenseUrl } : {}),
				...(isAttributionOnly(f.license)
					? {
							author: COMMONS_AUTHORS[p.file],
							licenseUrl: 'https://commons.wikimedia.org/wiki/Template:Attribution'
						}
					: {}),
				...(outside ? { author: outside.author, via: outside.via, local: localName(p.file) } : {})
			});
		}
		return true;
	};
	/** The other side's part of the picture's entry; an error if it may not be shown (`usable`). */
	const otherSide = (id: string, p: Plan): Pick<CurrencyImage, 'other'> => {
		const other = otherSideOf(p);
		if (!other || p.kind === 'flag' || p.kind === 'era-flag') return {};
		usable(id, { kind: p.kind, file: other.file, alt: other.alt ?? '' });
		return {
			other: { credit: creditOf.get(other.file)!, ...(other.alt ? { alt: other.alt } : {}) }
		};
	};
	const image = (p: Plan): CurrencyImage => ({
		kind: p.kind,
		alt: captionOf(p.alt, 'file' in p ? p.file : undefined),
		...('file' in p ? { credit: creditOf.get(p.file)! } : {}),
		...(p.kind === 'flag' ? { flag: p.territory.toLowerCase() } : {}),
		...('infobox' in p && p.infobox ? { infobox: true } : {}),
		...(p.kind === 'era-flag' && p.dated ? { dated: p.dated } : {})
	});

	// Without its primary picture (no free license), a currency falls back to the next choice.
	const primaries = new Map<string, Plan>();
	const images = new Map<string, CurrencyImage[]>();
	const byId = new Map(currencies.map((c) => [c.id, c]));
	const THIS_YEAR = new Date().getUTCFullYear();
	for (const [id, p] of pictures) {
		const ok = p.all.filter((x) => usable(id, x));
		// A freely licensed picture is the icon where there is one; one used without a free license
		// (D15) only where there is none.
		const free = ok.filter((x) => !('file' in x && isRestricted(x.file)));
		const pick = (all: Plan[]) => {
			const list = all.filter(mayBeIcon);
			return (
				typical(list.filter((x) => x.kind === 'note')) ??
				typical(list.filter((x) => x.kind === 'coin')) ??
				list.find((x) => x.kind === 'object')
			);
		};
		const primary =
			p.primary && free.includes(p.primary)
				? p.primary
				: (pick(free) ?? (p.primary && ok.includes(p.primary) ? p.primary : pick(ok)));
		if (primary) primaries.set(id, primary);
		const ordered = primary ? [primary, ...ok.filter((x) => x !== primary)] : ok;
		const c = byId.get(id)!;
		// A current currency's pictures run to this year.
		const span = { from: c.validFrom ?? THIS_YEAR, to: c.validTo ?? THIS_YEAR };
		const sorted = newestFirst(ordered, span, (x) =>
			'file' in x ? PICTURE_YEARS[x.file] : undefined
		);
		if (sorted.length)
			images.set(
				id,
				sorted.map((p) => ({ ...image(p), ...otherSide(id, p) }))
			);
	}

	// One cell per distinct picture (EUR and XEU's flags, or two currencies' shared coin).
	const [W, H] = CELL;
	const cells = new Map<string, { index: number; raw: Buffer; color: string }>();
	const icons = new Map<string, CurrencyIcon>();
	const ordered = [...primaries].sort(([a], [b]) => a.localeCompare(b));
	// Each distinct picture once, numbered in the order of the currencies that show it.
	const firsts = new Map<string, Plan>();
	for (const [, p] of ordered) if (!firsts.has(pictureKey(p))) firsts.set(pictureKey(p), p);
	const rendered = await mapLimit([...firsts.values()], render);
	[...firsts.keys()].forEach((key, index) => {
		const raw = rendered[index]!;
		cells.set(key, { index, raw, color: dominant(raw) });
	});
	for (const [id, p] of ordered) {
		const cell = cells.get(pictureKey(p))!;
		const { credit, flag } = image(p);
		icons.set(id, {
			kind: p.kind,
			cell: cell.index,
			color: cell.color,
			alt: p.alt,
			...(credit !== undefined ? { credit } : {}),
			...(flag ? { flag } : {})
		});
	}

	const count = cells.size;
	const rows = Math.ceil(count / COLUMNS);
	// Each cell sits in a gutter of its own edge pixels: drawn scaled down, a cell samples a
	// little past its edges, which would otherwise pick up its neighbours (a dark line along a
	// flag's top).
	const G = GUTTER;
	const [PW, PH] = [W + 2 * G, H + 2 * G];
	const placed = await Promise.all(
		[...cells.values()].map(async (c) => ({
			input: await sharp(c.raw, { raw: { width: W, height: H, channels: 4 } })
				.extend({ top: G, bottom: G, left: G, right: G, extendWith: 'copy' })
				.raw()
				.toBuffer(),
			raw: { width: PW, height: PH, channels: 4 as const },
			left: (c.index % COLUMNS) * PW,
			top: Math.floor(c.index / COLUMNS) * PH
		}))
	);
	const canvas = {
		width: COLUMNS * PW,
		height: rows * PH,
		channels: 4 as const,
		background: { r: 0, g: 0, b: 0, alpha: 0 }
	};
	// Near-lossless: flags' flat colours and fine patterns stay crisp, without lossy
	// compression's blocks and fringes, at a fraction of fully lossless size.
	const encoding = { nearLossless: true, quality: SPRITE_QUALITY, effort: 6 };
	// Encoding takes one thread several seconds, so it is done only when a cell has changed.
	const hash = createHash('sha256').update(
		JSON.stringify({ canvas, encoding, cell: [PW, PH], sharp: sharp.versions })
	);
	for (const p of placed) hash.update(p.input);
	const sprite = await cachedPicture(resolve(SPRITE_CACHE, `${hash.digest('hex')}.webp`), () =>
		sharp({ create: canvas }).composite(placed).webp(encoding).toBuffer()
	);
	mkdirSync(dirname(SPRITE_PATH), { recursive: true });
	const old = existsSync(SPRITE_PATH) ? readFileSync(SPRITE_PATH) : undefined;
	if (!old?.equals(sprite)) writeFileSync(SPRITE_PATH, sprite);
	const layout = { cell: CELL, columns: COLUMNS, count, gutter: G };
	const first = await firstIcons(sprite, layout, (id) => icons.get(id));
	const oldFirst = existsSync(FIRST_ICONS_PATH) ? readFileSync(FIRST_ICONS_PATH) : undefined;
	if (!oldFirst?.equals(first)) writeFileSync(FIRST_ICONS_PATH, first);

	// The gallery's copies of pictures from outside Commons; any no longer used are removed.
	mkdirSync(PICTURES_DIR, { recursive: true });
	const kept = new Set<string>();
	const copies = credits.flatMap((c) => {
		const outside = OUTSIDE_FILES[c.file];
		return c.local && outside ? [{ local: c.local, outside }] : [];
	});
	await mapLimit(copies, async ({ local, outside }) => {
		kept.add(local);
		const size = outside.use ? RESTRICTED_SIZE : PICTURE_SIZE;
		const source = await outsideBytes(outside);
		const settings = { size, specimen: !!outside.use?.specimen, quality: 82, effort: 6 };
		const key = createHash('sha256')
			.update(
				JSON.stringify({ ...settings, sharp: sharp.versions, overprint: `${overprintSpecimen}` })
			)
			.update(source)
			.digest('hex');
		const copy = await cachedPicture(resolve(COPY_CACHE, `${key}.webp`), async () => {
			const resized = await sharp(source)
				.resize(size, size, { fit: 'inside', withoutEnlargement: true })
				.png()
				.toBuffer();
			return sharp(settings.specimen ? await overprintSpecimen(resized) : resized)
				.webp({ quality: settings.quality, effort: settings.effort })
				.toBuffer();
		});
		const path = resolve(PICTURES_DIR, local);
		if (!(existsSync(path) && readFileSync(path).equals(copy))) writeFileSync(path, copy);
	});
	for (const f of readdirSync(PICTURES_DIR))
		if (f.endsWith('.webp') && !kept.has(f)) rmSync(resolve(PICTURES_DIR, f));
	console.log(
		`Icons: ${icons.size} currencies, ${count} pictures (${[...icons.values()].filter((i) => i.kind === 'flag').length} flags, ` +
			`${[...icons.values()].filter((i) => i.kind === 'era-flag').length} era flags, ` +
			`${[...icons.values()].filter((i) => i.kind === 'coin' || i.kind === 'note').length} coins/notes, ` +
			`${[...icons.values()].filter((i) => i.kind === 'object').length} objects); ` +
			`${[...images.values()].reduce((n, l) => n + l.length, 0)} gallery pictures; ` +
			`sprite ${(sprite.length / 1024).toFixed(0)} KB`
	);
	return { icons, images, credits, sprite: { cell: CELL, columns: COLUMNS, count, gutter: G } };
}
