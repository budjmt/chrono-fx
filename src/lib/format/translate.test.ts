import { afterEach, describe, expect, it, vi } from 'vitest';
import {
	browserCan,
	googleTranslateUrl,
	languageName,
	needsTranslation,
	readerLanguage,
	translateInBrowser
} from './translate.js';

afterEach(() => vi.unstubAllGlobals());

describe('translate', () => {
	it('reads the reader’s language without its region', () => {
		expect(readerLanguage(['en-GB', 'fr'])).toBe('en');
		expect(readerLanguage(['pt-BR'])).toBe('pt');
		expect(readerLanguage([])).toBe('en');
	});
	it('translates only a passage in another language', () => {
		expect(needsTranslation('fr', 'en')).toBe(true);
		expect(needsTranslation('en-US', 'en')).toBe(false);
		expect(needsTranslation(undefined, 'en')).toBe(false);
	});
	it('names the language in the reader’s', () => {
		expect(languageName('fr', 'en')).toBe('French');
		expect(languageName('ja', 'en')).toBe('Japanese');
	});
	it('sends the passage to Google Translate in the link', () => {
		expect(googleTranslateUrl('1 両 = 1 圓', 'ja', 'en')).toBe(
			'https://translate.google.com/?sl=ja&tl=en&text=1%20%E4%B8%A1%20%3D%201%20%E5%9C%93&op=translate'
		);
	});
	it('says the browser can’t when it has no Translator', async () => {
		expect(await browserCan('fr', 'en')).toBe('none');
		expect(await translateInBrowser('Bonjour', 'fr', 'en')).toBeUndefined();
	});
	it('uses the browser’s Translator, without a download on load only', async () => {
		const availability = vi.fn(async () => 'downloadable');
		vi.stubGlobal('Translator', {
			availability,
			create: async () => ({ translate: async (t: string) => `[en] ${t}` })
		});
		expect(await browserCan('fr', 'en')).toBe('download');
		availability.mockResolvedValueOnce('available');
		expect(await browserCan('fr', 'en')).toBe('ready');
		availability.mockResolvedValueOnce('unavailable');
		expect(await browserCan('fr', 'en')).toBe('none');
		expect(await translateInBrowser('Bonjour', 'fr', 'en')).toBe('[en] Bonjour');
	});
	it('gives nothing when the Translator fails', async () => {
		vi.stubGlobal('Translator', {
			availability: async () => 'available',
			create: async () => {
				throw new Error('no model');
			}
		});
		expect(await translateInBrowser('Bonjour', 'fr', 'en')).toBeUndefined();
	});
});
