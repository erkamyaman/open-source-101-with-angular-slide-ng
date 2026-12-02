import { decksFrom, proxy } from '../netlify/edge-functions/deck-proxy/browser-proxy.js';

export const onRequest = ({ request, env }) => proxy(request, { decks: decksFrom(env.DECK_ORIGINS) });
