/**
 * The glossary's terms, for text that links them: plain text until they are in. Loaded with the
 * panels that use them, not with the page (docs/spec.md N1).
 */
class GlossaryParts {
	value = $state.raw<typeof import('./glossary-parts.js')>();

	async load(): Promise<void> {
		this.value ??= await import('./glossary-parts.js');
	}
}

export const glossaryParts = new GlossaryParts();
