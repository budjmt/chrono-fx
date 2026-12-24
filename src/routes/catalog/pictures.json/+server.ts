import { json } from '@sveltejs/kit';
import { version } from '$app/env';
import { catalogPictures } from '#lib/data/catalog-parts.server.js';

export const prerender = true;

/** With the build it is of, as the pages have, for the service worker (src/service-worker). */
export const GET = () => json({ build: version, ...catalogPictures() });
