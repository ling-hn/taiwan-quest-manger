"use strict";
const ROOT = new URL('./', self.location.href).href;
const PREFIX = 'fs001-mission-control-v04-' + ROOT;
const CACHE = PREFIX + '-20261215';
const INDEX = new URL('index.html', ROOT).href;
const DEVICE = new URL('field-device.html', ROOT).href;
const FILES = [INDEX, DEVICE, ...['manifest.webmanifest','icon-192.png','icon-512.png'].map(f => new URL(f, ROOT).href)];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map(url => new Request(url, {cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key !== CACHE && key.startsWith(PREFIX)) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(ROOT)) return;
  const url = new URL(req.url); url.search = ''; url.hash = '';
  const key = url.href === ROOT ? INDEX : url.href;
  if (!FILES.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Use the installed pair consistently, so offline startup never mixes revisions.
    const saved = await cache.match(key);
    if (saved) return saved;
    return fetch(req);
  })());
});
