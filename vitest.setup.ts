import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { glossaryParts } from '#lib/components/primitives/glossary.svelte.js';
import { sourceNotes } from '#lib/data/source-notes.svelte.js';
import { engine } from '#lib/stores/engine-later.svelte.js';
import { whyLater } from '#lib/format/why-later.svelte.js';

// The app loads them after the page.
await Promise.all([sourceNotes.load(), glossaryParts.load(), whyLater.load(), engine.load()]);

afterEach(async () => {
	if (typeof document !== 'undefined') {
		const { cleanup } = await import('@testing-library/svelte');
		cleanup();
	}
});
