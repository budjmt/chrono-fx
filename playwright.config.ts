import { defineConfig, devices } from '@playwright/test';

// E2E_PORT avoids clashing with a preview server you already have running.
const port = Number(process.env.E2E_PORT ?? 4173);

export default defineConfig({
	testDir: 'e2e',
	webServer: {
		// The single-file build is made too, for e2e/file-build.test.ts (opened via file://).
		// It comes first: `vite preview` serves the last build's output, which must be the normal one.
		command: `pnpm build:file && pnpm build && pnpm preview --port ${port} --strictPort`,
		port,
		timeout: 180_000,
		// Never attach to a stray server, and stop ours (its whole process group) when done.
		reuseExistingServer: false,
		gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 }
	},
	use: { baseURL: `http://localhost:${port}` },
	projects: [
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] } },
		{ name: 'mobile', use: { ...devices['Pixel 7'] } },
		// Only what depends on the browser's own drawing, to keep the run short.
		{
			name: 'firefox',
			use: { ...devices['Desktop Firefox'] },
			testMatch: 'rendering.test.ts'
		}
	]
});
