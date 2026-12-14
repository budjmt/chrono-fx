/**
 * Translating a quoted passage for the reader, at the moment it is read: by the browser's own
 * Translator API where it has one (on the device), else by a link to Google Translate. Nothing
 * is stored, and the translation is shown as the machine's, under the source's own words.
 */

/** The part of the Translator API used here (Chrome 138 on). */
interface TranslatorApi {
	availability(o: { sourceLanguage: string; targetLanguage: string }): Promise<string>;
	create(o: {
		sourceLanguage: string;
		targetLanguage: string;
	}): Promise<{ translate(text: string): Promise<string> }>;
}

const api = (): TranslatorApi | undefined =>
	(globalThis as { Translator?: TranslatorApi }).Translator;

const base = (tag: string): string => {
	try {
		return new Intl.Locale(tag).language;
	} catch {
		return (tag.split('-')[0] ?? tag).toLowerCase();
	}
};

/** The reader's language, as a bare language code ("en" for en-GB). */
export function readerLanguage(languages: readonly string[] | undefined): string {
	return base(languages?.[0] ?? 'en');
}

/** Whether a passage in `lang` needs translating for a reader of `reader`. */
export const needsTranslation = (lang: string | undefined, reader: string): lang is string =>
	!!lang && base(lang) !== reader;

/**
 * How the browser can translate from `from` to `to`: 'ready' (no download needed, so it can be
 * done on load), 'download' (only after the reader asks), or 'none'.
 */
export async function browserCan(from: string, to: string): Promise<'ready' | 'download' | 'none'> {
	const t = api();
	if (!t) return 'none';
	try {
		// A browser can be slow to answer, or never: then it is taken not to translate.
		const a = await Promise.race([
			t.availability({ sourceLanguage: base(from), targetLanguage: to }),
			new Promise<string>((done) => setTimeout(() => done('unavailable'), 3000))
		]);
		return a === 'available' ? 'ready' : a === 'unavailable' ? 'none' : 'download';
	} catch {
		return 'none';
	}
}

/** The browser's translation, or undefined if it can't make one. */
export async function translateInBrowser(
	text: string,
	from: string,
	to: string
): Promise<string | undefined> {
	const t = api();
	if (!t) return undefined;
	try {
		const translator = await t.create({ sourceLanguage: base(from), targetLanguage: to });
		return await translator.translate(text);
	} catch {
		return undefined;
	}
}

/** The passage in Google Translate, for browsers without their own translator. */
export const googleTranslateUrl = (text: string, from: string, to: string): string =>
	`https://translate.google.com/?sl=${encodeURIComponent(base(from))}&tl=${encodeURIComponent(to)}&text=${encodeURIComponent(text)}&op=translate`;

/** A language's name in the reader's language ("French"). */
export function languageName(lang: string, reader: string): string {
	try {
		return new Intl.DisplayNames([reader], { type: 'language' }).of(base(lang)) ?? lang;
	} catch {
		return lang;
	}
}
