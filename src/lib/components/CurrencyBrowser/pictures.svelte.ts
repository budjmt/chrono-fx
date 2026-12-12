import type { Currency, CurrencyImage, ImageCredit } from '#lib/domain/types.js';

/**
 * Where a currency's pictures (I4) come from at full size: current flags are flag-icons SVGs,
 * each loaded only when shown; pictures from outside Commons are stored copies; the rest are
 * Wikimedia Commons files. The single-file build can't
 * load sibling files, so there a flag is the same flag on Commons (`fallback`), or where Commons
 * has none it may show, flag-icons' own inlined (src/lib/assets/flags, written by build-catalog).
 */
const FLAGS: Record<string, () => Promise<string>> =
	import.meta.env.MODE === 'file'
		? Object.fromEntries(
				Object.entries(
					import.meta.glob<string>('/src/lib/assets/flags/*.svg', {
						query: '?url',
						import: 'default'
					})
				).map(([path, load]) => [
					path.replace('/src/lib/assets/flags/', '/node_modules/flag-icons/flags/4x3/'),
					load
				])
			)
		: import.meta.glob<string>('/node_modules/flag-icons/flags/4x3/*.svg', {
				query: '?url',
				import: 'default'
			});

/**
 * Stored copies of pictures from outside Commons (src/lib/assets/pictures, written by
 * build-catalog), each loaded only when shown; the single-file build inlines them.
 */
const LOCAL: Record<string, () => Promise<string>> = import.meta.glob<string>(
	'/src/lib/assets/pictures/*.webp',
	{ query: '?url', import: 'default' }
);

/** Loaded URLs of those copies, by file name. */
const localUrls = $state<Record<string, string>>({});

/** A Wikimedia Commons file at `width` pixels (Commons scales and caches it). */
export const commonsImage = (file: string, width: number) =>
	`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=${width}`;

/** Loaded flag-icons URLs, by flag code. */
const flagUrls = $state<Record<string, string>>({});

/** Start loading the flags among `images`, and the stored copies of pictures from outside Commons. */
export function loadFlags(images: CurrencyImage[], credits: ImageCredit[] = []) {
	for (const i of images) {
		const local = i.credit !== undefined ? credits[i.credit]?.local : undefined;
		if (local && !localUrls[local])
			void LOCAL[`/src/lib/assets/pictures/${local}`]?.().then((u) => (localUrls[local] = u));
		const code = i.flag;
		if (!code || flagUrls[code]) continue;
		void loaderFor(code)?.().then((u) => (flagUrls[code] = u));
	}
}

const loaderFor = (code: string) => FLAGS[`/node_modules/flag-icons/flags/4x3/${code}.svg`];

/**
 * The Commons file the picture is shown from, if any: its own, or for a current flag that this
 * build can't load from flag-icons (the single-file build), the same flag on Commons.
 */
export function pictureCredit(
	i: CurrencyImage | undefined,
	credits: ImageCredit[]
): ImageCredit | undefined {
	if (!i) return undefined;
	if (i.credit !== undefined) return credits[i.credit];
	if (i.flag && !loaderFor(i.flag) && i.fallback !== undefined) return credits[i.fallback];
	return undefined;
}

/** The picture's URL at about `width` pixels, once known. */
export function pictureSrc(
	i: CurrencyImage,
	credits: ImageCredit[],
	width: number
): string | undefined {
	const credit = pictureCredit(i, credits);
	if (credit?.local) return localUrls[credit.local];
	return credit ? commonsImage(credit.file, width) : i.flag ? flagUrls[i.flag] : undefined;
}

/** Every picture of the currency, the primary icon's first. */
export const picturesOf = (c: Currency): CurrencyImage[] =>
	c.images ??
	(c.icon
		? [{ kind: c.icon.kind, alt: c.icon.alt, credit: c.icon.credit, flag: c.icon.flag }]
		: []);

export const PICTURE_KIND: Record<CurrencyImage['kind'], string> = {
	flag: 'Flag',
	'era-flag': 'Flag of the time',
	note: 'Banknote',
	coin: 'Coin',
	object: 'Object'
};
