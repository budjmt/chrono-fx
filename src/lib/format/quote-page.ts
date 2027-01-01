/**
 * The address of a quotation alone on a page in its own language (static/quote.html), for when
 * the browser can't translate in the app (QuotedPassage). Firefox and Safari translate only
 * whole pages, by their language: on that page they offer their own translation. The page holds
 * no quotation: it comes in the address after "#", which is never sent to the server.
 */
export function quoteHash(
	paragraphs: readonly string[],
	lang: string,
	source: { citation: string; url: string },
	context?: string
): string {
	const q = new URLSearchParams({ lang });
	for (const p of paragraphs) q.append('p', p);
	q.set('cite', source.citation);
	q.set('url', source.url);
	if (context) q.set('context', context);
	return `#${q}`;
}
