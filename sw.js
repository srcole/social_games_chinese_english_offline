const CACHE='word-circle-v16';
const ASSETS=['./','./index.html','./style.css','./app.js','./i18n.js','./game.js','./charades.js','./three-round.js','./three-round-vocabulary.js','./wink.js','./mafia.js','./sketch.js','./detour.js','./detour-cards.js','./sketch-vocabulary.js','./vocabulary.js','./vocabulary-expansion.js','./vocabulary-expansion-2.js','./manifest.webmanifest','./icon.svg','./icon.svg?v=2'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('word-circle-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));});
