/**
 * Reads what the single-file build carries in its page (scripts/build/in-file.ts): a page opened
 * from disk can't fetch its own files.
 */

/** The icon sprite's name there. It is the only one not gzipped. */
export const SPRITE = 'icons.webp';

/** An element's text, in base64. */
async function textOf(path: string): Promise<string> {
	const find = () => document.querySelector(`script[data-file="${path}"]`);
	// The elements after the script may not be read yet, or only in part until something follows.
	if (!find()?.nextSibling && document.readyState === 'loading')
		await new Promise((done) =>
			document.addEventListener('DOMContentLoaded', done, { once: true })
		);
	const text = find()?.textContent;
	if (!text) throw new Error(`${path} is not in this file`);
	return text;
}

export async function dataInFile<T>(path: string): Promise<T> {
	const text = atob(await textOf(path));
	const bytes = new Uint8Array(text.length);
	for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
	const unpacked = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
	return (await new Response(unpacked).json()) as T;
}

export const spriteInFile = async () => `data:image/webp;base64,${await textOf(SPRITE)}`;
