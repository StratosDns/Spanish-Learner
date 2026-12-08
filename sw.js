/* Camino al B2 — service worker: makes the app installable and usable offline.
   tools/build.js replaces BUILD and PRECACHE below for each deployment. */
'use strict';
const BUILD = 'dev';
const PRECACHE = [];
const CACHE = 'camino-' + BUILD;
const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // bypass the HTTP cache so a new deployment never stores old files
    await Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch((err) => console.warn('precache', u, err))));
    try { await c.add(new Request(SDK, { mode: 'no-cors' })); } catch (err) { /* offline sign-in needs it later */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('camino-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function networkFirst(req, fallbackUrl) {
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(fallbackUrl || req, res.clone());
    return res;
  } catch (err) {
    return (await c.match(fallbackUrl || req, { ignoreSearch: !!fallbackUrl })) || Response.error();
  }
}
async function cacheFirst(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') c.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.href.startsWith(SDK)) { e.respondWith(cacheFirst(req)); return; }   // sync library from the CDN
  if (url.origin !== location.origin) return;                                 // Supabase API etc.: always live
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, new URL('./', location).href)); return; }
  if (url.pathname.endsWith('/js/config.js') || url.pathname.endsWith('/sw.js')) { e.respondWith(networkFirst(req)); return; }
  e.respondWith(cacheFirst(req));
});
