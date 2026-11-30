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
 * Version of the lazily loaded history data, appended to its URL so a rebuilt file is never
 * served from a stale browser cache (references once vanished that way). The pipeline records
 * it, a content hash, in the data manifest; hash the file directly if the manifest lacks it.
 */
const HISTORY = 'static/data/core/history.json';
const MANIFEST = 'static/data/index.json';
const historyVersion =
	(existsSync(MANIFEST) &&
		(JSON.parse(readFileSync(MANIFEST, 'utf8')) as { files: Record<string, { version: string }> })
			.files['core/history.json']?.version) ||
	(existsSync(HISTORY)
		? createHash('sha256').update(readFileSync(HISTORY)).digest('hex').slice(0, 12)
		: 'dev');

export default defineConfig(({ mode }) => {
	const file = mode === 'file';
	return {
		define: { __HISTORY_VERSION__: JSON.stringify(historyVersion) },
		plugins: [
			sveltekit({
				adapter: adapter({
					pages: file ? 'build-file' : 'build',
					assets: file ? 'build-file' : 'build',
					precompress: false,
					strict: true
				}),
				...(file && { output: { bundleStrategy: 'inline' } })
			})
		],
		// file:// pages can't load fonts from sibling files either, so inline them as data URIs.
		...(file && {
			build: { assetsInlineLimit: (path: string) => (path.endsWith('.woff2') ? true : undefined) }
		}),
		test: {
			include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
			environment: 'node',
			setupFiles: ['./vitest.setup.ts']
		},
		resolve: process.env.VITEST ? { conditions: ['browser'] } : undefined
	};
});
