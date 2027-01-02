import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { withFiles } from './in-file.js';

const PAGE = '<html><head></head><body><div>page<script>app("</body>")</script></div></body></html>';

test('the single-file build’s page has each data file whole, and the sprite', () => {
	const html = withFiles(PAGE);
	const files = new Map(
		[...html.matchAll(/<script type="text\/plain" data-file="([^"]+)">([^<]*)<\/script>/g)].map(
			(m) => [m[1]!, Buffer.from(m[2]!, 'base64')]
		)
	);
	for (const path of ['data/core/catalog.json', 'data/core/history.json', 'data/map/use.json'])
		expect(gunzipSync(files.get(path)!).equals(readFileSync(`static/${path}`)), path).toBe(true);
	expect(files.get('icons.webp')!.equals(readFileSync('src/lib/assets/icons.webp'))).toBe(true);
});

test('only what the page is drawn from comes before its script', () => {
	const [before, after] = withFiles(PAGE).split('app("</body>")') as [string, string];
	const names = (s: string) => [...s.matchAll(/data-file="([^"]+)"/g)].map((m) => m[1]);
	expect(names(before)).toEqual(['data/core/catalog.json', 'data/rates/latest.json']);
	expect(names(after)).toContain('data/core/history.json');
	expect(withFiles(PAGE).replace(/<script type="text\/plain".*?<\/script>\n/g, '')).toBe(PAGE);
});

test('a page without a script is refused', () => {
	expect(() => withFiles('<html><body></body></html>')).toThrow('No place');
});
