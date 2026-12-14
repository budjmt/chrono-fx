import { asset } from '$app/paths';
import type { Currency, CurrencyImage, ImageCredit } from '#lib/domain/types.js';

/**
 * Where a currency's pictures (I4) come from at full size: current flags are flag-icons SVGs,
 * each loaded only when shown; pictures from outside Commons are stored copies (static/pictures);
 * the rest are Wikimedia Commons files. The single-file build can't load sibling files, so there a flag is the same flag on Commons (`fallback`), or where Commons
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
 * Where the stored copies of pictures from outside Commons are served (static/pictures, written
 * by build-catalog). The single-file build can't load files beside it, and inlined they would
 * triple its size, so it shows them from the live site, as it shows the rest from Commons.
 */
const pictureUrl = (file: string) =>
	import.meta.env.MODE === 'file'
		? `${__LIVE_SITE__}/pictures/${file}`
		: asset(`pictures/${file}` as Parameters<typeof asset>[0]);

/** A Wikimedia Commons file at `width` pixels (Commons scales and caches it). */
export const commonsImage = (file: string, width: number) =>
	`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=${width}`;

/** Loaded flag-icons URLs, by flag code. */
const flagUrls = $state<Record<string, string>>({});

/** Start loading the flags among `images`. */
export function loadFlags(images: CurrencyImage[]) {
	for (const i of images) {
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
	if (credit?.local) return pictureUrl(credit.local);
	return credit ? commonsImage(credit.file, width) : i.flag ? flagUrls[i.flag] : undefined;
}

/** Whether the picture is the currency's icon, of which the sprite holds a small copy. */
export const isIcon = (c: Currency, i: CurrencyImage | undefined): boolean =>
	!!c.icon &&
	!!i &&
	i.kind === c.icon.kind &&
	(i.credit !== undefined ? i.credit === c.icon.credit : i.flag === c.icon.flag);

/** Every picture of the currency, newest first (the build sorts them). */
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
