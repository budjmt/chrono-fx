import type { Reroute } from '@sveltejs/kit/hooks';

/**
 * Opened from disk, the page's path is `.../index.html` rather than `/`. Route it as the
 * directory so the client router matches the prerendered page.
 */
export const reroute: Reroute = ({ url }) => {
	if (url.pathname.endsWith('/index.html')) return url.pathname.slice(0, -'index.html'.length);
};
