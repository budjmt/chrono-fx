/**
 * A quotation alone on a page in its own language, made in the browser when the reader asks for
 * a translation and the browser can't translate in the page (QuotedPassage). Firefox and Safari
 * translate only whole pages, by their language: on this one they offer their own translation.
 * Nothing is deployed or fetched; the page lives in memory (a blob: URL) until the tab is closed.
 */

const escape = (s: string) =>
	s.replace(
		/[&<>"]/g,
		(c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c as '&']
	);

/**
 * The page: the quotation in `lang`; its citation, a note and the way back marked as English.
 * `back` is the app's address, for a tab that has no history to go back through.
 */
export function quotePage(
	paragraphs: string[],
	lang: string,
	source: { citation: string; url: string },
	back: string
): string {
	const text = paragraphs.join(' ');
	const title = text.length > 60 ? `${text.slice(0, 60).trimEnd()}…` : text;
	const google = `https://translate.google.com/?sl=${encodeURIComponent(lang)}&text=${encodeURIComponent(paragraphs.join('\n\n'))}&op=translate`;
	return `<!doctype html>
<html lang="${escape(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>
body{max-width:40rem;margin:3rem auto;padding:0 1.2rem;font:1.15rem/1.6 Georgia,serif;color:#222;background:#fbfaf6}
blockquote{margin:0 0 1.5rem;padding-left:1rem;border-left:3px solid #cfcabb}
blockquote p{margin:0 0 1rem}
footer{font:0.85rem/1.5 system-ui,sans-serif;color:#666}
footer p{margin:0 0 0.5rem}
a{color:#3a55c8;overflow-wrap:anywhere}
@media (prefers-color-scheme:dark){body{color:#e8e4d8;background:#171613}blockquote{border-color:#4a463b}footer{color:#aaa}a{color:#8fa4ff}}
</style>
</head>
<body>
<blockquote>${paragraphs.map((p) => `<p>${escape(p)}</p>`).join('')}</blockquote>
<footer lang="en">
<p><a href="${escape(source.url)}">${escape(source.citation)}</a></p>
<p>Quoted in ChronoFX. Your browser can translate this page: look for its translate button in the address bar or menu. If it has none, <a href="${escape(google)}">open the passage in Google Translate</a>.</p>
<p><a href="${escape(back)}" onclick="if (history.length > 1) { history.back(); return false; }">Back to ChronoFX</a></p>
</footer>
</body>
</html>
`;
}

/** The page's address in this tab, for as long as the tab is open. */
export const quotePageUrl = (html: string): string =>
	URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
