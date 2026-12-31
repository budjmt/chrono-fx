import { availableParallelism, freemem } from 'node:os';
import { defineConfig, devices } from '@playwright/test';

// E2E_PORT avoids clashing with a preview server you already have running.
const port = Number(process.env.E2E_PORT ?? 4173);

/**
 * Half of the processors, as Playwright has it, but no more browsers than there is memory for: each takes
 * nearly a gigabyte, and a machine that swaps took 40 seconds over one frame of the map. Only Linux says how
 * much could be freed; elsewhere it is what nothing has used yet, which is always little.
 */
const half = Math.max(1, Math.floor(availableParallelism() / 2));
const workers =
	process.platform === 'linux'
		? Math.max(1, Math.min(half, Math.floor(freemem() / 1.2e9)))
		: undefined;

export default defineConfig({
	testDir: 'e2e',
	// Each test opens its own page, so a file's tests needn't share a worker: the long files
	// would otherwise run one test at a time to the end.
	fullyParallel: true,
	// GitHub's runners have 4 CPUs, of which Playwright would use half.
	workers: process.env.CI ? 4 : workers,
	webServer: {
		// The single-file build is made too, for e2e/file-build.test.ts (opened via file://), unless
		// E2E_FILE_BUILD=0 (a CI job without those tests). It comes first: `vite preview` serves
		// the last build's output, which must be the normal one.
		command: `${process.env.E2E_FILE_BUILD === '0' ? '' : 'pnpm build:file && '}pnpm build && pnpm preview --port ${port} --strictPort`,
		port,
		env: { E2E_PLAIN: '1' },
		timeout: 180_000,
		// Never attach to a stray server, and stop ours (its whole process group) when done.
		reuseExistingServer: false,
		gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 }
	},
	// No service worker, except in e2e/offline.test.ts: its requests bypass the tests' own routes.
	use: { baseURL: `http://localhost:${port}`, serviceWorkers: 'block' },
	projects: [
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] } },
		// On a phone, only what a phone changes: the phone and tablet files, the browser's drawing,
		// and tests tagged @mobile (a layout, a sheet or touch). The rest runs on desktop alone.
		{
			name: 'mobile',
			use: { ...devices['Pixel 7'] },
			grep: /(mobile|tablet|rendering)\.test\.ts|@mobile/
		},
		// Only what depends on the browser's own drawing, to keep the run short.
		{
			name: 'firefox',
			use: { ...devices['Desktop Firefox'] },
			testMatch: 'rendering.test.ts'
		}
	]
});
