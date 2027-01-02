import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { firstPageGroups } from './scripts/build/first-page.js';
import { inFile } from './scripts/build/in-file.js';
import { leaveOut } from './scripts/build/leave-out.js';
import { dataVersions, packsPlugin, resolvePacks } from './scripts/build/packs.js';

/**
 * The data that loads on demand (src/lib/data/packs.ts), with each file's version: appended to its
 * URL, so a rebuilt file is never served from a stale browser cache (references once vanished that
 * way), and known to the service worker.
 */
const packs = resolvePacks();

/**
 * `vite preview` compresses every file anew for each page that asks for it, all in one thread: the
 * browser tests, which open hundreds, waited for it. E2E_PLAIN=1 (playwright.config.ts) has them sent as they are.
 */
const plainPreview: Plugin = {
	name: 'plain-preview',
	configurePreviewServer(server) {
		if (process.env.E2E_PLAIN === '1')
			server.middlewares.use((req, _, next) => {
				delete req.headers['accept-encoding'];
				next();
			});
	}
};

const toFolder = (folder: string) =>
	adapter({ pages: folder, assets: folder, precompress: false, strict: true });

/**
 * `vite build --mode file` produces a single self-contained index.html that works when opened
 * directly from disk (file://), with JS, CSS and data inlined (the data apart from the JS:
 * scripts/build/in-file.ts). Browsers block module scripts
 * and fetch() across file:// URLs, so the normal split build only works over HTTP.
 * See also `reroute` in src/hooks.ts.
 */
export default defineConfig(({ mode }) => {
	const file = mode === 'file';
	return {
		define: {
			__DATA_VERSIONS__: JSON.stringify(dataVersions(packs)),
			// The deployed site (README), from which the single-file build shows the stored copies
			// of pictures from outside Commons: inlined, their 12 MB would triple the file.
			__LIVE_SITE__: JSON.stringify(process.env.LIVE_SITE ?? 'https://budjmt.github.io/chrono-fx')
		},
		plugins: [
			plainPreview,
			leaveOut,
			packsPlugin(packs),
			sveltekit({
				adapter: file ? inFile(toFolder('build-file'), 'build-file') : toFolder('build'),
				prerender: {
					// The sources list is drawn when its panel opens, which a link to an entry does
					// (SourcesPanel's followHash): its entries aren't in the page until then.
					handleMissingId: ({ id, message }) => {
						if (!id.startsWith('source-')) throw new Error(message);
					}
				},
				// GitHub Pages serves the site from /<repo>; the deploy job sets this.
				...(!file && { paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` } }),
				// The page registers it itself (src/lib/offline), once loaded. A file opened from disk
				// can have none.
				serviceWorker: { register: false },
				...(file && {
					output: { bundleStrategy: 'inline' },
					files: { serviceWorker: 'src/no-service-worker' }
				})
			})
		],
		...(!file && {
			environments: {
				client: {
					build: {
						rolldownOptions: {
							output: {
								codeSplitting: { groups: firstPageGroups }
							}
						}
					}
				}
			}
		}),
		// file:// pages can't load fonts or the small icon sheet from sibling files either, so inline them.
		...(file && {
			build: {
				// Compressing the whole file only to print its size.
				reportCompressedSize: false,
				assetsInlineLimit: (path: string) =>
					path.endsWith('.woff2') ||
					path.endsWith('first-icons.webp') ||
					path.includes('/assets/flags/')
						? true
						: undefined
			}
		}),
		test: {
			include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
			environment: 'node',
			setupFiles: ['./vitest.setup.ts'],
			// A worker runs one file after another: starting one for each took longer than the tests. So a
			// file puts back what it changes outside itself (globals, mocks, the stores).
			isolate: false
		},
		resolve: process.env.VITEST ? { conditions: ['browser'] } : undefined
	};
});
