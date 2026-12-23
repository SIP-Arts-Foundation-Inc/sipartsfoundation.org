'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || req.mode !== 'navigate' ||
      url.origin !== self.location.origin || url.search ||
      !['/selfadvocacy/', '/selfadvocacy/index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(req).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PSA Hub is offline</title><body style="font:18px system-ui;padding:24px;color:#181818"><h1>PSA Hub is offline</h1><p>Reconnect to the internet to load your challenges and volunteer hours. This offline screen cannot send a submission.</p><p><a href="/selfadvocacy/#/challenge">Try again</a></p></body></html>',
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'},status:503}
  )));
});
