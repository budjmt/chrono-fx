import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

/**
 * `vite build --mode file` produces a single self-contained index.html that works when opened
 * directly from disk (file://), with JS, CSS and data inlined. Browsers block module scripts
 * and fetch() across file:// URLs, so the normal split build only works over HTTP.
 * See also `reroute` in src/hooks.ts.
 */
/**
 * Versions of the lazily loaded data files, appended to their URLs so a rebuilt file is never
 * served from a stale browser cache (references once vanished that way). The pipeline records
 * them, content hashes, in the data manifest; hash a file directly if the manifest lacks it.
 */
const MANIFEST = 'static/data/index.json';
const manifest: Record<string, { version: string }> = existsSync(MANIFEST)
	? (JSON.parse(readFileSync(MANIFEST, 'utf8')) as { files: Record<string, { version: string }> })
			.files
	: {};
const LAZY = [
	'core/history.json',
	'core/monthly.json',
	'core/summary.json',
	'core/details.json',
	'packs/digital-assets.json'
];
const dataVersions = Object.fromEntries(
	LAZY.map((f) => {
		const path = `static/data/${f}`;
		const v =
			manifest[f]?.version ||
			(existsSync(path)
				? createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 12)
				: 'dev');
		return [f, v];
	})
);

export default defineConfig(({ mode }) => {
	const file = mode === 'file';
	return {
		define: {
			__DATA_VERSIONS__: JSON.stringify(dataVersions),
			// The deployed site (README), from which the single-file build shows the stored copies
			// of pictures from outside Commons: inlined, their 12 MB would triple the file.
			__LIVE_SITE__: JSON.stringify(process.env.LIVE_SITE ?? 'https://budjmt.github.io/chrono-fx')
		},
		plugins: [
			sveltekit({
				adapter: adapter({
					pages: file ? 'build-file' : 'build',
					assets: file ? 'build-file' : 'build',
					precompress: false,
					strict: true
				}),
				prerender: {
					// The sources list is drawn when its panel opens, which a link to an entry does
					// (SourcesPanel's followHash): its entries aren't in the page until then.
					handleMissingId: ({ id, message }) => {
						if (!id.startsWith('source-')) throw new Error(message);
					}
				},
				// GitHub Pages serves the site from /<repo>; the deploy job sets this.
				...(!file && { paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` } }),
				...(file && { output: { bundleStrategy: 'inline' } })
			})
		],
		// file:// pages can't load fonts or the icon sprite from sibling files either, so inline them.
		...(file && {
			build: {
				assetsInlineLimit: (path: string) =>
					path.endsWith('.woff2') || path.endsWith('icons.webp') || path.includes('/assets/flags/')
						? true
						: undefined
			}
		}),
		test: {
			include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
			environment: 'node',
			setupFiles: ['./vitest.setup.ts']
		},
		resolve: process.env.VITEST ? { conditions: ['browser'] } : undefined
	};
});
